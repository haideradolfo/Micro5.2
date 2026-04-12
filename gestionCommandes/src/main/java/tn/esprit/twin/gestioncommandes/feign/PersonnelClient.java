package tn.esprit.twin.gestioncommandes.feign;

import tn.esprit.twin.gestioncommandes.dto.PersonnelDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "gestion-personnel")
public interface PersonnelClient {

    @GetMapping("/api/personnel")
    List<PersonnelDTO> getAllPersonnel();

    @GetMapping("/api/personnel/{id}")
    PersonnelDTO getPersonnelById(@PathVariable("id") String id);
}
