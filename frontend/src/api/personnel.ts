import api from './axios';
import type { Employe, CreateEmployeDto, ApiResponse, PersonnelStats } from '../types';

export const personnelApi = {
  getAll: () =>
    api.get<Employe[]>('/api/personnel').then((r) => r.data),

  getById: (id: string) =>
    api.get<ApiResponse<Employe>>(`/api/personnel/${id}`).then((r) => r.data.data),

  getStats: () =>
    api.get<ApiResponse<PersonnelStats>>('/api/personnel/stats').then((r) => r.data.data),

  search: (q: string) =>
    api.get<ApiResponse<Employe[]>>(`/api/personnel/recherche?q=${q}`).then((r) => r.data.data),

  filterByPoste: (q: string) =>
    api.get<ApiResponse<Employe[]>>(`/api/personnel/poste?q=${q}`).then((r) => r.data.data),

  filterByDepartement: (q: string) =>
    api.get<ApiResponse<Employe[]>>(`/api/personnel/departement?q=${q}`).then((r) => r.data.data),

  create: (data: CreateEmployeDto) =>
    api.post<ApiResponse<Employe>>('/api/personnel', data).then((r) => r.data.data),

  update: (id: string, data: Partial<CreateEmployeDto>) =>
    api.put<ApiResponse<Employe>>(`/api/personnel/${id}`, data).then((r) => r.data.data),

  delete: (id: string) =>
    api.delete<ApiResponse<null>>(`/api/personnel/${id}`).then((r) => r.data),
};
