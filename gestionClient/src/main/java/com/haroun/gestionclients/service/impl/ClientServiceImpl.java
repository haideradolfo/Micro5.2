package com.haroun.gestionclients.service.impl;

import com.haroun.gestionclients.dto.ClientDTO;
import com.haroun.gestionclients.dto.PlatDTO;
import com.haroun.gestionclients.entity.Client;
import com.haroun.gestionclients.exception.ClientNotFoundException;
import com.haroun.gestionclients.feign.PlatClient;
import com.haroun.gestionclients.repository.ClientRepository;
import com.haroun.gestionclients.service.ClientService;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClientServiceImpl implements ClientService {

    private final ClientRepository clientRepository;
    private final PlatClient platClient;
    private static final Logger log = LoggerFactory.getLogger(ClientServiceImpl.class);

    // Cache en memoire des plats recus via RabbitMQ
    private final List<PlatDTO> platsRecus = new ArrayList<>();

    // ===== CRUD =====

    @Override
    public List<ClientDTO> getAllClients() {
        return clientRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public ClientDTO getClientById(Long id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new ClientNotFoundException(id));
        return toDTO(client);
    }

    @Override
    public ClientDTO createClient(ClientDTO clientDTO) {
        Client client = toEntity(clientDTO);
        Client saved = clientRepository.save(client);
        log.info("Nouveau client cree : {}", saved.getNom());
        return toDTO(saved);
    }

    @Override
    public ClientDTO updateClient(Long id, ClientDTO clientDTO) {
        Client existing = clientRepository.findById(id)
                .orElseThrow(() -> new ClientNotFoundException(id));
        existing.setNom(clientDTO.getNom());
        existing.setEmail(clientDTO.getEmail());
        existing.setTelephone(clientDTO.getTelephone());
        Client updated = clientRepository.save(existing);
        return toDTO(updated);
    }

    @Override
    public void deleteClient(Long id) {
        if (!clientRepository.existsById(id)) {
            throw new ClientNotFoundException(id);
        }
        clientRepository.deleteById(id);
    }

    // ===== METIERS AVANCES =====

    @Override
    public List<ClientDTO> searchClientsByNom(String keyword) {
        return clientRepository.findByNomContainingIgnoreCase(keyword)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public ClientDTO getClientByEmail(String email) {
        Client client = clientRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Client introuvable avec l'email : " + email));
        return toDTO(client);
    }

    @Override
    public long countClients() {
        return clientRepository.count();
    }

    // ===== COMMUNICATION SYNCHRONE (OpenFeign) =====

    @Override
    public List<PlatDTO> getAllPlatsFromService() {
        return platClient.getAllPlats();
    }

    @Override
    public PlatDTO getPlatByIdFromService(Long platId) {
        return platClient.getPlatById(platId);
    }

    // ===== COMMUNICATION ASYNCHRONE (RabbitMQ) =====

    @Override
    public void receivePlatNotification(PlatDTO platDTO) {
        log.info("Traitement du PlatDTO recu : {}", platDTO.getNom());
        platsRecus.add(platDTO);
        log.info("Plat ajoute a la liste des plats recus : {}", platDTO.getNom());
        log.info("Notification : Nouveau plat disponible - {}", platDTO.getNom());
    }

    @Override
    public List<PlatDTO> getPlatsRecus() {
        return platsRecus;
    }

    // ===== Mappers =====

    private ClientDTO toDTO(Client client) {
        return new ClientDTO(
                client.getId(),
                client.getNom(),
                client.getEmail(),
                client.getTelephone()
        );
    }

    private Client toEntity(ClientDTO dto) {
        return new Client(
                dto.getId(),
                dto.getNom(),
                dto.getEmail(),
                dto.getTelephone()
        );
    }
}
