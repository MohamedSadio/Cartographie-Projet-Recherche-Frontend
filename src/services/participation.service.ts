import { ApiClient } from './api-client';
import type { Participation, ParticipationRequest } from '../types';

export class ParticipationService {
  static async getParticipationsByProjet(
    projetId: string
  ): Promise<Participation[]> {
    return ApiClient.get<Participation[]>(
      `/participations/projet/${projetId}`
    );
  }

  static async getParticipationsByUser(userId: string): Promise<Participation[]> {
    return ApiClient.get<Participation[]>(
      `/participations/user/${userId}`
    );
  }

  static async getActiveParticipations(userId: string): Promise<Participation[]> {
    return ApiClient.get<Participation[]>(
      `/participations/user/${userId}/actives`
    );
  }

  static async addParticipant(
    data: ParticipationRequest
  ): Promise<Participation> {
    return ApiClient.post<Participation>('/participations', data);
  }

  static async removeParticipant(
    projetId: string,
    participantId: string
  ): Promise<void> {
    await ApiClient.delete(
      `/participations/${projetId}/participants/${participantId}`
    );
  }
}
