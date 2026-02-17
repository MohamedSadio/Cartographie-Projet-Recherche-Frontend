import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Paper,
  Stack,
} from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import MapIcon from '@mui/icons-material/Map';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CategoryIcon from '@mui/icons-material/Category';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useAuth } from '../context/AuthContext';

export const Home: React.FC = () => {
  const { user, role } = useAuth();

  const dashboardCards = [
    {
      title: 'Mes Projets',
      description: 'Voir et gérer vos projets',
      icon: BarChartIcon,
      to: '/projets',
      color: '#3498db',
    },
    ...(role === 'GESTIONNAIRE' || role === 'ADMIN'
      ? [
          {
            title: 'Statistiques',
            description: 'Visualiser les statistiques globales',
            icon: InsertChartIcon,
            to: '/statistiques',
            color: '#27ae60',
          },
          {
            title: 'Tous les Projets',
            description: 'Explorer tous les projets disponibles',
            icon: MapIcon,
            to: '/projets?all=true',
            color: '#e74c3c',
          },
        ]
      : []),
    ...(role === 'ADMIN'
      ? [
          {
            title: 'Utilisateurs',
            description: 'Gérer les utilisateurs du système',
            icon: PeopleAltIcon,
            to: '/admin/utilisateurs',
            color: '#f39c12',
          },
          {
            title: 'Domaines',
            description: 'Gérer les domaines de recherche',
            icon: CategoryIcon,
            to: '/admin/domaines',
            color: '#9b59b6',
          },
        ]
      : []),
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Hero Section */}
      <Paper
        sx={{
          background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
          color: 'white',
          p: 6,
          mb: 6,
          borderRadius: 2,
          textAlign: 'center',
          boxShadow: 2,
        }}
      >
        <Typography variant="h2" component="h1" sx={{ mb: 2, fontWeight: 700, color: 'white' }}>
          Bienvenue dans la Cartographie des Projets
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.95, color: 'white' }}>
          Gérez et explorez les projets de recherche avec facilité
        </Typography>
      </Paper>

      {/* Dashboard Grid */}
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {dashboardCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <Grid item xs={12} sm={6} md={4} key={card.to}>
              <Card
                component={Link}
                to={card.to}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 4,
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={2}
                    sx={{ mb: 2 }}
                  >
                    <Box
                      sx={{
                        p: 1.5,
                        backgroundColor: card.color,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                      }}
                    >
                      <IconComponent sx={{ fontSize: 32 }} />
                    </Box>
                    <Typography
                      variant="h6"
                      component="h2"
                      sx={{ fontWeight: 600, flex: 1 }}
                    >
                      {card.title}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="textSecondary">
                    {card.description}
                  </Typography>
                </CardContent>
                <CardActions sx={{ pt: 0 }}>
                  <Button
                    endIcon={<ArrowForwardIcon />}
                    sx={{ color: card.color }}
                  >
                    Accéder
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Welcome Section */}
      <Paper
        sx={{
          p: 4,
          backgroundColor: '#f8f9fa',
          borderRadius: 2,
        }}
      >
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
          Bienvenue, {user?.prenom}! 👋
        </Typography>
        <Typography variant="body1" color="textSecondary" sx={{ lineHeight: 1.8 }}>
          Cette plateforme vous permet de cartographier et de gérer les projets
          de recherche de manière efficace et collaborative. Explorez les
          différentes sections pour accéder aux fonctionnalités qui vous
          intéressent.
        </Typography>
      </Paper>
    </Container>
  );
};
