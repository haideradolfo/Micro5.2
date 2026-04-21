package com.esprit.microservice.gestion_des_plats.service.impl;

import com.esprit.microservice.gestion_des_plats.entity.Plat;
import com.esprit.microservice.gestion_des_plats.repository.PlatRepository;
import com.esprit.microservice.gestion_des_plats.service.PlatService;
import com.esprit.microservice.gestion_des_plats.producer.PlatProducer;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PlatServiceImpl implements PlatService {

    private final PlatRepository platRepository;
    private final PlatProducer platProducer;

    public PlatServiceImpl(PlatRepository platRepository, PlatProducer platProducer) {
        this.platRepository = platRepository;
        this.platProducer = platProducer;
    }

    @Override
    public List<Plat> getAllPlats() {
        return platRepository.findAll();
    }

    @Override
    public Optional<Plat> getPlatById(Long id) {
        return platRepository.findById(id);
    }

    @Override
    public Plat createPlat(Plat plat) {
        Plat created = platRepository.save(plat);
        platProducer.sendPlatMessage("Nouveau plat créé: " + created.getNom());
        return created;
    }

    @Override
    public Plat updatePlat(Long id, Plat plat) {
        Plat existing = platRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plat not found with id: " + id));
        existing.setNom(plat.getNom());
        existing.setDescription(plat.getDescription());
        existing.setPrix(plat.getPrix());
        return platRepository.save(existing);
    }

    @Override
    public void deletePlat(Long id) {
        platRepository.deleteById(id);
    }
}
