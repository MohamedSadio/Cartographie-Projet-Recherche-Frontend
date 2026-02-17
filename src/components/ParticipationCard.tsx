import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Stack,
  Chip,
  Box,
} from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import type { Participation } from '../types';
import { formatDate } from '../utils/constants';

interface ParticipationCardProps {
  participation: Participation;
  onProjectClick?: (projectId: string) => void;
}

export const ParticipationCard: React.FC<ParticipationCardProps> = ({
  participation,
  onProjectClick,
}) => {
  return (
    <Card
      sx={{
        transition: 'all 0.2s',
        '&:hover': {
          boxShadow: 3,
          transform: 'translateY(-4px)',
        },
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          sx={{ mb: 2 }}
        >
          <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
            {participation.projetTitre}
          </Typography>
          <Chip
            label={participation.actif ? 'Actif' : 'Terminé'}
            size="small"
            color={participation.actif ? 'success' : 'default'}
            variant="filled"
          />
        </Stack>

        <Box sx={{ mb: 2, p: 1.5, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
          <Stack spacing={1}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="caption" color="textSecondary">
                Rôle
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {participation.roleParticipant}
              </Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="caption" color="textSecondary">
                Date
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {formatDate(participation.dateParticipation)}
              </Typography>
            </Stack>
          </Stack>
        </Box>
      </CardContent>

      <CardActions>
        <Button
          fullWidth
          variant="contained"
          color="primary"
          endIcon={<OpenInNewIcon />}
          onClick={() => onProjectClick?.(participation.projetId)}
        >
          Voir le projet
        </Button>
      </CardActions>
    </Card>
  );
};
