package com.haroun.gestionclients.dto;

import java.time.LocalDateTime;

public class ReservationDTO {
    private int id;
    private int numeroTable;
    private String date;

    public ReservationDTO() {}

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public int getNumeroTable() { return numeroTable; }
    public void setNumeroTable(int numeroTable) { this.numeroTable = numeroTable; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
}
