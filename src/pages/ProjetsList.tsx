import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Container,
  Box,
  Stack,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { ProjetService, DomaineService } from '../services';
// CORRECTION ICI : On renomme "Error" en "ErrorBanner" pour éviter le conflit
import { ProjetCard, Loading, Error as ErrorBanner } from '../components';
import type { Projet, Domaine } from '../types';
import { useAuth } from '../context/AuthContext';

export const ProjetsList: React.FC = () => {
  const [projets, setProjets] = useState<Projet[]>([]);
  const [domaines, setDomaines] = useState<Domaine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterDomaine, setFilterDomaine] = useState('');
  const [filterStatut, setFilterStatut] = useState('');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { role } = useAuth();

  const showAllProjets = searchParams.get('all') === 'true';

  useEffect(() => {
    loadData();
  }, [showAllProjets]);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      // Load projects
      const projetsData = showAllProjets
        ? await ProjetService.getAllProjets()
        : await ProjetService.getMesProjets();
      setProjets(projetsData);

      // Load domains for filter
      const domainesData = await DomaineService.getAllDomaines();
      setDomaines(domainesData);
    } catch (err) {
      // Maintenant "Error" fait bien référence à la classe JS standard
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const filteredProjets = projets.filter((projet) => {
    if (filterDomaine && projet.domaineId !== filterDomaine) return false;
    if (filterStatut && projet.statutProjet !== filterStatut) return false;
    return true;
  });

  const handleDelete = async (id: string) => {
    try {
      await ProjetService.deleteProjet(id);
      setProjets(projets.filter((p) => p.projectId !== id));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur est survenue';
      setError(errorMessage);
    }
  };

  const handleEdit = (id: string) => {
    navigate(`/projets/${id}/edit`);
  };

  if (loading) return <Loading />;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header with Title and Button */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#333' }}>
          {showAllProjets ? 'Tous les Projets' : 'Mes Projets'}
        </Typography>
        {(role === 'CANDIDAT' || role === 'GESTIONNAIRE' || role === 'ADMIN') && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={() => navigate('/projets/new')}
            sx={{ fontWeight: 600 }}
          >
            Nouveau Projet
          </Button>
        )}
      </Stack>

      {/* Error Alert */}
      {error && (
        <Box sx={{ mb: 2 }}>
          <ErrorBanner message={error} onDismiss={() => setError('')} />
        </Box>
      )}

      {/* Filters */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Domaine</InputLabel>
          <Select
            value={filterDomaine}
            onChange={(e) => setFilterDomaine(e.target.value)}
            label="Domaine"
          >
            <MenuItem value="">Tous les domaines</MenuItem>
            {domaines.map((domaine) => (
              <MenuItem key={domaine.id} value={domaine.id}>
                {domaine.nomDomaine}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Statut</InputLabel>
          <Select
            value={filterStatut}
            onChange={(e) => setFilterStatut(e.target.value)}
            label="Statut"
          >
            <MenuItem value="">Tous les statuts</MenuItem>
            <MenuItem value="EN_COURS">En cours</MenuItem>
            <MenuItem value="TERMINE">Terminé</MenuItem>
            <MenuItem value="SUSPENDU">Suspendu</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      {/* Projects Grid */}
      {filteredProjets.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Typography variant="h6" color="textSecondary">
            Aucun projet trouvé
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredProjets.map((projet) => (
            <Grid item xs={12} sm={6} md={4} key={projet.projectId}>
              <ProjetCard
                projet={projet}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};