package com.haroun.gestionclients.dto;

public class PlatDTO {
    private Long id;
    private String nom;
    private Double prix;

    public PlatDTO() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public Double getPrix() { return prix; }
    public void setPrix(Double prix) { this.prix = prix; }
}
