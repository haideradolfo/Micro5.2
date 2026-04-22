package com.haroun.gestionclients.service;

import com.haroun.gestionclients.dto.ClientDTO;
import com.haroun.gestionclients.dto.PlatDTO;

import java.util.List;

public interface ClientService {

    // ===== CRUD =====
    List<ClientDTO> getAllClients();

    ClientDTO getClientById(Long id);

    ClientDTO createClient(ClientDTO clientDTO);

    ClientDTO updateClient(Long id, ClientDTO clientDTO);

    void deleteClient(Long id);

    // ===== METIERS AVANCES =====

    /** Recherche clients par mot-cle dans le nom */
    List<ClientDTO> searchClientsByNom(String keyword);

    /** Recupere un client par son email */
    ClientDTO getClientByEmail(String email);

    /** Compte le nombre total de clients */
    long countClients();

    // ===== COMMUNICATION SYNCHRONE (OpenFeign) =====

    /** Recupere tous les plats disponibles depuis gestionPlats via Feign */
    List<PlatDTO> getAllPlatsFromService();

    /** Recupere un plat specifique depuis gestionPlats via Feign */
    PlatDTO getPlatByIdFromService(Long platId);

    // ===== COMMUNICATION ASYNCHRONE (RabbitMQ) =====

    /** Appele par PlatConsumer quand un message RabbitMQ est recu */
    void receivePlatNotification(PlatDTO platDTO);

    /** Retourne la liste des plats recus via RabbitMQ */
    List<PlatDTO> getPlatsRecus();
}
