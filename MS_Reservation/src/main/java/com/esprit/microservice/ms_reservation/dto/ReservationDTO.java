package com.esprit.microservice.ms_reservation.dto;

public class ReservationDTO {

    private int id;
    private int numeroTable;
    private int capacite;
    private String etat;

    public ReservationDTO() {
    }

    public ReservationDTO(int id, int numeroTable, int capacite, String etat) {
        this.id = id;
        this.numeroTable = numeroTable;
        this.capacite = capacite;
        this.etat = etat;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getNumeroTable() {
        return numeroTable;
    }

    public void setNumeroTable(int numeroTable) {
        this.numeroTable = numeroTable;
    }

    public int getCapacite() {
        return capacite;
    }

    public void setCapacite(int capacite) {
        this.capacite = capacite;
    }

    public String getEtat() {
        return etat;
    }

    public void setEtat(String etat) {
        this.etat = etat;
    }
}
