import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ParticipationService } from '../services';
import { ParticipationCard, Loading, Error as ErrorBanner } from '../components';
import type { Participation } from '../types';
import '../styles/UserParticipations.css';

export const UserParticipations: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [participations, setParticipations] = useState<Participation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterActive, setFilterActive] = useState<boolean | null>(null);

  useEffect(() => {
    loadParticipations();
  }, [user]);

  const loadParticipations = async () => {
    if (!user) return;
    setLoading(true);
    setError('');

    try {
      // Récupérer TOUTES les participations (passées et actuelles)
      const data = await ParticipationService.getParticipationsByUser(user.id);
      setParticipations(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Erreur lors du chargement'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleProjectClick = (projectId: string) => {
    navigate(`/projets/${projectId}`);
  };

  // Filtrer les participations selon le statut
  const filteredParticipations =
    filterActive === null
      ? participations
      : participations.filter((p) => p.actif === filterActive);

  const activeCount = participations.filter((p) => p.actif).length;
  const inactiveCount = participations.filter((p) => !p.actif).length;

  if (loading) return <Loading />;

  return (
    <div className="user-participations-container">
      <div className="user-participations-header">
        <h1>Mes Participations</h1>
        <p className="subtitle">
          Consultez tous vos projets passés et actuels
        </p>
      </div>

      {error && <ErrorBanner message={error} onDismiss={() => setError('')} />}

      <div className="participations-stats">
        <div className="stat-card">
          <span className="stat-number">{activeCount}</span>
          <span className="stat-label">Projets Actifs</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{inactiveCount}</span>
          <span className="stat-label">Projets Terminés</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{participations.length}</span>
          <span className="stat-label">Total</span>
        </div>
      </div>

      <div className="participations-filters">
        <button
          className={`filter-btn ${filterActive === null ? 'active' : ''}`}
          onClick={() => setFilterActive(null)}
        >
          Tous ({participations.length})
        </button>
        <button
          className={`filter-btn ${filterActive === true ? 'active' : ''}`}
          onClick={() => setFilterActive(true)}
        >
          Actifs ({activeCount})
        </button>
        <button
          className={`filter-btn ${filterActive === false ? 'active' : ''}`}
          onClick={() => setFilterActive(false)}
        >
          Terminés ({inactiveCount})
        </button>
      </div>

      <div className="participations-content">
        {filteredParticipations.length === 0 ? (
          <div className="no-participations">
            <p>
              {filterActive === null
                ? 'Vous ne participez à aucun projet pour le moment.'
                : filterActive
                  ? 'Aucune participation active.'
                  : 'Aucune participation terminée.'}
            </p>
          </div>
        ) : (
          <div className="participations-grid">
            {filteredParticipations.map((participation) => (
              <ParticipationCard
                key={participation.id}
                participation={participation}
                onProjectClick={handleProjectClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
