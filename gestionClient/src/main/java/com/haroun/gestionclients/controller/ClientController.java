package com.haroun.gestionclients.controller;

import com.haroun.gestionclients.dto.ClientDTO;
import com.haroun.gestionclients.service.ClientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.haroun.gestionclients.feign.PlatClient;
import com.haroun.gestionclients.dto.PlatDTO;

import com.haroun.gestionclients.feign.ReservationClient;
import com.haroun.gestionclients.dto.ReservationDTO;

import com.haroun.gestionclients.producer.ClientProducer;

@RestController
@RequestMapping("/api/clients")
public class ClientController {

    private final ClientService clientService;
    private final PlatClient platClient;
    private final ReservationClient reservationClient;
    private final ClientProducer clientProducer;

    public ClientController(ClientService clientService, PlatClient platClient, 
                            ReservationClient reservationClient, ClientProducer clientProducer) {
        this.clientService = clientService;
        this.platClient = platClient;
        this.reservationClient = reservationClient;
        this.clientProducer = clientProducer;
    }

    // Endpoint pour tester la communication avec le microservice Reservation
    @GetMapping("/test-reservation/{numTable}")
    public String testReservation(@PathVariable int numTable) {
        try {
            boolean dispo = reservationClient.getDisponibilite(numTable);
            return "Client a réussi à contacter Reservation : Table " + numTable + " dispo = " + dispo;
        } catch (Exception e) {
            return "Échec de connexion au microservice Reservation depuis Client";
        }
    }

    // Endpoint pour tester la communication avec le microservice Plats
    @GetMapping("/test-plat/{id}")
    public String testPlat(@PathVariable Long id) {
        try {
            PlatDTO plat = platClient.getPlatById(id);
            return "Client a réussi à contacter Plats : " + plat.getNom();
        } catch (Exception e) {
            return "Échec de connexion au microservice Plats";
        }
    }

    // Déclencher manuellement un message RabbitMQ
    @GetMapping("/rabbit-test")
    public String triggerRabbit() {
        clientProducer.sendClientMessage("TEST MANUEL : Hello depuis le microservice CLIENT !");
        return "Message envoyé à RabbitMQ ! Regardez la console de gestionCommandes.";
    }

    // GET /api/clients — Lister tous les clients
    @GetMapping
    public ResponseEntity<List<ClientDTO>> getAllClients() {
        return ResponseEntity.ok(clientService.getAllClients());
    }

    // GET /api/clients/{id} — Obtenir un client par ID
    @GetMapping("/{id}")
    public ResponseEntity<ClientDTO> getClientById(@PathVariable Long id) {
        return ResponseEntity.ok(clientService.getClientById(id));
    }

    // POST /api/clients — Créer un nouveau client
    @PostMapping
    public ResponseEntity<ClientDTO> createClient(@Valid @RequestBody ClientDTO clientDTO) {
        ClientDTO created = clientService.createClient(clientDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // PUT /api/clients/{id} — Mettre à jour un client
    @PutMapping("/{id}")
    public ResponseEntity<ClientDTO> updateClient(
            @PathVariable Long id,
            @Valid @RequestBody ClientDTO clientDTO) {
        return ResponseEntity.ok(clientService.updateClient(id, clientDTO));
    }

    // DELETE /api/clients/{id} — Supprimer un client
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClient(@PathVariable Long id) {
        clientService.deleteClient(id);
        return ResponseEntity.noContent().build();
    }
}
