package tn.esprit.twin.gestioncommandes.consumer;

import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
public class ClientConsumer {

    @RabbitListener(queues = "clients-queue")
    public void receiveClientMessage(String message) {
        System.out.println("--- [RABBITMQ] Message reçu de GESTION-CLIENT : " + message);
    }
}
