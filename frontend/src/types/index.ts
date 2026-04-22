export interface Client {
  id: number;
  nom: string;
  email: string;
  telephone: string;
}

export interface Plat {
  id: number;
  nom: string;
  description: string;
  prix: number;
}

export interface Commande {
  id: number;
  idClient: number;
  idPlat: number;
  quantite: number;
  prixUnitaire: number;
  dateCommande: string;
  montantTotal?: number;
}

export interface Reservation {
  id: number;
  numeroTable: number;
  capacite: number;
  etat: 'LIBRE' | 'RESERVEE' | 'OCCUPEE';
  idClient?: number;
}

export type Role = 'ADMIN' | 'MANAGER' | 'EMPLOYE' | 'STAGIAIRE' | 'DIRECTEUR';

export interface Employe {
  _id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  poste: string;
  role: Role;
  salaire: number;
  dateEmbauche: string;
  departement?: string;
  actif: boolean;
  adresse?: string;
}

export interface CreateEmployeDto {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  poste: string;
  role?: Role;
  salaire: number;
  dateEmbauche: string;
  departement?: string;
  actif?: boolean;
  adresse?: string;
}

export interface PersonnelStats {
  total: number;
  actifs: number;
  parRole: Record<string, number>;
  parDepartement: Record<string, number>;
}

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
}
