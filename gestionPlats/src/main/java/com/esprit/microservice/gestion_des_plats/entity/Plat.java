package com.esprit.microservice.gestion_des_plats.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "plats")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Plat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    private String description;

    @Column(nullable = false)
    private Double prix;
}
