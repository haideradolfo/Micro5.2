package tn.esprit.twin.apigateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@EnableDiscoveryClient
public class ApiGatewayApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
    }

    @Bean
    public RouteLocator gatewayRoutes(RouteLocatorBuilder builder) {
        return builder.routes()
                // Route pour Réservation : on enlève le préfixe /reservations avant d'envoyer
                .route("reservation-route", r -> r.path("/reservations/**")
                        .filters(f -> f.stripPrefix(1))
                        .uri("lb://MS-reservation-s"))

                // Route pour Commandes : on enlève le préfixe /commandes
                .route("commandes-route", r -> r.path("/commandes/**")
                        .filters(f -> f.stripPrefix(1))
                        .uri("lb://gestionCommandes"))

                // Route pour Plats
                .route("plats-route", r -> r.path("/plats/**")
                        .filters(f -> f.stripPrefix(1))
                        .uri("lb://gestion-plats"))

                // Route pour Clients
                .route("clients-route", r -> r.path("/clients/**")
                        .filters(f -> f.stripPrefix(1))
                        .uri("lb://gestion-client"))

                // Route pour Personnel (NestJS)
                .route("personnel-route", r -> r.path("/personnel/**")
                        .filters(f -> f.stripPrefix(1))
                        .uri("lb://gestion-personnel"))
                .build();
    }
}
