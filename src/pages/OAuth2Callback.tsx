import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loading, Error as ErrorComponent } from '../components';

export const OAuth2Callback: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get token from URL hash or search params
        const params = new URLSearchParams(window.location.hash.substring(1));
        const token = params.get('token');
        const userStr = params.get('user');

        if (!token) {
          // Try search params as fallback
          const searchParams = new URLSearchParams(window.location.search);
          const searchToken = searchParams.get('token');
          if (!searchToken) {
            throw new Error('Token non trouvé');
          }
          // Store token directly
          localStorage.setItem('token', searchToken);
          const userInfo = searchParams.get('user');
          if (userInfo) {
            const user = JSON.parse(decodeURIComponent(userInfo));
            localStorage.setItem('userId', user.userId);
            localStorage.setItem('role', user.role);
            localStorage.setItem('userName', `${user.prenom} ${user.nom}`);
          }
        } else {
          // Store token and user info from hash
          localStorage.setItem('token', token);
          if (userStr) {
            const user = JSON.parse(decodeURIComponent(userStr));
            localStorage.setItem('userId', user.userId);
            localStorage.setItem('role', user.role);
            localStorage.setItem('userName', `${user.prenom} ${user.nom}`);
          }
        }

        // Redirect to home
        setTimeout(() => {
          navigate('/');
        }, 1000);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Erreur lors de l\'authentification Google'
        );
      }
    };

    handleCallback();
  }, [navigate, login]);

  if (error) {
    return <ErrorComponent message={error} />;
  }

  return <Loading />;
};
