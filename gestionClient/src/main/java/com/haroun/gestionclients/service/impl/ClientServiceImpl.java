package com.haroun.gestionclients.service.impl;

import com.haroun.gestionclients.dto.ClientDTO;
import com.haroun.gestionclients.entity.Client;
import com.haroun.gestionclients.exception.ClientNotFoundException;
import com.haroun.gestionclients.repository.ClientRepository;
import com.haroun.gestionclients.service.ClientService;
import com.haroun.gestionclients.producer.ClientProducer;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ClientServiceImpl implements ClientService {

    private final ClientRepository clientRepository;
    private final ClientProducer clientProducer;

    public ClientServiceImpl(ClientRepository clientRepository, ClientProducer clientProducer) {
        this.clientRepository = clientRepository;
        this.clientProducer = clientProducer;
    }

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
        clientProducer.sendClientMessage("Nouveau client ajouté: " + saved.getNom());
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

    // ==================== Mappers ====================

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
