package com.haroun.gestionclients.feign;

import com.haroun.gestionclients.dto.ReservationDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "MS-reservation-s")
public interface ReservationClient {

    @GetMapping("/reservations/disponible/{numeroTable}")
    boolean getDisponibilite(@PathVariable("numeroTable") int numeroTable);
}
