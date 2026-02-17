
export type Role = 'CANDIDAT' | 'GESTIONNAIRE' | 'ADMIN';

// User and Auth Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  userId: string;
  email: string;
  nom: string;
  prenom: string;
  role: Role;
}

export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: Role;
  dateCreation: string;
  actif: boolean;
}


// Project Types
export interface Projet {
  projectId: string;
  titreProjet: string;
  domaineNom: string;
  domaineId?: string;
  description: string;
  dateDebut: string;
  dateFin: string;
  statutProjet: ProjetStatut;
  budgetEstime: number;
  institution: string;
  responsableNom: string;
  niveauAvancement: number;
  nombreParticipants: number;
}

export interface ProjetCreateRequest {
  titreProjet: string;
  domaineId: string;
  description: string;
  dateDebut: string;
  dateFin: string;
  budgetEstime: number;
  institution: string;
}

export interface ProjetUpdateRequest {
  titreProjet?: string;
  domaineId?: string;
  description?: string;
  dateDebut?: string;
  dateFin?: string;
  budgetEstime?: number;
  institution?: string;
}

export type ProjetStatut = 'EN_COURS' | 'TERMINE' | 'SUSPENDU';

// Domain Types
export interface Domaine {
  id: string;
  nomDomaine: string;
  description: string;
  couleur: string;
  nombreProjets: number;
}

export interface DomaineCreateRequest {
  nomDomaine: string;
  description: string;
  couleur: string;
}

// Participation Types
export interface Participation {
  id: string;
  participantId: string;
  participantNom: string;
  participantEmail: string;
  projetId: string;
  projetTitre: string;
  dateParticipation: string;
  roleParticipant: string;
  actif: boolean;
}

export interface ParticipationRequest {
  projetId: string;
  participantId: string;
  roleParticipant: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  timestamp: string;
}

export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}

// Statistics Types
export interface StatisticsData {
  totalProjets?: number;
  projetsParDomaine?: Record<string, number>;
  projetsParStatut?: Record<string, number>;
  budgetParDomaine?: Record<string, number>;
  tauxMoyenAvancement?: number;
  evolutionTemporelle?: Array<{
    mois: string;
    nombre: number;
  }>;
  projetsParParticipant?: Array<{
    participant: string;
    nombreProjets: number;
  }>;
}
