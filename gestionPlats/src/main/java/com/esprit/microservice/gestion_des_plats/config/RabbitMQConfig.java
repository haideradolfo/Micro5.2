package com.esprit.microservice.gestion_des_plats.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    @Bean
    public Queue platQueue() {
        return new Queue("plats-queue");
    }

    @Bean
    public TopicExchange platExchange() {
        return new TopicExchange("plats-exchange");
    }

    @Bean
    public Binding platBinding(Queue platQueue, TopicExchange platExchange) {
        return BindingBuilder.bind(platQueue).to(platExchange).with("plats-routing-key");
    }
}
