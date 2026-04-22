package com.esprit.microservice.gestion_des_plats.service;

import com.esprit.microservice.gestion_des_plats.entity.Plat;

import java.util.List;
import java.util.Optional;

public interface PlatService {

    // ===== CRUD =====
    List<Plat> getAllPlats();

    Optional<Plat> getPlatById(Long id);

    Plat createPlat(Plat plat);

    Plat updatePlat(Long id, Plat plat);

    void deletePlat(Long id);

    // ===== METIERS AVANCES =====

    /** Recherche de plats par mot-cle dans le nom */
    List<Plat> searchPlatsByNom(String keyword);

    /** Filtre les plats dans une fourchette de prix */
    List<Plat> getPlatsByPrixRange(Double minPrix, Double maxPrix);

    /** Retourne le plat le moins cher */
    Optional<Plat> getPlatLeMoinsCher();

    /** Retourne le plat le plus cher */
    Optional<Plat> getPlatLePlusCher();

    /** Calcule le prix moyen de tous les plats */
    Double getPrixMoyen();
}
