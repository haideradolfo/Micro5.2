package com.esprit.microservice.gestion_des_plats.controller;

import com.esprit.microservice.gestion_des_plats.dto.ClientDTO;
import com.esprit.microservice.gestion_des_plats.entity.Plat;
import com.esprit.microservice.gestion_des_plats.feign.ClientClient;
import com.esprit.microservice.gestion_des_plats.service.PlatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/plats")
@RequiredArgsConstructor
public class PlatController {

    private final PlatService platService;
    private final ClientClient clientClient;

    // ===== CRUD =====

    @GetMapping
    public ResponseEntity<List<Plat>> getAllPlats() {
        return ResponseEntity.ok(platService.getAllPlats());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Plat> getPlatById(@PathVariable Long id) {
        return platService.getPlatById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Plat> createPlat(@RequestBody Plat plat) {
        return ResponseEntity.status(HttpStatus.CREATED).body(platService.createPlat(plat));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Plat> updatePlat(@PathVariable Long id, @RequestBody Plat plat) {
        try {
            return ResponseEntity.ok(platService.updatePlat(id, plat));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlat(@PathVariable Long id) {
        platService.deletePlat(id);
        return ResponseEntity.noContent().build();
    }

    // ===== METIERS AVANCES =====

    /** Recherche plats par mot-cle dans le nom */
    @GetMapping("/search")
    public ResponseEntity<List<Plat>> searchByNom(@RequestParam String keyword) {
        return ResponseEntity.ok(platService.searchPlatsByNom(keyword));
    }

    /** Filtre plats par fourchette de prix */
    @GetMapping("/prix-range")
    public ResponseEntity<List<Plat>> getByPrixRange(
            @RequestParam Double min,
            @RequestParam Double max) {
        return ResponseEntity.ok(platService.getPlatsByPrixRange(min, max));
    }

    /** Retourne le plat le moins cher */
    @GetMapping("/moins-cher")
    public ResponseEntity<Plat> getPlatLeMoinsCher() {
        return platService.getPlatLeMoinsCher()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /** Retourne le plat le plus cher */
    @GetMapping("/plus-cher")
    public ResponseEntity<Plat> getPlatLePlusCher() {
        return platService.getPlatLePlusCher()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /** Retourne le prix moyen */
    @GetMapping("/prix-moyen")
    public ResponseEntity<Double> getPrixMoyen() {
        return ResponseEntity.ok(platService.getPrixMoyen());
    }

    // ===== COMMUNICATION SYNCHRONE (OpenFeign) =====

    /** Scenario 1 : gestionPlats appelle gestionClient pour obtenir les infos d'un client */
    @GetMapping("/client/{id}")
    public ResponseEntity<String> getClientInfo(@PathVariable Long id) {
        try {
            ClientDTO client = clientClient.getClientById(id);
            return ResponseEntity.ok("Client recupere depuis gestionClient : nom=" +
                    client.getNom() + ", email=" + client.getEmail());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body("Impossible de joindre gestionClient : " + e.getMessage());
        }
    }
}
