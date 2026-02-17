import React, { createContext, useContext, useEffect, useState } from 'react';
import { AuthService } from '../services';
import type { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  role: Role | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<Role | null>(null);

  useEffect(() => {
    const initializeAuth = async () => {
      if (AuthService.isAuthenticated()) {
        try {
          const userProfile = await AuthService.getProfile();
          setUser(userProfile);
          setIsAuthenticated(true);
          setRole(userProfile.role);
        } catch (error) {
          console.error('Failed to load user profile:', error);
          AuthService.logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const authResponse = await AuthService.login({ email, password });
      setUser({
        id: authResponse.userId,
        nom: authResponse.nom,
        prenom: authResponse.prenom,
        email: authResponse.email,
        role: authResponse.role,
        dateCreation: new Date().toISOString().split('T')[0],
        actif: true,
      });
      setIsAuthenticated(true);
      setRole(authResponse.role);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setRole(null);
    AuthService.logout();
  };

  const refreshUser = async () => {
    if (AuthService.isAuthenticated()) {
      try {
        const userProfile = await AuthService.getProfile();
        setUser(userProfile);
        setRole(userProfile.role);
      } catch (error) {
        console.error('Failed to refresh user profile:', error);
        logout();
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        role,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
