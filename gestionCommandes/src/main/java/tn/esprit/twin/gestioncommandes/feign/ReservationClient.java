package tn.esprit.twin.gestioncommandes.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "MS-reservation-s")
public interface ReservationClient {

    @GetMapping("/reservations/disponible/{numeroTable}")
    boolean verifierDisponibilite(@PathVariable("numeroTable") int numeroTable);
}