import { ApiClient } from './api-client';

export class OAuth2Service {
  /**
   * Initiate Google login flow
   * Redirects user to Google OAuth2 endpoint
   */
  static async initiateGoogleLogin(): Promise<void> {
    try {
      const response = await ApiClient.get<string>(
        '/auth/google/login'
      );
      // Redirect to Google OAuth endpoint
      window.location.href = response;
    } catch (error) {
      console.error('Failed to initiate Google login:', error);
      throw new Error('Impossible de se connecter avec Google');
    }
  }

  /**
   * Check if we're in a OAuth2 callback
   * Called after Google redirects back to app
   */
  static isOAuth2Callback(): boolean {
    return window.location.pathname === '/oauth2/callback';
  }

  /**
   * Extract token from URL after Google callback
   * Backend redirects to /#/oauth2/callback with token in params
   */
  static getOAuth2Token(): string | null {
    const params = new URLSearchParams(window.location.hash.substring(1));
    return params.get('token');
  }

  /**
   * Extract user info from URL after Google callback
   */
  static getOAuth2UserInfo(): {
    userId: string;
    email: string;
    nom: string;
    prenom: string;
    role: string;
  } | null {
    try {
      const params = new URLSearchParams(window.location.hash.substring(1));
      const userInfo = params.get('user');
      if (userInfo) {
        return JSON.parse(decodeURIComponent(userInfo));
      }
    } catch (error) {
      console.error('Failed to parse OAuth2 user info:', error);
    }
    return null;
  }
}
