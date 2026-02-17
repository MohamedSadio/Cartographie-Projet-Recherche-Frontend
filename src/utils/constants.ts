import type { ProjetStatut, Role } from '../types';

export const ROLES: Record<Role, string> = {
  CANDIDAT: 'CANDIDAT',
  GESTIONNAIRE: 'GESTIONNAIRE',
  ADMIN: 'ADMIN',
};

export const ROLE_LABELS: Record<Role, string> = {
  CANDIDAT: 'Candidat',
  GESTIONNAIRE: 'Gestionnaire',
  ADMIN: 'Administrateur',
};

export const STATUTS: Record<ProjetStatut, string> = {
  EN_COURS: 'EN_COURS',
  TERMINE: 'TERMINE',
  SUSPENDU: 'SUSPENDU',
};

export const STATUT_LABELS: Record<ProjetStatut, string> = {
  EN_COURS: 'En cours',
  TERMINE: 'Terminé',
  SUSPENDU: 'Suspendu',
};

export const STATUT_COLORS: Record<ProjetStatut, string> = {
  EN_COURS: '#3498db',   // Blue
  TERMINE: '#2ecc71',     // Green
  SUSPENDU: '#e74c3c',    // Red
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
  }).format(amount);
};

export const getInitials = (firstName: string, lastName: string): string => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
};

export const calculateDaysRemaining = (endDate: string): number => {
  const today = new Date();
  const end = new Date(endDate);
  const diffTime = end.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};
