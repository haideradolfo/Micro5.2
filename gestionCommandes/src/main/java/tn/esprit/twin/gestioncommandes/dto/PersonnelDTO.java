package tn.esprit.twin.gestioncommandes.dto;

import lombok.Data;

@Data
public class PersonnelDTO {
    private String _id; // MongoDB utilise souvent _id
    private String nom;
    private String poste;
    private String email;
}
