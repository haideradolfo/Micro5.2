package com.haroun.gestionclients.feign;

import com.haroun.gestionclients.dto.PlatDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "gestion-plats")
public interface PlatClient {

    @GetMapping("/api/plats/{id}")
    PlatDTO getPlatById(@PathVariable("id") Long id);
}
