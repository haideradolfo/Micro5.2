package com.esprit.microservice.gestion_des_plats.service;

import com.esprit.microservice.gestion_des_plats.entity.Plat;

import java.util.List;
import java.util.Optional;

public interface PlatService {

    List<Plat> getAllPlats();

    Optional<Plat> getPlatById(Long id);

    Plat createPlat(Plat plat);

    Plat updatePlat(Long id, Plat plat);

    void deletePlat(Long id);
}
