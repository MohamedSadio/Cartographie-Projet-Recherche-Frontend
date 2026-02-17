import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Button,
  Menu,
  MenuItem,
  Box,
  Typography,
  Avatar,
  Stack,
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { useAuth } from '../context/AuthContext';
import { ROLE_LABELS } from '../utils/constants';

export const Navigation: React.FC = () => {
  const { isAuthenticated, user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState<null | HTMLElement>(
    null
  );

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    handleMenuClose();
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <AppBar
      position="sticky"
      elevation={2}
      sx={{ backgroundColor: '#ffffff', color: '#2c3e50' }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Logo */}
        <Button
          component={Link}
          to="/"
          sx={{
            textDecoration: 'none',
            color: 'inherit',
            fontSize: '1.5rem',
            fontWeight: 600,
            '&:hover': { opacity: 0.7 },
          }}
        >
          🗺️ Cartographie Projets
        </Button>

        {/* Desktop Navigation */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
          <Button
            component={Link}
            to="/projets"
            color="inherit"
            sx={{ '&:hover': { backgroundColor: 'rgba(52, 152, 219, 0.1)' } }}
          >
            Projets
          </Button>

          <Button
            component={Link}
            to="/mes-participations"
            color="inherit"
            sx={{ '&:hover': { backgroundColor: 'rgba(52, 152, 219, 0.1)' } }}
          >
            Mes Participations
          </Button>

          {['GESTIONNAIRE', 'ADMIN'].includes(role || '') && (
            <Button
              component={Link}
              to="/statistiques"
              color="inherit"
              sx={{ '&:hover': { backgroundColor: 'rgba(52, 152, 219, 0.1)' } }}
            >
              Statistiques
            </Button>
          )}

          {role === 'ADMIN' && (
            <>
              <Button
                component={Link}
                to="/admin/utilisateurs"
                color="inherit"
                sx={{
                  '&:hover': { backgroundColor: 'rgba(52, 152, 219, 0.1)' },
                }}
              >
                Utilisateurs
              </Button>
              <Button
                component={Link}
                to="/admin/domaines"
                color="inherit"
                sx={{
                  '&:hover': { backgroundColor: 'rgba(52, 152, 219, 0.1)' },
                }}
              >
                Domaines
              </Button>
            </>
          )}
        </Box>

        {/* User Menu */}
        <Stack direction="row" alignItems="center" gap={1}>
          {/* Desktop User Info */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
            <Stack direction="column" spacing={0}>
              <Typography variant="body2" fontWeight={600}>
                {user.prenom} {user.nom}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {ROLE_LABELS[user.role]}
              </Typography>
            </Stack>
          </Box>

          {/* Avatar Button */}
          <Avatar
            sx={{
              cursor: 'pointer',
              backgroundColor: '#3498db',
              width: 40,
              height: 40,
            }}
            onClick={handleMenuOpen}
          >
            {user.prenom.charAt(0)}
            {user.nom.charAt(0)}
          </Avatar>

          {/* Mobile Menu Icon */}
          <Button
            sx={{ display: { xs: 'block', md: 'none' } }}
            onClick={handleMobileMenuOpen}
          >
            <MenuIcon />
          </Button>
        </Stack>

        {/* User Menu Dropdown */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <MenuItem disabled>
            <Stack>
              <Typography variant="body2" fontWeight={600}>
                {user.prenom} {user.nom}
              </Typography>
              <Typography variant="caption">{ROLE_LABELS[user.role]}</Typography>
            </Stack>
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <LogoutIcon sx={{ mr: 1 }} />
            Déconnexion
          </MenuItem>
        </Menu>

        {/* Mobile Menu */}
        <Menu
          anchorEl={mobileMenuAnchor}
          open={Boolean(mobileMenuAnchor)}
          onClose={handleMobileMenuClose}
          sx={{ display: { xs: 'block', md: 'none' } }}
        >
          <MenuItem
            component={Link}
            to="/projets"
            onClick={handleMobileMenuClose}
          >
            Projets
          </MenuItem>
          <MenuItem
            component={Link}
            to="/mes-participations"
            onClick={handleMobileMenuClose}
          >
            Mes Participations
          </MenuItem>
          {['GESTIONNAIRE', 'ADMIN'].includes(role || '') && (
            <MenuItem
              component={Link}
              to="/statistiques"
              onClick={handleMobileMenuClose}
            >
              Statistiques
            </MenuItem>
          )}
          {role === 'ADMIN' && (
            <>
              <MenuItem
                component={Link}
                to="/admin/utilisateurs"
                onClick={handleMobileMenuClose}
              >
                Utilisateurs
              </MenuItem>
              <MenuItem
                component={Link}
                to="/admin/domaines"
                onClick={handleMobileMenuClose}
              >
                Domaines
              </MenuItem>
            </>
          )}
        </Menu>
      </Toolbar>
    </AppBar>
  );
};
