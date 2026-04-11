package com.esprit.microservice.gestion_des_plats.repository;

import com.esprit.microservice.gestion_des_plats.entity.Plat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlatRepository extends JpaRepository<Plat, Long> {
}
