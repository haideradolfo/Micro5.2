package com.esprit.microservice.ms_reservation.service;

import com.esprit.microservice.ms_reservation.Reservation;
import com.esprit.microservice.ms_reservation.repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import com.esprit.microservice.ms_reservation.producer.ReservationProducer;
import com.esprit.microservice.ms_reservation.dto.ReservationDTO;

@Service
public class ReservationService {

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private ReservationProducer reservationProducer;

    // Ajouter une réservation
    public Reservation addReservation(Reservation r) {
        Reservation saved = reservationRepository.save(r);

        ReservationDTO dto = new ReservationDTO(
                saved.getId(),
                saved.getNumeroTable(),
                saved.getCapacite(),
                saved.getEtat(),
                saved.getIdClient()
        );

        reservationProducer.sendReservation(dto);

        return saved;
    }

    // Afficher toutes les réservations
    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    // Récupérer une réservation par id
    public Reservation getReservationById(int id) {
        return reservationRepository.findById(id).orElse(null);
    }

    // Supprimer une réservation
    public void deleteReservation(int id) {
        reservationRepository.deleteById(id);
    }

    public List<Reservation> getByClient(Long idClient) {
        return reservationRepository.findByIdClient(idClient);
    }

    public boolean verifierDisponibilite(int numeroTable) {
        List<Reservation> reservations = reservationRepository.findAll();
        for (Reservation r : reservations) {
            if (r.getNumeroTable() == numeroTable && !"LIBRE".equalsIgnoreCase(r.getEtat())) {
                return false;
            }
        }
        return true;
    }
}