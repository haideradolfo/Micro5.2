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

import com.esprit.microservice.ms_reservation.feign.ClientClient;
import com.esprit.microservice.ms_reservation.dto.ClientDTO;

import com.esprit.microservice.ms_reservation.producer.ReservationProducer;
import com.esprit.microservice.ms_reservation.dto.ReservationDTO;

@RestController
@RequestMapping("/reservations")
@RefreshScope
public class ReservationRestAPI {

    @Value("${welcome.message}")
    private String welcomeMessage;

    @Autowired
    private ReservationService reservationService;

    @Autowired
    private ClientClient clientClient;

    @Autowired
    private ReservationProducer reservationProducer;

    // Déclencher manuellement un message RabbitMQ
    @GetMapping("/rabbit-test")
    public String triggerRabbit() {
        ReservationDTO dto = new ReservationDTO();
        dto.setNumeroTable(99);
        reservationProducer.sendReservation(dto);
        return "Message envoyé à RabbitMQ ! Regardez la console de gestionCommandes.";
    }

    // Endpoint pour tester la communication avec le microservice Client
    @GetMapping("/test-client/{id}")
    public String testClient(@PathVariable Long id) {
        try {
            ClientDTO client = clientClient.getClientById(id);
            return "Reservation a réussi à contacter Client : " + client.getNom();
        } catch (Exception e) {
            return "Échec de connexion au microservice Client depuis Reservation";
        }
    }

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


    @GetMapping("/client/{idClient}")
    public List<Reservation> getByClient(@PathVariable Long idClient) {
        return reservationService.getByClient(idClient);
    }

    @GetMapping("/disponible/{numeroTable}")
    public boolean verifierDisponibilite(@PathVariable int numeroTable) {
        return reservationService.verifierDisponibilite(numeroTable);
    }


}