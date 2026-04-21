package com.esprit.microservice.gestion_des_plats.controller;

import com.esprit.microservice.gestion_des_plats.entity.Plat;
import com.esprit.microservice.gestion_des_plats.service.PlatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.esprit.microservice.gestion_des_plats.feign.ClientClient;
import com.esprit.microservice.gestion_des_plats.dto.ClientDTO;

import com.esprit.microservice.gestion_des_plats.producer.PlatProducer;

@RestController
@RequestMapping("/api/plats")
public class PlatController {

    private final PlatService platService;
    private final ClientClient clientClient;
    private final PlatProducer platProducer;

    public PlatController(PlatService platService, ClientClient clientClient, PlatProducer platProducer) {
        this.platService = platService;
        this.clientClient = clientClient;
        this.platProducer = platProducer;
    }

    // Endpoint pour tester la communication avec le microservice Client
    @GetMapping("/test-client/{id}")
    public String testClient(@PathVariable Long id) {
        try {
            ClientDTO client = clientClient.getClientById(id);
            return "Plats a réussi à contacter Client : " + client.getNom();
        } catch (Exception e) {
            return "Échec de connexion au microservice Client";
        }
    }

    // Déclencher manuellement un message RabbitMQ
    @GetMapping("/rabbit-test")
    public String triggerRabbit() {
        platProducer.sendPlatMessage("TEST MANUEL : Hello depuis le microservice PLATS !");
        return "Message envoyé à RabbitMQ ! Regardez la console de gestionCommandes.";
    }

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
}
