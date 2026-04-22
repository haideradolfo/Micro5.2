package com.esprit.microservice.gestion_des_plats.producer;

import com.esprit.microservice.gestion_des_plats.config.RabbitMQConfig;
import com.esprit.microservice.gestion_des_plats.dto.PlatDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.AmqpException;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;

@Service
public class PlatProducer {

    private final RabbitTemplate rabbitTemplate;
    private static final Logger log = LoggerFactory.getLogger(PlatProducer.class);

    public PlatProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void sendPlat(PlatDTO platDTO) {
        try {
            rabbitTemplate.convertAndSend(RabbitMQConfig.PLAT_CLIENT_QUEUE, platDTO);
            log.info("PlatDTO envoye a la queue '{}': {}", RabbitMQConfig.PLAT_CLIENT_QUEUE, platDTO);
        } catch (AmqpException e) {
            log.error("Erreur lors de l'envoi du plat a RabbitMQ", e);
            throw e;
        }
    }
}
