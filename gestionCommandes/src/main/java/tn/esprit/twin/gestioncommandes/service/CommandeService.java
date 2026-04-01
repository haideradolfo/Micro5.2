package tn.esprit.twin.gestioncommandes.service;

import tn.esprit.twin.gestioncommandes.entities.Commande;
import tn.esprit.twin.gestioncommandes.repository.CommandeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class CommandeService {

    private final CommandeRepository commandeRepository;

    public CommandeService(CommandeRepository commandeRepository) {
        this.commandeRepository = commandeRepository;
    }

    // Créer une nouvelle commande
    public Commande createCommande(Commande commande) {
        commande.setDateCommande(LocalDateTime.now());
        return commandeRepository.save(commande);
    }

    // Modifier une commande
    public Commande updateCommande(Long id, Commande commandeDetails) {
        Commande commande = commandeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée avec l'id: " + id));

        commande.setIdClient(commandeDetails.getIdClient());
        commande.setIdPlat(commandeDetails.getIdPlat());
        commande.setQuantite(commandeDetails.getQuantite());
        commande.setPrixUnitaire(commandeDetails.getPrixUnitaire());

        return commandeRepository.save(commande);
    }

    // Supprimer une commande
    public void deleteCommande(Long id) {
        Commande commande = commandeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée avec l'id: " + id));
        commandeRepository.delete(commande);
    }

    // Consulter toutes les commandes
    public List<Commande> getAllCommandes() {
        return commandeRepository.findAll();
    }

    // Consulter les commandes d'un client spécifique
    public List<Commande> getCommandesByClient(Long idClient) {
        return commandeRepository.findByIdClient(idClient);
    }

    // Calculer le montant total d'une commande
    public double getMontantTotalCommande(Long id) {
        Commande commande = commandeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée avec l'id: " + id));
        return commande.getMontantTotal();
    }

    // Afficher l'historique des commandes
    public List<Commande> getHistoriqueCommandes() {
        return commandeRepository.findAllByOrderByDateCommandeDesc();
    }
}