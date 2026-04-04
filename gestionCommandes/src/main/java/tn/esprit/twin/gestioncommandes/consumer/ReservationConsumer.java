package tn.esprit.twin.gestioncommandes.consumer;

import tn.esprit.twin.gestioncommandes.config.RabbitMQConfig;
import tn.esprit.twin.gestioncommandes.dto.ReservationDTO;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
public class ReservationConsumer {

    @RabbitListener(queues = RabbitMQConfig.RESERVATION_QUEUE)
    public void recevoirReservation(ReservationDTO reservationDTO) {
        System.out.println("Message reçu depuis Reservation MS : table "
                + reservationDTO.getNumeroTable()
                + " | état = " + reservationDTO.getEtat());
    }
}
