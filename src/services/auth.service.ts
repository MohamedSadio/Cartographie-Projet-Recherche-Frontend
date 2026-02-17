import { ApiClient } from './api-client';
import type{
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  User
} from '../types';

export class AuthService {
  static async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await ApiClient.post<AuthResponse>(
      '/auth/login',
      credentials
    );
    
    // Store user data
    localStorage.setItem('token', response.token);
    localStorage.setItem('userId', response.userId);
    localStorage.setItem('role', response.role);
    localStorage.setItem('userName', `${response.prenom} ${response.nom}`);
    
    return response;
  }

  static async register(userData: RegisterRequest): Promise<User> {
    return ApiClient.post<User>('/users', userData);
  }

  static async getProfile(): Promise<User> {
    return ApiClient.get<User>('/auth/me');
  }

  static logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('role');
    localStorage.removeItem('userName');
    window.location.href = '/login';
  }

  static isAuthenticated(): boolean {
    return localStorage.getItem('token') !== null;
  }

  static getToken(): string | null {
    return localStorage.getItem('token');
  }

  static getRole(): string | null {
    return localStorage.getItem('role');
  }

  static hasRole(role: string): boolean {
    return this.getRole() === role;
  }

  static hasAnyRole(...roles: string[]): boolean {
    const userRole = this.getRole();
    return userRole ? roles.includes(userRole) : false;
  }

  static getUserId(): string | null {
    return localStorage.getItem('userId');
  }

  static getUserName(): string | null {
    return localStorage.getItem('userName');
  }
}
