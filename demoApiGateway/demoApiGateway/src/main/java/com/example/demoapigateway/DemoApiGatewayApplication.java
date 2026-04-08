package com.example.demoapigateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@EnableDiscoveryClient
public class DemoApiGatewayApplication {

	public static void main(String[] args) {
		SpringApplication.run(DemoApiGatewayApplication.class, args);
	}

	@Bean
	public RouteLocator gatewayroutes(RouteLocatorBuilder builder)
	{
		return builder.routes()
				.route("idroute1candidat",r->r.path("/candidats/**")
						.uri("lb://MSCandidat4TWIN6"))
				.route("idroute1jobs",r->r.path("/jobs/**")
						.uri("lb://MS-job-s"))

				.route("reservation-route", r -> r.path("/reservations/**")
						.uri("lb://MS-reservation-s"))
				.build();

	}
}
