package com.esprit.microservice.gestion_des_plats.repository;

import com.esprit.microservice.gestion_des_plats.entity.Plat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PlatRepository extends JpaRepository<Plat, Long> {

    List<Plat> findByNomContainingIgnoreCase(String keyword);

    List<Plat> findByPrixBetween(Double minPrix, Double maxPrix);

    List<Plat> findByPrixLessThanEqual(Double maxPrix);

    Optional<Plat> findTopByOrderByPrixAsc();

    Optional<Plat> findTopByOrderByPrixDesc();
}
