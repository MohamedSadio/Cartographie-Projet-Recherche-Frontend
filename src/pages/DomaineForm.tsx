import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DomaineService } from '../services';
import { Error, Success } from '../components';
import type { DomaineCreateRequest } from '../types';
import '../styles/DomaineForm.css';

export const DomaineForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState<DomaineCreateRequest>({
    nomDomaine: '',
    description: '',
    couleur: '#3498db',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pageLoading, setPageLoading] = useState(isEditMode);

  useEffect(() => {
    if (isEditMode) {
      loadDomaine();
    }
  }, [id]);

  const loadDomaine = async () => {
    if (!id) return;
    setPageLoading(true);
    try {
      const domaine = await DomaineService.getDomaineById(id);
      setFormData({
        nomDomaine: domaine.nomDomaine,
        description: domaine.description,
        couleur: domaine.couleur,
      });
    } catch (err) {
      setError(err instanceof Error ? (err as Error).message : 'Erreur lors du chargement');
    } finally {
      setPageLoading(false);
    }
  };;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (isEditMode && id) {
        await DomaineService.updateDomaine(id, formData);
        setSuccess('Domaine modifié avec succès!');
      } else {
        await DomaineService.createDomaine(formData);
        setSuccess('Domaine créé avec succès!');
      }

      setTimeout(() => {
        navigate('/admin/domaines');
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? (err as Error).message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <div className="domaine-form-container">
      <div className="form-header">
        <h1>{isEditMode ? 'Modifier le domaine' : 'Créer un domaine'}</h1>
      </div>

      {error && <Error message={error} onDismiss={() => setError('')} />}
      {success && <Success message={success} />}

      <form onSubmit={handleSubmit} className="domaine-form">
        <div className="form-group">
          <label htmlFor="nomDomaine">Nom du domaine *</label>
          <input
            type="text"
            id="nomDomaine"
            name="nomDomaine"
            value={formData.nomDomaine}
            onChange={handleChange}
            required
            disabled={loading}
            placeholder="Ex: Intelligence Artificielle"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            disabled={loading}
            rows={5}
            placeholder="Décrivez ce domaine de recherche..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="couleur">Couleur *</label>
          <div className="color-picker-group">
            <input
              type="color"
              id="couleur"
              name="couleur"
              value={formData.couleur}
              onChange={handleChange}
              disabled={loading}
            />
            <div
              className="color-preview"
              style={{ backgroundColor: formData.couleur }}
            />
            <input
              type="text"
              value={formData.couleur}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  couleur: e.target.value,
                }))
              }
              disabled={loading}
              placeholder="#3498db"
              className="color-text"
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
          >
            {loading
              ? isEditMode
                ? 'Modification en cours...'
                : 'Création en cours...'
              : isEditMode
              ? 'Modifier'
              : 'Créer'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/domaines')}
            disabled={loading}
            className="btn btn-secondary"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
};
