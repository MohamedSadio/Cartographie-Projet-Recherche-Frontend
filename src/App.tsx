import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navigation, ProtectedRoute } from './components';
import theme from './theme/theme';
import {
  Login,
  Register,
  Home,
  ProjetsList,
  ProjetDetails,
  ProjetForm,
  DomaineList,
  DomaineForm,
  UserList,
  UserForm,
  UserParticipations,
  Statistics,
  OAuth2Callback,
} from './pages';
import './styles/icons.css';

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      {isAuthenticated && <Navigation />}
      <Routes>
        {/* Public routes */}
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/register"
          element={isAuthenticated ? <Navigate to="/" /> : <Register />}
        />

        {/* OAuth2 Callback route */}
        <Route
          path="/auth/oauth2/callback"
          element={<OAuth2Callback />}
        />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projets"
          element={
            <ProtectedRoute>
              <ProjetsList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projets/new"
          element={
            <ProtectedRoute>
              <ProjetForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projets/:id"
          element={
            <ProtectedRoute>
              <ProjetDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projets/:id/edit"
          element={
            <ProtectedRoute>
              <ProjetForm />
            </ProtectedRoute>
          }
        />

        {/* User Participations route */}
        <Route
          path="/mes-participations"
          element={
            <ProtectedRoute>
              <UserParticipations />
            </ProtectedRoute>
          }
        />

        {/* Statistics route */}
        <Route
          path="/statistiques"
          element={
            <ProtectedRoute requiredRoles={['GESTIONNAIRE', 'ADMIN']}>
              <Statistics />
            </ProtectedRoute>
          }
        />

        {/* Admin routes - Domaines */}
        <Route
          path="/admin/domaines"
          element={
            <ProtectedRoute requiredRoles={['ADMIN']}>
              <DomaineList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/domaines/new"
          element={
            <ProtectedRoute requiredRoles={['ADMIN']}>
              <DomaineForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/domaines/:id/edit"
          element={
            <ProtectedRoute requiredRoles={['ADMIN']}>
              <DomaineForm />
            </ProtectedRoute>
          }
        />

        {/* Admin routes - Utilisateurs */}
        <Route
          path="/admin/utilisateurs"
          element={
            <ProtectedRoute requiredRoles={['ADMIN']}>
              <UserList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/utilisateurs/new"
          element={
            <ProtectedRoute requiredRoles={['ADMIN']}>
              <UserForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/utilisateurs/:id/edit"
          element={
            <ProtectedRoute requiredRoles={['ADMIN']}>
              <UserForm />
            </ProtectedRoute>
          }
        />

        {/* Catch-all for undefined routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
