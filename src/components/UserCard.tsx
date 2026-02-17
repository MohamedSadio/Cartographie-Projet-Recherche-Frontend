import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Avatar,
  Box,
  Chip,
  Stack,
  Divider,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import EditIcon from '@mui/icons-material/Edit';
import SecurityIcon from '@mui/icons-material/Security';
import DeleteIcon from '@mui/icons-material/Delete';
import ToggleOnIcon from '@mui/icons-material/ToggleOn';
import ToggleOffIcon from '@mui/icons-material/ToggleOff';
import type { User } from '../types';
import { ROLE_LABELS } from '../utils/constants';

interface UserCardProps {
  user: User;
  onToggleStatus?: (id: string) => void;
  onChangeRole?: (id: string) => void;
  onDelete?: (id: string) => void;
  onEdit?: (id: string) => void;
}

export const UserCard: React.FC<UserCardProps> = ({
  user,
  onToggleStatus,
  onChangeRole,
  onDelete,
  onEdit,
}) => {
  return (
    <Card
      sx={{
        opacity: user.actif ? 1 : 0.7,
        transition: 'all 0.2s',
        '&:hover': {
          boxShadow: 3,
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardContent>
        {/* Header with Avatar */}
        <Stack direction="row" spacing={2} sx={{ mb: 2, alignItems: 'center' }}>
          <Avatar
            sx={{
              width: 56,
              height: 56,
              bgcolor: '#3498db',
              fontSize: '1.5rem',
            }}
          >
            {user.prenom.charAt(0)}
            {user.nom.charAt(0)}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" component="div">
              {user.prenom} {user.nom}
            </Typography>
            <Typography variant="caption" color="textSecondary">
              {user.email}
            </Typography>
          </Box>
          <Chip
            icon={user.actif ? <CheckCircleIcon /> : <CancelIcon />}
            label={user.actif ? 'Actif' : 'Inactif'}
            color={user.actif ? 'success' : 'error'}
            variant="filled"
            size="small"
          />
        </Stack>

        <Divider sx={{ my: 2 }} />

        {/* Details */}
        <Stack spacing={1}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="caption" color="textSecondary">
              Rôle
            </Typography>
            <Chip
              label={ROLE_LABELS[user.role]}
              size="small"
              variant="outlined"
              color="primary"
            />
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="caption" color="textSecondary">
              Inscrit le
            </Typography>
            <Typography variant="caption" fontWeight={600}>
              {new Date(user.dateCreation).toLocaleDateString('fr-FR')}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ justifyContent: 'space-between', gap: 1 }}>
        <Stack direction="row" gap={1} flexWrap="wrap">
          {onEdit && (
            <Button
              size="small"
              startIcon={<EditIcon />}
              onClick={() => onEdit(user.id)}
              variant="outlined"
            >
              Modifier
            </Button>
          )}

          {onChangeRole && (
            <Button
              size="small"
              color="primary"
              startIcon={<SecurityIcon />}
              onClick={() => {
                const newRole = window.prompt(
                  'Nouveau rôle (CANDIDAT, GESTIONNAIRE, ADMIN):'
                );
                if (newRole) {
                  onChangeRole(user.id);
                }
              }}
              variant="outlined"
            >
              Changer rôle
            </Button>
          )}

          {onToggleStatus && (
            <Button
              size="small"
              color={user.actif ? 'warning' : 'success'}
              startIcon={user.actif ? <ToggleOffIcon /> : <ToggleOnIcon />}
              onClick={() => {
                if (
                  window.confirm(
                    user.actif
                      ? 'Désactiver cet utilisateur?'
                      : 'Activer cet utilisateur?'
                  )
                ) {
                  onToggleStatus(user.id);
                }
              }}
              variant="outlined"
            >
              {user.actif ? 'Désactiver' : 'Activer'}
            </Button>
          )}

          {onDelete && (
            <Button
              size="small"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => {
                if (window.confirm('Êtes-vous sûr de vouloir supprimer?')) {
                  onDelete(user.id);
                }
              }}
              variant="outlined"
            >
              Supprimer
            </Button>
          )}
        </Stack>
      </CardActions>
    </Card>
  );
};
