import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
  Box,
  Stack,
  Divider,
  CircularProgress,
  Alert,
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { AuthService, OAuth2Service } from '../services';
import type { RegisterRequest, Role } from '../types';

export const Register: React.FC = () => {
  const [formData, setFormData] = useState<RegisterRequest>({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    role: 'CANDIDAT',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>
  ) => {
    const { name, value } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRoleChange = (value: Role) => {
    setFormData((prev) => ({
      ...prev,
      role: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await AuthService.register(formData);
      setSuccess('Inscription réussie! Redirection vers la connexion...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? (err as Error).message : 'Une erreur est survenue';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      setError('');
      await OAuth2Service.initiateGoogleLogin();
    } catch (err) {
      setError(
        err instanceof Error ? (err as Error).message : "Erreur lors de l'inscription Google"
      );
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        padding: 2,
      }}
    >
      <Container maxWidth="sm">
        <Card
          elevation={4}
          sx={{
            padding: 4,
            animation: 'slideIn 0.3s ease',
            '@keyframes slideIn': {
              from: {
                opacity: 0,
                transform: 'translateY(20px)',
              },
              to: {
                opacity: 1,
                transform: 'translateY(0)',
              },
            },
          }}
        >
          <CardContent sx={{ p: 0 }}>
            {/* Header */}
            <Stack alignItems="center" spacing={2} sx={{ mb: 4 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#3498db' }}>
                🗺️ Cartographie Projets
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#e74c3c' }}>
                Inscription
              </Typography>
            </Stack>

            {/* Error Alert */}
            {error && (
              <Alert severity="error" onClose={() => setError('')} sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {/* Success Alert */}
            {success && (
              <Alert severity="success" onClose={() => setSuccess('')} sx={{ mb: 2 }}>
                {success}
              </Alert>
            )}

            {/* Register Form */}
            <form onSubmit={handleSubmit}>
              <Stack spacing={2}>
                {/* Name and Surname Row */}
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <TextField
                    label="Nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    fullWidth
                    variant="outlined"
                  />
                  <TextField
                    label="Prénom"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    fullWidth
                    variant="outlined"
                  />
                </Stack>

                {/* Email */}
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  fullWidth
                  variant="outlined"
                />

                {/* Password */}
                <TextField
                  label="Mot de passe"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  fullWidth
                  variant="outlined"
                />

                {/* Role Selection */}
                <FormControl fullWidth>
                  <InputLabel>Rôle</InputLabel>
                  <Select
                    name="role"
                    value={formData.role}
                    onChange={(e) => handleRoleChange(e.target.value)}
                    label="Rôle"
                    disabled={loading}
                  >
                    <MenuItem value="CANDIDAT">Candidat</MenuItem>
                    <MenuItem value="GESTIONNAIRE">Gestionnaire</MenuItem>
                    <MenuItem value="ADMIN">Administrateur</MenuItem>
                  </Select>
                </FormControl>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={loading}
                  fullWidth
                  variant="contained"
                  color="primary"
                  size="large"
                  endIcon={loading ? <CircularProgress size={20} /> : <PersonAddIcon />}
                  sx={{ mt: 2, fontWeight: 600 }}
                >
                  {loading ? 'Inscription en cours...' : "S'inscrire"}
                </Button>
              </Stack>
            </form>

            {/* Divider */}
            <Divider sx={{ my: 3 }}>
              <Typography variant="body2" color="textSecondary">
                OU
              </Typography>
            </Divider>

            {/* Google SignUp Button */}
            <Button
              onClick={handleGoogleSignUp}
              disabled={loading}
              fullWidth
              variant="outlined"
              size="large"
              startIcon={
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
              }
              sx={{
                color: '#2c3e50',
                borderColor: '#ecf0f1',
                '&:hover': {
                  borderColor: '#3498db',
                  backgroundColor: '#f8f9fa',
                },
              }}
            >
              S'inscrire avec Google
            </Button>

            {/* Sign In Link */}
            <Stack alignItems="center" sx={{ mt: 4 }}>
              <Typography variant="body2" color="textSecondary">
                Déjà inscrit?{' '}
                <Link
                  to="/login"
                  style={{
                    color: '#3498db',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  Se connecter
                </Link>
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};
