import { ApiClient } from './api-client';
import type {
  Projet,
  ProjetCreateRequest,
  ProjetUpdateRequest,
} from '../types';

export class ProjetService {
  static async getAllProjets(): Promise<Projet[]> {
    return ApiClient.get<Projet[]>('/projets');
  }

  static async getProjetById(id: string): Promise<Projet> {
    return ApiClient.get<Projet>(`/projets/${id}`);
  }

  static async getMesProjets(): Promise<Projet[]> {
    return ApiClient.get<Projet[]>('/projets/mes-projets');
  }

  static async getProjetsByDomaine(domaineId: string): Promise<Projet[]> {
    return ApiClient.get<Projet[]>(`/projets/domaine/${domaineId}`);
  }

  static async getProjetsByStatut(statut: string): Promise<Projet[]> {
    return ApiClient.get<Projet[]>(`/projets/statut/${statut}`);
  }

  static async createProjet(projetData: ProjetCreateRequest): Promise<Projet> {
    return ApiClient.post<Projet>('/projets', projetData);
  }

  static async updateProjet(
    id: string,
    projetData: ProjetUpdateRequest
  ): Promise<Projet> {
    return ApiClient.put<Projet>(`/projets/${id}`, projetData);
  }

  static async updateStatut(id: string, statut: string): Promise<Projet> {
    return ApiClient.put<Projet>(`/projets/${id}/statut?statut=${statut}`);
  }

  static async updateAvancement(id: string, avancement: number): Promise<Projet> {
    return ApiClient.put<Projet>(
      `/projets/${id}/avancement?avancement=${avancement}`
    );
  }

  static async deleteProjet(id: string): Promise<void> {
    await ApiClient.delete(`/projets/${id}`);
  }
}
