import api from './axios';
import type { Reservation } from '../types';

export const reservationsApi = {
  getAll: () => api.get<Reservation[]>('/reservations').then((r) => r.data),

  getById: (id: number) =>
    api.get<Reservation>(`/reservations/${id}`).then((r) => r.data),

  getByClient: (idClient: number) =>
    api.get<Reservation[]>(`/reservations/client/${idClient}`).then((r) => r.data),

  create: (data: Omit<Reservation, 'id'>) =>
    api.post<Reservation>('/reservations', data).then((r) => r.data),

  delete: (id: number) => api.delete(`/reservations/${id}`),

  checkDisponibilite: (numeroTable: number) =>
    api.get<boolean>(`/reservations/disponible/${numeroTable}`).then((r) => r.data),
};
