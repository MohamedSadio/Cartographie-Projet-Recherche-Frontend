import React from 'react';
import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Stack,
  LinearProgress,
  Divider,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PeopleIcon from '@mui/icons-material/People';
import type { Projet } from '../types';
import {
  STATUT_LABELS,
  STATUT_COLORS,
  formatDate,
  formatCurrency,
} from '../utils/constants';

interface ProjetCardProps {
  projet: Projet;
  onDelete?: (id: string) => void;
  onEdit?: (id: string) => void;
}

export const ProjetCard: React.FC<ProjetCardProps> = ({
  projet,
  onDelete,
  onEdit,
}) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 3,
        },
      }}
    >
      <CardContent sx={{ pb: 1 }}>
        {/* Header */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          sx={{ mb: 2 }}
        >
          <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
            {projet.titreProjet}
          </Typography>
          <Chip
            label={STATUT_LABELS[projet.statutProjet]}
            size="small"
            sx={{
              backgroundColor: STATUT_COLORS[projet.statutProjet],
              color: '#fff',
              fontWeight: 600,
            }}
          />
        </Stack>

        {/* Domain */}
        <Typography variant="body2" color="primary" sx={{ mb: 2 }}>
          {projet.domaineNom}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="textSecondary"
          sx={{ mb: 2, display: '-webkit-box', WebkitLineClamp: 2 }}
        >
          {projet.description}
        </Typography>

        {/* Progress */}
        <Box sx={{ mb: 2 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 1 }}
          >
            <Typography variant="caption" color="textSecondary">
              Avancement
            </Typography>
            <Typography variant="caption" fontWeight={600}>
              {projet.niveauAvancement}%
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={projet.niveauAvancement}
            sx={{ height: 6, borderRadius: 3 }}
          />
        </Box>

        {/* Details Grid */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 2 }}>
          <Box sx={{ flex: 1, p: 1, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
            <Typography variant="caption" color="textSecondary">
              Budget
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {formatCurrency(projet.budgetEstime)}
            </Typography>
          </Box>
          <Box sx={{ flex: 1, p: 1, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
            <Stack
              direction="row"
              alignItems="center"
              gap={0.5}
              sx={{ mb: 0.5 }}
            >
              <PeopleIcon sx={{ fontSize: 14 }} />
              <Typography variant="caption" color="textSecondary">
                Participants
              </Typography>
            </Stack>
            <Typography variant="body2" fontWeight={600}>
              {projet.nombreParticipants}
            </Typography>
          </Box>
        </Stack>

        {/* Dates */}
        <Typography variant="caption" color="textSecondary" display="block">
          {formatDate(projet.dateDebut)} → {formatDate(projet.dateFin)}
        </Typography>

        <Divider sx={{ my: 2 }} />

        {/* Footer Info */}
        <Stack spacing={0.5}>
          <Typography variant="caption" color="textSecondary">
            Responsable: <strong>{projet.responsableNom}</strong>
          </Typography>
          <Typography variant="caption" color="textSecondary">
            Institution: <strong>{projet.institution}</strong>
          </Typography>
        </Stack>
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ pt: 0, gap: 1, justifyContent: 'flex-start' }}>
        <Button
          component={Link}
          to={`/projets/${projet.projectId}`}
          size="small"
          variant="contained"
          color="primary"
          startIcon={<VisibilityIcon />}
        >
          Voir
        </Button>

        {onEdit && (
          <Button
            size="small"
            color="primary"
            startIcon={<EditIcon />}
            onClick={() => onEdit(projet.projectId)}
          >
            Modifier
          </Button>
        )}

        {onDelete && (
          <Button
            size="small"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => {
              if (
                window.confirm('Êtes-vous sûr de vouloir supprimer ce projet?')
              ) {
                onDelete(projet.projectId);
              }
            }}
          >
            Supprimer
          </Button>
        )}
      </CardActions>
    </Card>
  );
};
