import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Stack,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import { ProjetService, DomaineService } from '../services';
// CORRECTION : On utilise un alias pour éviter le conflit de nommage
import { Loading, Error as ErrorBanner, Success } from '../components';
import type { Domaine } from '../types';

export const ProjetForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = id && id !== 'new';

  const [formData, setFormData] = useState({
    titreProjet: '',
    domaineId: '',
    description: '',
    dateDebut: '',
    dateFin: '',
    budgetEstime: '',
    institution: '',
  });

  const [domaines, setDomaines] = useState<Domaine[]>([]);
  const [loading, setLoading] = useState(isEditMode);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadDomaines();
    if (isEditMode) {
      loadProjet();
    }
  }, [id]);

  const loadDomaines = async () => {
    try {
      const data = await DomaineService.getAllDomaines();
      setDomaines(data);
    } catch (err) {
      // Maintenant Error désigne bien l'objet global
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    }
  };

  const loadProjet = async () => {
    if (!id || id === 'new') return;
    try {
      const projet = await ProjetService.getProjetById(id);
      setFormData({
        titreProjet: projet.titreProjet,
        domaineId: projet.domaineId || '',
        description: projet.description,
        dateDebut: projet.dateDebut,
        dateFin: projet.dateFin,
        budgetEstime: projet.budgetEstime.toString(),
        institution: projet.institution,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur au chargement');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const data = {
        ...formData,
        budgetEstime: parseFloat(formData.budgetEstime),
      };

      if (isEditMode && id) {
        await ProjetService.updateProjet(id, data);
        setSuccess('Projet modifié avec succès!');
        setTimeout(() => {
          navigate(`/projets/${id}`);
        }, 1500);
      } else {
        const newProjet = await ProjetService.createProjet(data);
        setSuccess('Projet créé avec succès!');
        setTimeout(() => {
          navigate(`/projets/${newProjet.projectId}`);
        }, 1500);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      {/* Header */}
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 700, color: '#333' }}>
        {isEditMode ? 'Modifier le Projet' : 'Créer un Nouveau Projet'}
      </Typography>

      {/* Error Alert */}
      {error && (
        <Box sx={{ mb: 2 }}>
          <ErrorBanner message={error} onDismiss={() => setError('')} />
        </Box>
      )}

      {/* Success Alert */}
      {success && (
        <Box sx={{ mb: 2 }}>
          <Success message={success} />
        </Box>
      )}

      {/* Form */}
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={3}>
          {/* Title */}
          <TextField
            label="Titre du Projet"
            name="titreProjet"
            value={formData.titreProjet}
            onChange={handleChange}
            required
            disabled={submitting}
            fullWidth
            variant="outlined"
          />

          {/* Domain Select */}
          <FormControl fullWidth required>
            <InputLabel>Domaine</InputLabel>
            <Select
              name="domaineId"
              value={formData.domaineId}
              onChange={handleChange}
              label="Domaine"
              disabled={submitting}
            >
              <MenuItem value="">Sélectionner un domaine</MenuItem>
              {domaines.map((domaine) => (
                <MenuItem key={domaine.id} value={domaine.id}>
                  {domaine.nomDomaine}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Description */}
          <TextField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            disabled={submitting}
            fullWidth
            variant="outlined"
            multiline
            rows={4}
          />

          {/* Dates Row */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Date de Début"
              name="dateDebut"
              type="date"
              value={formData.dateDebut}
              onChange={handleChange}
              required
              disabled={submitting}
              fullWidth
              variant="outlined"
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="Date de Fin"
              name="dateFin"
              type="date"
              value={formData.dateFin}
              onChange={handleChange}
              required
              disabled={submitting}
              fullWidth
              variant="outlined"
              InputLabelProps={{ shrink: true }}
            />
          </Stack>

          {/* Budget and Institution Row */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Budget Estimé (XOF)"
              name="budgetEstime"
              type="number"
              value={formData.budgetEstime}
              onChange={handleChange}
              required
              disabled={submitting}
              fullWidth
              variant="outlined"
              inputProps={{ step: '1000' }}
            />
            <TextField
              label="Institution"
              name="institution"
              value={formData.institution}
              onChange={handleChange}
              required
              disabled={submitting}
              fullWidth
              variant="outlined"
            />
          </Stack>

          {/* Action Buttons */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={20} /> : <SaveIcon />}
              fullWidth
              sx={{ fontWeight: 600 }}
            >
              {submitting ? 'Enregistrement...' : 'Enregistrer'}
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => navigate(-1)}
              disabled={submitting}
              startIcon={<CancelIcon />}
              fullWidth
              sx={{ fontWeight: 600 }}
            >
              Annuler
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Container>
  );
};