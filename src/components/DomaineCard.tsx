import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Stack,
} from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Domaine } from '../types';

interface DomaineCardProps {
  domaine: Domaine;
  onDelete?: (id: string) => void;
  onEdit?: (id: string) => void;
}

export const DomaineCard: React.FC<DomaineCardProps> = ({
  domaine,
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
        {/* Header with color and title */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              backgroundColor: domaine.couleur,
              flexShrink: 0,
            }}
          />
          <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
            {domaine.nomDomaine}
          </Typography>
        </Stack>

        {/* Description */}
        <Typography
          variant="body2"
          color="textSecondary"
          sx={{ mb: 2, minHeight: 40 }}
        >
          {domaine.description}
        </Typography>

        {/* Projects count */}
        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
          <Chip
            icon={<BarChartIcon />}
            label={`${domaine.nombreProjets} projet(s)`}
            size="small"
            variant="outlined"
          />
        </Stack>
      </CardContent>

      {/* Actions */}
      {(onEdit || onDelete) && (
        <CardActions sx={{ pt: 0, gap: 1, justifyContent: 'flex-end' }}>
          {onEdit && (
            <Button
              size="small"
              color="primary"
              startIcon={<EditIcon />}
              onClick={() => onEdit(domaine.id)}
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
                  window.confirm(
                    'Êtes-vous sûr de vouloir supprimer ce domaine?'
                  )
                ) {
                  onDelete(domaine.id);
                }
              }}
            >
              Supprimer
            </Button>
          )}
        </CardActions>
      )}
    </Card>
  );
};
