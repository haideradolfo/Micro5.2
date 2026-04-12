package tn.esprit.twin.gestioncommandes.controller;

import tn.esprit.twin.gestioncommandes.entities.Commande;
import tn.esprit.twin.gestioncommandes.service.CommandeService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.context.config.annotation.RefreshScope;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

import tn.esprit.twin.gestioncommandes.feign.PersonnelClient;
import tn.esprit.twin.gestioncommandes.dto.PersonnelDTO;

@RestController
@RequestMapping("/api/commandes")
@CrossOrigin(origins = "*")
@RefreshScope
public class CommandeController {

    private final CommandeService commandeService;
    private final PersonnelClient personnelClient;

    @Value("${welcome.message}")
    private String welcomeMessage;

    public CommandeController(CommandeService commandeService, PersonnelClient personnelClient) {
        this.commandeService = commandeService;
        this.personnelClient = personnelClient;
    }

    // Tester la communication avec le microservice NestJS Personnel
    @GetMapping("/test-personnel")
    public String testPersonnel() {
        try {
            List<PersonnelDTO> personnel = personnelClient.getAllPersonnel();
            return "Java a réussi à contacter le service NestJS ! Nombre d'employés : " + personnel.size();
        } catch (Exception e) {
            return "Détail de l'erreur : " + e.getMessage();
        }
    }

    @GetMapping("/welcome")
    public ResponseEntity<String> welcome() {
        return ResponseEntity.ok(welcomeMessage);
    }

    // Créer une nouvelle commande
    @PostMapping
    public ResponseEntity<Commande> createCommande(@RequestBody Commande commande) {
        return new ResponseEntity<>(commandeService.createCommande(commande), HttpStatus.CREATED);
    }

    // Modifier une commande
    @PutMapping("/{id}")
    public ResponseEntity<Commande> updateCommande(@PathVariable Long id, @RequestBody Commande commande) {
        return ResponseEntity.ok(commandeService.updateCommande(id, commande));
    }

    // Supprimer une commande
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCommande(@PathVariable Long id) {
        commandeService.deleteCommande(id);
        return ResponseEntity.noContent().build();
    }

    // Consulter toutes les commandes
    @GetMapping
    public ResponseEntity<List<Commande>> getAllCommandes() {
        return ResponseEntity.ok(commandeService.getAllCommandes());
    }

    // Consulter les commandes d'un client spécifique
    @GetMapping("/client/{idClient}")
    public ResponseEntity<List<Commande>> getCommandesByClient(@PathVariable Long idClient) {
        return ResponseEntity.ok(commandeService.getCommandesByClient(idClient));
    }

    // Calculer le montant total d'une commande
    @GetMapping("/{id}/total")
    public ResponseEntity<Double> getMontantTotalCommande(@PathVariable Long id) {
        return ResponseEntity.ok(commandeService.getMontantTotalCommande(id));
    }

    // Afficher l'historique des commandes
    @GetMapping("/historique")
    public ResponseEntity<List<Commande>> getHistoriqueCommandes() {
        return ResponseEntity.ok(commandeService.getHistoriqueCommandes());
    }

    // Tester la communication avec le microservice Reservation de votre camarade
    @GetMapping("/test-reservation/{numeroTable}")
    public ResponseEntity<String> testReservation(@PathVariable("numeroTable") int numeroTable) {
        return ResponseEntity.ok(commandeService.testerReservation(numeroTable));
    }

    // Tester la communication avec le nouveau microservice GestionPlats via Feign
    @GetMapping("/test-plat/{idPlat}")
    public ResponseEntity<String> testPlat(@PathVariable("idPlat") Long idPlat) {
        return ResponseEntity.ok(commandeService.testerPlat(idPlat));
    }

    // Tester la communication avec le microservice Client via Feign
    @GetMapping("/test-client/{idClient}")
    public ResponseEntity<String> testClient(@PathVariable("idClient") Long idClient) {
        return ResponseEntity.ok(commandeService.testerClient(idClient));
    }
}