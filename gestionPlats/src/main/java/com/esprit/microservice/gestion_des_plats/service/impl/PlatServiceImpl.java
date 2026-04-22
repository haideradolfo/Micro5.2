package com.esprit.microservice.gestion_des_plats.service.impl;

import com.esprit.microservice.gestion_des_plats.config.RabbitMQConfig;
import com.esprit.microservice.gestion_des_plats.dto.PlatDTO;
import com.esprit.microservice.gestion_des_plats.entity.Plat;
import com.esprit.microservice.gestion_des_plats.producer.PlatProducer;
import com.esprit.microservice.gestion_des_plats.repository.PlatRepository;
import com.esprit.microservice.gestion_des_plats.service.PlatService;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PlatServiceImpl implements PlatService {

    private final PlatRepository platRepository;
    private final PlatProducer platProducer;
    private static final Logger log = LoggerFactory.getLogger(PlatServiceImpl.class);

    // ===== CRUD =====

    @Override
    public List<Plat> getAllPlats() {
        return platRepository.findAll();
    }

    @Override
    public Optional<Plat> getPlatById(Long id) {
        return platRepository.findById(id);
    }

    @Override
    @Transactional
    public Plat createPlat(Plat plat) {
        Plat saved = platRepository.save(plat);
        log.info("Plat sauvegarde en base : {}", saved.getNom());

        // Envoyer un PlatDTO vers gestionClient via RabbitMQ (communication asynchrone)
        PlatDTO platDTO = new PlatDTO(saved.getId(), saved.getNom(),
                                      saved.getDescription(), saved.getPrix());
        platProducer.sendPlat(platDTO);

        return saved;
    }

    @Override
    public Plat updatePlat(Long id, Plat plat) {
        Plat existing = platRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plat introuvable avec l'id : " + id));
        existing.setNom(plat.getNom());
        existing.setDescription(plat.getDescription());
        existing.setPrix(plat.getPrix());
        return platRepository.save(existing);
    }

    @Override
    public void deletePlat(Long id) {
        platRepository.deleteById(id);
    }

    // ===== METIERS AVANCES =====

    @Override
    public List<Plat> searchPlatsByNom(String keyword) {
        return platRepository.findByNomContainingIgnoreCase(keyword);
    }

    @Override
    public List<Plat> getPlatsByPrixRange(Double minPrix, Double maxPrix) {
        return platRepository.findByPrixBetween(minPrix, maxPrix);
    }

    @Override
    public Optional<Plat> getPlatLeMoinsCher() {
        return platRepository.findTopByOrderByPrixAsc();
    }

    @Override
    public Optional<Plat> getPlatLePlusCher() {
        return platRepository.findTopByOrderByPrixDesc();
    }

    @Override
    public Double getPrixMoyen() {
        List<Plat> plats = platRepository.findAll();
        if (plats.isEmpty()) {
            return 0.0;
        }
        return plats.stream()
                .mapToDouble(Plat::getPrix)
                .average()
                .orElse(0.0);
    }
}
