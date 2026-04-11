package com.esprit.microservice.ms_reservation.controller;

import com.esprit.microservice.ms_reservation.Reservation;
import com.esprit.microservice.ms_reservation.service.ReservationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.context.config.annotation.RefreshScope;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reservations")
@RefreshScope
public class ReservationRestAPI {

    @Value("${welcome.message}")
    private String welcomeMessage;

    @Autowired
    private ReservationService reservationService;

    @GetMapping("/welcome")
    public String welcome() {
        return welcomeMessage;
    }

    @GetMapping
    public List<Reservation> getAllReservations() {
        return reservationService.getAllReservations();
    }

    @GetMapping("/{id}")
    public Reservation getReservationById(@PathVariable int id) {
        return reservationService.getReservationById(id);
    }

    @PostMapping
    public Reservation addReservation(@RequestBody Reservation reservation) {
        return reservationService.addReservation(reservation);
    }

    @DeleteMapping("/{id}")
    public void deleteReservation(@PathVariable int id) {
        reservationService.deleteReservation(id);
    }


    @GetMapping("/disponible/{numeroTable}")
    public boolean verifierDisponibilite(@PathVariable int numeroTable) {
        return reservationService.verifierDisponibilite(numeroTable);
    }


}