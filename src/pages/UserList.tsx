import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserService } from '../services';
import { UserCard } from '../components/UserCard';
import { Error, Loading } from '../components';
import { CheckIcon } from '../components/icons';
import type { User } from '../types';
import '../styles/UserList.css';

export const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const usersData = await UserService.getAllUsers();
      setUsers(usersData);
    } catch (err) {
      setError(err instanceof Error ? (err as Error).message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await UserService.deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
      setSuccessMessage('Utilisateur supprimé avec succès!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(
        err instanceof Error ? (err as Error).message : 'Erreur lors de la suppression'
      );
    }
  };

  const handleToggleStatus = async (id: string) => {
    try {
      const updatedUser = await UserService.toggleUserStatus(id);
      setUsers(users.map((u) => (u.id === id ? updatedUser : u)));
      setSuccessMessage(
        `Utilisateur ${updatedUser.actif ? 'activé' : 'désactivé'} avec succès!`
      );
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? (err as Error).message : 'Erreur lors de la modification');
    }
  };

  const handleChangeRole = async (id: string) => {
    const user = users.find((u) => u.id === id);
    if (!user) return;

    const newRole = window.prompt(
      'Nouveau rôle (CANDIDAT, GESTIONNAIRE, ADMIN):',
      user.role
    );

    if (!newRole || newRole === user.role) return;

    try {
      const updatedUser = await UserService.changeRole(id, newRole);
      setUsers(users.map((u) => (u.id === id ? updatedUser : u)));
      setSuccessMessage(`Rôle changé en ${newRole} avec succès!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? (err as Error).message : 'Erreur lors de la modification');
    }
  };

  const handleEdit = (id: string) => {
    navigate(`/admin/utilisateurs/${id}/edit`);
  };

  const filteredUsers = users.filter((user) => {
    if (filterRole && user.role !== filterRole) return false;
    if (filterStatus === 'actif' && !user.actif) return false;
    if (filterStatus === 'inactif' && user.actif) return false;
    return true;
  });

  if (loading) return <Loading />;

  return (
    <div className="users-container">
      <div className="users-header">
        <h1>Gestion des Utilisateurs</h1>
        <button
          onClick={() => navigate('/admin/utilisateurs/new')}
          className="btn btn-primary"
        >
          + Nouvel Utilisateur
        </button>
      </div>

      {error && (
        <Error message={error} onDismiss={() => setError('')} />
      )}

      {successMessage && (
        <div className="success-alert">
          <span className="success-icon">
            <CheckIcon size={20} color="currentColor" />
          </span>
          <span className="success-message">{successMessage}</span>
        </div>
      )}

      <div className="users-filters">
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="filter-select"
        >
          <option value="">Tous les rôles</option>
          <option value="CANDIDAT">Candidat</option>
          <option value="GESTIONNAIRE">Gestionnaire</option>
          <option value="ADMIN">Administrateur</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="">Tous les statuts</option>
          <option value="actif">Actif</option>
          <option value="inactif">Inactif</option>
        </select>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="no-users">
          <p>Aucun utilisateur trouvé</p>
          <button
            onClick={() => navigate('/admin/utilisateurs/new')}
            className="btn btn-primary"
          >
            Ajouter le premier utilisateur
          </button>
        </div>
      ) : (
        <div className="users-list">
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onDelete={handleDelete}
              onEdit={handleEdit}
              onToggleStatus={handleToggleStatus}
              onChangeRole={handleChangeRole}
            />
          ))}
        </div>
      )}
    </div>
  );
};
