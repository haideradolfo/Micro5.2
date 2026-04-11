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

@RestController
@RequestMapping("/api/clients")
@RequiredArgsConstructor
public class ClientController {

    private final ClientService clientService;
    private final PlatClient platClient;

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
