import api from './axios';
import type { Plat } from '../types';

export const platsApi = {
  getAll: () => api.get<Plat[]>('/api/plats').then((r) => r.data),

  getById: (id: number) =>
    api.get<Plat>(`/api/plats/${id}`).then((r) => r.data),

  create: (data: Omit<Plat, 'id'>) =>
    api.post<Plat>('/api/plats', data).then((r) => r.data),

  update: (id: number, data: Omit<Plat, 'id'>) =>
    api.put<Plat>(`/api/plats/${id}`, data).then((r) => r.data),

  delete: (id: number) => api.delete(`/api/plats/${id}`),
};
