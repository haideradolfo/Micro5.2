package com.esprit.microservice.ms_reservation;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Reservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int numeroTable;
    private int capacite;
    private String etat;
    private Long idClient;

    public Reservation() {
    }

    public Reservation(int numeroTable, int capacite, String etat, Long idClient) {
        this.numeroTable = numeroTable;
        this.capacite = capacite;
        this.etat = etat;
        this.idClient = idClient;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getNumeroTable() { return numeroTable; }
    public void setNumeroTable(int numeroTable) { this.numeroTable = numeroTable; }

    public int getCapacite() { return capacite; }
    public void setCapacite(int capacite) { this.capacite = capacite; }

    public String getEtat() { return etat; }
    public void setEtat(String etat) { this.etat = etat; }

    public Long getIdClient() { return idClient; }
    public void setIdClient(Long idClient) { this.idClient = idClient; }
}