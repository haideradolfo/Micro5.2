package tn.esprit.twin.gestioncommandes.repository;
import tn.esprit.twin.gestioncommandes.entities.Commande;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CommandeRepository extends JpaRepository<Commande, Long> {
    List<Commande> findByIdClient(Long idClient);
    List<Commande> findAllByOrderByDateCommandeDesc();
}