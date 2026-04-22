package com.esprit.microservice.gestion_des_plats.dto;

public class ClientDTO {
    private Long id;
    private String nom;
    private String email;

    public ClientDTO() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}
