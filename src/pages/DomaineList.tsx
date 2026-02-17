import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DomaineService } from '../services';
import { DomaineCard } from '../components/DomaineCard';
import { Error, Loading } from '../components';
import { CheckIcon } from '../components/icons';
import type { Domaine } from '../types';
import '../styles/DomaineList.css';

export const DomaineList: React.FC = () => {
  const [domaines, setDomaines] = useState<Domaine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadDomaines();
  }, []);

  const loadDomaines = async () => {
    setLoading(true);
    setError('');
    try {
      const domainesData = await DomaineService.getAllDomaines();
      setDomaines(domainesData);
    } catch (err) {
      setError(err instanceof Error ? (err as Error).message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await DomaineService.deleteDomaine(id);
      setDomaines(domaines.filter((d) => d.id !== id));
      setSuccessMessage('Domaine supprimé avec succès!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(
        err instanceof Error ? (err as Error).message : 'Erreur lors de la suppression'
      );
    }
  };

  const handleEdit = (id: string) => {
    navigate(`/admin/domaines/${id}/edit`);
  };

  if (loading) return <Loading />;

  return (
    <div className="domaines-container">
      <div className="domaines-header">
        <h1>Gestion des Domaines</h1>
        <button
          onClick={() => navigate('/admin/domaines/new')}
          className="btn btn-primary"
        >
          + Nouveau Domaine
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

      {domaines.length === 0 ? (
        <div className="no-domaines">
          <p>Aucun domaine trouvé</p>
          <button
            onClick={() => navigate('/admin/domaines/new')}
            className="btn btn-primary"
          >
            Créer le premier domaine
          </button>
        </div>
      ) : (
        <div className="domaines-grid">
          {domaines.map((domaine) => (
            <DomaineCard
              key={domaine.id}
              domaine={domaine}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};
