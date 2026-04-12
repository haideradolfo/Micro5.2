package tn.esprit.twin.gestioncommandes.consumer;

import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
public class PlatConsumer {

    @RabbitListener(queues = "plats-queue")
    public void receivePlatMessage(String message) {
        System.out.println("--- [RABBITMQ] Message reçu de GESTION-PLATS : " + message);
    }
}
