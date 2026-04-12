package com.haroun.gestionclients.producer;

import org.springframework.amqp.core.AmqpTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ClientProducer {

    @Autowired
    private AmqpTemplate amqpTemplate;

    public void sendClientMessage(String msg) {
        amqpTemplate.convertAndSend("clients-exchange", "clients-routing-key", msg);
        System.out.println("Message RabbitMQ envoyé par Client: " + msg);
    }
}
