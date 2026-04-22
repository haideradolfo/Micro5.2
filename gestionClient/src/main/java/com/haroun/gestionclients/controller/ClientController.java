package com.haroun.gestionclients.controller;

import com.haroun.gestionclients.dto.ClientDTO;
import com.haroun.gestionclients.dto.PlatDTO;
import com.haroun.gestionclients.service.ClientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clients")
@RequiredArgsConstructor
public class ClientController {

    private final ClientService clientService;

    // ===== CRUD =====

    /** GET /api/clients — Lister tous les clients */
    @GetMapping
    public ResponseEntity<List<ClientDTO>> getAllClients() {
        return ResponseEntity.ok(clientService.getAllClients());
    }

    /** GET /api/clients/{id} — Obtenir un client par ID */
    @GetMapping("/{id}")
    public ResponseEntity<ClientDTO> getClientById(@PathVariable Long id) {
        return ResponseEntity.ok(clientService.getClientById(id));
    }

    /** POST /api/clients — Creer un nouveau client */
    @PostMapping
    public ResponseEntity<ClientDTO> createClient(@Valid @RequestBody ClientDTO clientDTO) {
        ClientDTO created = clientService.createClient(clientDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    /** PUT /api/clients/{id} — Mettre a jour un client */
    @PutMapping("/{id}")
    public ResponseEntity<ClientDTO> updateClient(
            @PathVariable Long id,
            @Valid @RequestBody ClientDTO clientDTO) {
        return ResponseEntity.ok(clientService.updateClient(id, clientDTO));
    }

    /** DELETE /api/clients/{id} — Supprimer un client */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClient(@PathVariable Long id) {
        clientService.deleteClient(id);
        return ResponseEntity.noContent().build();
    }

    // ===== METIERS AVANCES =====

    /** GET /api/clients/search?keyword=... — Rechercher clients par nom */
    @GetMapping("/search")
    public ResponseEntity<List<ClientDTO>> searchByNom(@RequestParam String keyword) {
        return ResponseEntity.ok(clientService.searchClientsByNom(keyword));
    }

    /** GET /api/clients/email/{email} — Obtenir un client par email */
    @GetMapping("/email/{email}")
    public ResponseEntity<ClientDTO> getByEmail(@PathVariable String email) {
        return ResponseEntity.ok(clientService.getClientByEmail(email));
    }

    /** GET /api/clients/count — Compter le nombre total de clients */
    @GetMapping("/count")
    public ResponseEntity<Long> countClients() {
        return ResponseEntity.ok(clientService.countClients());
    }

    // ===== COMMUNICATION SYNCHRONE (OpenFeign - Scenario 1) =====

    /** GET /api/clients/plats — Recuperer tous les plats depuis gestionPlats via Feign */
    @GetMapping("/plats")
    public ResponseEntity<List<PlatDTO>> getAllPlats() {
        try {
            List<PlatDTO> plats = clientService.getAllPlatsFromService();
            return ResponseEntity.ok(plats);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).build();
        }
    }

    /** GET /api/clients/plats/{id} — Recuperer un plat par ID depuis gestionPlats via Feign */
    @GetMapping("/plats/{id}")
    public ResponseEntity<PlatDTO> getPlatById(@PathVariable Long id) {
        try {
            PlatDTO plat = clientService.getPlatByIdFromService(id);
            return ResponseEntity.ok(plat);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    // ===== COMMUNICATION ASYNCHRONE (RabbitMQ - Scenario 2) =====

    /** GET /api/clients/plats-recus — Afficher les plats recus via RabbitMQ */
    @GetMapping("/plats-recus")
    public ResponseEntity<List<PlatDTO>> getPlatsRecus() {
        return ResponseEntity.ok(clientService.getPlatsRecus());
    }
}
