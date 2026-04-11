package com.esprit.microservice.gestion_des_plats;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class GestionDesPlatsApplication {

    public static void main(String[] args) {
        SpringApplication.run(GestionDesPlatsApplication.class, args);
    }

}
