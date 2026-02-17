import { ApiClient } from './api-client';
import type { Domaine, DomaineCreateRequest } from '../types';

export class DomaineService {
  static async getAllDomaines(): Promise<Domaine[]> {
    return ApiClient.get<Domaine[]>('/domaines');
  }

  static async getDomaineById(id: string): Promise<Domaine> {
    return ApiClient.get<Domaine>(`/domaines/${id}`);
  }

  static async getDomaineByNom(nom: string): Promise<Domaine> {
    return ApiClient.get<Domaine>(`/domaines/nom/${nom}`);
  }

  static async createDomaine(domaineData: DomaineCreateRequest): Promise<Domaine> {
    return ApiClient.post<Domaine>('/domaines', domaineData);
  }

  static async updateDomaine(
    id: string,
    domaineData: Partial<DomaineCreateRequest>
  ): Promise<Domaine> {
    return ApiClient.put<Domaine>(`/domaines/${id}`, domaineData);
  }

  static async deleteDomaine(id: string): Promise<void> {
    await ApiClient.delete(`/domaines/${id}`);
  }
}
