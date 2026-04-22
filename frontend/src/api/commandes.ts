import api from './axios';
import type { Commande } from '../types';

export const commandesApi = {
  getAll: () => api.get<Commande[]>('/api/commandes').then((r) => r.data),

  getById: (id: number) =>
    api.get<Commande>(`/api/commandes/${id}`).then((r) => r.data),

  getByClient: (idClient: number) =>
    api.get<Commande[]>(`/api/commandes/client/${idClient}`).then((r) => r.data),

  getHistorique: () =>
    api.get<Commande[]>('/api/commandes/historique').then((r) => r.data),

  create: (data: Omit<Commande, 'id' | 'dateCommande' | 'montantTotal'>) =>
    api.post<Commande>('/api/commandes', data).then((r) => r.data),

  update: (id: number, data: Omit<Commande, 'id' | 'dateCommande' | 'montantTotal'>) =>
    api.put<Commande>(`/api/commandes/${id}`, data).then((r) => r.data),

  delete: (id: number) => api.delete(`/api/commandes/${id}`),

  getTotal: (id: number) =>
    api.get<number>(`/api/commandes/${id}/total`).then((r) => r.data),
};
