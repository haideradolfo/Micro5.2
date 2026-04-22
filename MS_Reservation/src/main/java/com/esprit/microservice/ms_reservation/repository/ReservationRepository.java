package com.esprit.microservice.ms_reservation.repository;

import com.esprit.microservice.ms_reservation.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Integer> {
    java.util.List<Reservation> findByIdClient(Long idClient);
}