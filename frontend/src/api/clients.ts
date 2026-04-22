import api from './axios';
import type { Client } from '../types';

export const clientsApi = {
  getAll: () => api.get<Client[]>('/api/clients').then((r) => r.data),

  getById: (id: number) =>
    api.get<Client>(`/api/clients/${id}`).then((r) => r.data),

  getByEmail: async (email: string): Promise<Client | undefined> => {
    const clients = await clientsApi.getAll();
    return clients.find((c) => c.email === email);
  },

  create: (data: Omit<Client, 'id'>) =>
    api.post<Client>('/api/clients', data).then((r) => r.data),

  update: (id: number, data: Omit<Client, 'id'>) =>
    api.put<Client>(`/api/clients/${id}`, data).then((r) => r.data),

  delete: (id: number) => api.delete(`/api/clients/${id}`),
};
