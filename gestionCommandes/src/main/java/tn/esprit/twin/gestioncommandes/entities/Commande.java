package tn.esprit.twin.gestioncommandes.entities;

import jakarta.persistence.*;


import java.time.LocalDateTime;

@Entity
@Table(name = "commandes")

public class Commande {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long idClient;
    private Long idPlat;
    private int quantite;
    private double prixUnitaire;
    private LocalDateTime dateCommande;

    // Constructeur par défaut (Obligatoire pour Hibernate)
    public Commande() {
    }

    // Constructeur sans id pour la création
    public Commande(Long idClient, Long idPlat, int quantite, double prixUnitaire) {
        this.idClient = idClient;
        this.idPlat = idPlat;
        this.quantite = quantite;
        this.prixUnitaire = prixUnitaire;
        this.dateCommande = LocalDateTime.now();
    }

    // Getters et Setters explicites
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getIdClient() {
        return idClient;
    }

    public void setIdClient(Long idClient) {
        this.idClient = idClient;
    }

    public Long getIdPlat() {
        return idPlat;
    }

    public void setIdPlat(Long idPlat) {
        this.idPlat = idPlat;
    }

    public int getQuantite() {
        return quantite;
    }

    public void setQuantite(int quantite) {
        this.quantite = quantite;
    }

    public double getPrixUnitaire() {
        return prixUnitaire;
    }

    public void setPrixUnitaire(double prixUnitaire) {
        this.prixUnitaire = prixUnitaire;
    }

    public LocalDateTime getDateCommande() {
        return dateCommande;
    }

    public void setDateCommande(LocalDateTime dateCommande) {
        this.dateCommande = dateCommande;
    }

    // Méthode pour calculer le montant total
    public double getMontantTotal() {
        return quantite * prixUnitaire;
    }
}