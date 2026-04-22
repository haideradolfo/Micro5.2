package com.haroun.gestionclients.dto;

// DTO utilise pour la communication via Feign et RabbitMQ avec gestionPlats
public class PlatDTO {

    private Long id;
    private String nom;
    private String description;
    private Double prix;

    public PlatDTO() {}

    public PlatDTO(Long id, String nom, String description, Double prix) {
        this.id = id;
        this.nom = nom;
        this.description = description;
        this.prix = prix;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Double getPrix() { return prix; }
    public void setPrix(Double prix) { this.prix = prix; }

    @Override
    public String toString() {
        return "PlatDTO{id=" + id + ", nom='" + nom + "', prix=" + prix + "}";
    }
}
