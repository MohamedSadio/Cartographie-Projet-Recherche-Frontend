import { ApiClient } from './api-client';
import type { User, RegisterRequest } from '../types';

export class UserService {
  static async getAllUsers(): Promise<User[]> {
    return ApiClient.get<User[]>('/users');
  }

  static async getUserById(id: string): Promise<User> {
    return ApiClient.get<User>(`/users/${id}`);
  }

  static async getUserByEmail(email: string): Promise<User> {
    return ApiClient.get<User>(`/users/email/${email}`);
  }

  static async getUsersByRole(role: string): Promise<User[]> {
    return ApiClient.get<User[]>(`/users/role/${role}`);
  }

  static async createUser(userData: RegisterRequest): Promise<User> {
    return ApiClient.post<User>('/users', userData);
  }

  static async updateUser(id: string, userData: Partial<RegisterRequest>): Promise<User> {
    return ApiClient.put<User>(`/users/${id}`, userData);
  }

  static async changeRole(id: string, newRole: string): Promise<User> {
    return ApiClient.put<User>(`/users/${id}/role?newRole=${newRole}`);
  }

  static async toggleUserStatus(id: string): Promise<User> {
    return ApiClient.put<User>(`/users/${id}/toggle-status`);
  }

  static async deleteUser(id: string): Promise<void> {
    await ApiClient.delete(`/users/${id}`);
  }
}
