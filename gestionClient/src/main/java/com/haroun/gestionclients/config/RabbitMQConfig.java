package com.haroun.gestionclients.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    @Bean
    public Queue clientQueue() {
        return new Queue("clients-queue");
    }

    @Bean
    public TopicExchange clientExchange() {
        return new TopicExchange("clients-exchange");
    }

    @Bean
    public Binding clientBinding(Queue clientQueue, TopicExchange clientExchange) {
        return BindingBuilder.bind(clientQueue).to(clientExchange).with("clients-routing-key");
    }
}
