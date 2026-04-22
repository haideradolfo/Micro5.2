package com.haroun.gestionclients.feign;

import com.haroun.gestionclients.dto.PlatDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "gestion-plats")
public interface PlatClient {

    /** Recupere tous les plats depuis gestionPlats */
    @GetMapping("/api/plats")
    List<PlatDTO> getAllPlats();

    /** Recupere un plat par son ID depuis gestionPlats */
    @GetMapping("/api/plats/{id}")
    PlatDTO getPlatById(@PathVariable("id") Long id);
}
