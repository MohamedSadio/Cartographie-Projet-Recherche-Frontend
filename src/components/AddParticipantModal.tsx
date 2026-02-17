import React, { useEffect, useState } from 'react';
import { ParticipationService, UserService } from '../services';
import { Error as ErrorBanner, Success } from '../components';
import type { User, Participation, ParticipationRequest } from '../types';
import '../styles/AddParticipantModal.css';

interface AddParticipantModalProps {
  projetId: string;
  existingParticipants: Participation[];
  onParticipantAdded: (participation: Participation) => void;
  onClose: () => void;
}

export const AddParticipantModal: React.FC<AddParticipantModalProps> = ({
  projetId,
  existingParticipants,
  onParticipantAdded,
  onClose,
}) => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [roleParticipant, setRoleParticipant] = useState('Participant');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadUsers();
  }, [projetId]);

  const loadUsers = async () => {
    setLoading(true);
    setError('');

    try {
      const allUsers = await UserService.getAllUsers();
      // Filtrer les utilisateurs qui sont déjà participants du projet
      const existingIds = existingParticipants.map((p) => p.participantId);
      const availableUsers = allUsers.filter(
        (user) => !existingIds.includes(user.id)
      );
      setUsers(availableUsers);

      // Sélectionner le premier utilisateur disponible par défaut
      if (availableUsers.length > 0) {
        setSelectedUserId(availableUsers[0].id);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Erreur lors du chargement'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedUserId) {
      setError('Veuillez sélectionner un participant');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const data: ParticipationRequest = {
        projetId,
        participantId: selectedUserId,
        roleParticipant,
      };

      const newParticipation = await ParticipationService.addParticipant(data);
      setSuccess('Participant ajouté avec succès !');
      onParticipantAdded(newParticipation);

      // Recharger la liste des utilisateurs disponibles
      setTimeout(() => {
        loadUsers();
        setSelectedUserId('');
        setRoleParticipant('Participant');
        setSuccess('');
      }, 1500);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Erreur lors de l\'ajout'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSelectedUserId('');
    setRoleParticipant('Participant');
    setError('');
    setSuccess('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Ajouter un participant</h2>
          <button
            className="modal-close"
            onClick={handleClose}
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        {error && <ErrorBanner message={error} onDismiss={() => setError('')} />}
        {success && (
          <Success message={success} onDismiss={() => setSuccess('')} />
        )}

        {loading ? (
          <div className="modal-loading">
            <p>Chargement des utilisateurs...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="modal-empty">
            <p>Tous les utilisateurs sont déjà participants de ce projet.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="add-participant-form">
            <div className="form-group">
              <label htmlFor="participant-select">Participant</label>
              <select
                id="participant-select"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                required
                disabled={submitting}
              >
                <option value="">-- Sélectionner un participant --</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.prenom} {user.nom} ({user.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="role-input">Rôle (optionnel)</label>
              <input
                id="role-input"
                type="text"
                value={roleParticipant}
                onChange={(e) => setRoleParticipant(e.target.value)}
                placeholder="ex: Développeur, Testeur, Designer..."
                disabled={submitting}
              />
              <p className="form-hint">
                Rôle par défaut: "Participant" si laissé vide
              </p>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleClose}
                disabled={submitting}
              >
                Annuler
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting || !selectedUserId}
              >
                {submitting ? 'Ajout en cours...' : 'Ajouter'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
