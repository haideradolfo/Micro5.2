package com.esprit.microservice.gestion_des_plats.producer;

import org.springframework.amqp.core.AmqpTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PlatProducer {

    @Autowired
    private AmqpTemplate amqpTemplate;

    public void sendPlatMessage(String msg) {
        amqpTemplate.convertAndSend("plats-exchange", "plats-routing-key", msg);
        System.out.println("Message RabbitMQ envoyé par Plats: " + msg);
    }
}
