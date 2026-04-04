package com.esprit.microservice.ms_reservation.producer;

import com.esprit.microservice.ms_reservation.config.RabbitMQConfig;
import com.esprit.microservice.ms_reservation.dto.ReservationDTO;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ReservationProducer {

    @Autowired
    private RabbitTemplate rabbitTemplate;

    public void sendReservation(ReservationDTO reservationDTO) {
        rabbitTemplate.convertAndSend(RabbitMQConfig.RESERVATION_QUEUE, reservationDTO);
        System.out.println("Message envoyé vers RabbitMQ : table " + reservationDTO.getNumeroTable());
    }
}
