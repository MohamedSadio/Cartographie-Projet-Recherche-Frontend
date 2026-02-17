import { ApiClient } from './api-client';
import type { StatisticsData } from '../types';

export class StatisticsService {
  static async getTotalProjets(): Promise<number> {
    const data = await ApiClient.get<number | { total: number }>(
      '/statistiques/total-projets'
    );
    // Handle both direct number and object with total property
    if (typeof data === 'number') {
      return data;
    }
    return (data as { total: number }).total || 0;
  }

  static async getProjetsParDomaine(): Promise<Record<string, number>> {
    const data = await ApiClient.get<Record<string, number>>(
      '/statistiques/projets-par-domaine'
    );
    return data || {};
  }

  static async getProjetsParStatut(): Promise<Record<string, number>> {
    const data = await ApiClient.get<Record<string, number>>(
      '/statistiques/projets-par-statut'
    );
    return data || {};
  }

  static async getEvolutionTemporelle(): Promise<
    Array<{ mois: string; nombre: number }>
  > {
    const data = await ApiClient.get<
      Array<{ mois: string; nombre: number }> | { evolution: Array<{ mois: string; nombre: number }> }
    >('/statistiques/evolution-temporelle');
    
    if (Array.isArray(data)) {
      return data;
    }
    return (data as { evolution: Array<{ mois: string; nombre: number }> }).evolution || [];
  }

  static async getProjetsParParticipant(): Promise<
    Array<{ participant: string; nombreProjets: number }>
  > {
    const data = await ApiClient.get<
      Array<{ participant: string; nombreProjets: number }> | { data: Array<{ participant: string; nombreProjets: number }> }
    >('/statistiques/projets-par-participant');
    
    if (Array.isArray(data)) {
      return data;
    }
    return (data as { data: Array<{ participant: string; nombreProjets: number }> }).data || [];
  }

  static async getBudgetParDomaine(): Promise<Record<string, number>> {
    const data = await ApiClient.get<Record<string, number>>(
      '/statistiques/budget-par-domaine'
    );
    return data || {};
  }

  static async getTauxMoyenAvancement(): Promise<number> {
    const data = await ApiClient.get<number | { taux: number }>(
      '/statistiques/taux-moyen-avancement'
    );
    // Handle both direct number and object with taux property
    if (typeof data === 'number') {
      return data;
    }
    return (data as { taux: number }).taux || 0;
  }

  static async getDashboard(): Promise<StatisticsData> {
    return ApiClient.get<StatisticsData>('/statistiques/dashboard');
  }
}
