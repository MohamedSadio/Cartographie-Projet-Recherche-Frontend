import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Stack,
  Typography,
  Button,
  Paper,
  Grid,
  Chip,
  LinearProgress,
  Card,
  CardContent,
  IconButton,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useAuth } from '../context/AuthContext';
import { ProjetService, ParticipationService } from '../services';
import type { Projet, Participation } from '../types';
// CORRECTION : Utilisation d'un alias pour éviter le conflit avec la classe native Error
import { Loading, Error as ErrorBanner, AddParticipantModal } from '../components';
import {
  formatDate,
  formatCurrency,
  STATUT_LABELS,
  STATUT_COLORS,
} from '../utils/constants';

export const ProjetDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { role } = useAuth();
  const [projet, setProjet] = useState<Projet | null>(null);
  const [participants, setParticipants] = useState<Participation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddParticipantModal, setShowAddParticipantModal] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    if (!id) return;
    setLoading(true);
    setError('');

    try {
      const projetData = await ProjetService.getProjetById(id);
      setProjet(projetData);

      const participantsData =
        await ParticipationService.getParticipationsByProjet(id);
      setParticipants(participantsData);
    } catch (err) {
      // Maintenant "Error" désigne la classe JS, donc .message est reconnu
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const handleParticipantAdded = async () => {
    // Recharger les participants après l'ajout
    if (!id) return;
    try {
      const participantsData =
        await ParticipationService.getParticipationsByProjet(id);
      setParticipants(participantsData);
      setShowAddParticipantModal(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Erreur lors du rechargement'
      );
    }
  };

  const handleRemoveParticipant = async (participationId: string) => {
    try {
      await ParticipationService.removeParticipation(participationId);
      setParticipants(participants.filter((p) => p.id !== participationId));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Erreur lors de la suppression'
      );
    }
  };

  if (loading) return <Loading />;
  
  // CORRECTION : Utilisation du nom aliasé ErrorBanner
  if (!projet) return <ErrorBanner message="Projet non trouvé" />;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Error Alert */}
      {error && (
        <Box sx={{ mb: 3 }}>
          <ErrorBanner message={error} onDismiss={() => setError('')} />
        </Box>
      )}

      {/* Header with Back Button, Title and Status Badge */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Stack direction="row" alignItems="center" spacing={2} flex={1}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
          >
            Retour
          </Button>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#333' }}>
            {projet.titreProjet}
          </Typography>
        </Stack>
        <Chip
          label={STATUT_LABELS[projet.statutProjet]}
          sx={{
            backgroundColor: STATUT_COLORS[projet.statutProjet],
            color: 'white',
            fontWeight: 600,
            fontSize: '0.95rem',
            padding: '20px 8px',
          }}
        />
      </Stack>

      {/* Three Column Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Informations Générales */}
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Informations Générales
            </Typography>

            <Stack spacing={2}>
              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                  Domaine
                </Typography>
                <Typography variant="body2">{projet.domaineNom}</Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                  Description
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5 }}>
                  {projet.description}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                  Institution
                </Typography>
                <Typography variant="body2">{projet.institution}</Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                  Responsable
                </Typography>
                <Typography variant="body2">{projet.responsableNom}</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        {/* Timeline */}
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Timeline
            </Typography>

            <Stack spacing={2}>
              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                  Date de début
                </Typography>
                <Typography variant="body2">{formatDate(projet.dateDebut)}</Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                  Date de fin
                </Typography>
                <Typography variant="body2">{formatDate(projet.dateFin)}</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        {/* Ressources */}
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Ressources
            </Typography>

            <Stack spacing={2}>
              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                  Budget Estimé
                </Typography>
                <Typography variant="body2">{formatCurrency(projet.budgetEstime)}</Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                  Avancement
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={projet.niveauAvancement}
                  sx={{ mt: 1, mb: 1 }}
                />
                <Typography variant="body2">{projet.niveauAvancement}%</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Participants Section */}
      <Paper sx={{ p: 3 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={2}
          sx={{ mb: 3 }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Participants ({projet.nombreParticipants})
          </Typography>
          {['GESTIONNAIRE', 'ADMIN'].includes(role || '') && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => setShowAddParticipantModal(true)}
              size="small"
            >
              Ajouter participant
            </Button>
          )}
        </Stack>

        {participants.length === 0 ? (
          <Typography color="textSecondary">Aucun participant</Typography>
        ) : (
          <Stack spacing={2}>
            {participants.map((p) => (
              <Card key={p.id} variant="outlined">
                <CardContent>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                  >
                    <Stack spacing={0.5} flex={1}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {p.participantNom}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {p.participantEmail}
                      </Typography>
                      <Chip
                        label={p.roleParticipant}
                        size="small"
                        variant="outlined"
                        sx={{ mt: 0.5, width: 'fit-content' }}
                      />
                    </Stack>
                    <Stack
                      direction={{ xs: 'row', sm: 'column' }}
                      alignItems={{ xs: 'center', sm: 'flex-end' }}
                      spacing={1}
                      sx={{ mt: { xs: 1, sm: 0 } }}
                    >
                      <Typography variant="caption" color="textSecondary">
                        {formatDate(p.dateParticipation)}
                      </Typography>
                      {['GESTIONNAIRE', 'ADMIN'].includes(role || '') && (
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleRemoveParticipant(p.id)}
                          title="Retirer le participant"
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      )}
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}
      </Paper>

      {showAddParticipantModal && id && (
        <AddParticipantModal
          projetId={id}
          existingParticipants={participants}
          onParticipantAdded={handleParticipantAdded}
          onClose={() => setShowAddParticipantModal(false)}
        />
      )}
    </Container>
  );
};