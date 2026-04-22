package com.haroun.gestionclients.consumer;

import com.haroun.gestionclients.config.RabbitMQConfig;
import com.haroun.gestionclients.dto.PlatDTO;
import com.haroun.gestionclients.service.ClientService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
public class PlatConsumer {

    private final ClientService clientService;
    private static final Logger log = LoggerFactory.getLogger(PlatConsumer.class);

    public PlatConsumer(ClientService clientService) {
        this.clientService = clientService;
    }

    /**
     * Ecoute la queue plat-client-queue.
     * Spring convertit automatiquement le message JSON en PlatDTO
     * grace au Jackson2JsonMessageConverter configure dans RabbitMQConfig.
     */
    @RabbitListener(queues = RabbitMQConfig.PLAT_CLIENT_QUEUE,
                    containerFactory = "rabbitListenerContainerFactory")
    public void receivePlat(PlatDTO platDTO) {
        log.info("PlatDTO recu depuis RabbitMQ : {}", platDTO);
        clientService.receivePlatNotification(platDTO);
    }
}
