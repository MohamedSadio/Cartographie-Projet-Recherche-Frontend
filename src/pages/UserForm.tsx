import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { UserService } from '../services';
import { Error, Success } from '../components';
import type { RegisterRequest} from '../types';
import '../styles/UserForm.css';

export const UserForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState<RegisterRequest>({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    role: 'CANDIDAT',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pageLoading, setPageLoading] = useState(isEditMode);

  useEffect(() => {
    if (isEditMode) {
      loadUser();
    }
  }, [id]);

  const loadUser = async () => {
    if (!id) return;
    setPageLoading(true);
    try {
      const user = await UserService.getUserById(id);
      setFormData({
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        password: '', // Ne pas charger le mot de passe
        role: user.role,
      });
    } catch (err) {
      setError(err instanceof Error ? (err as Error).message : 'Erreur lors du chargement');
    } finally {
      setPageLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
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

    // Validation
    if (!formData.nom.trim() || !formData.prenom.trim()) {
      setError('Le nom et le prénom sont obligatoires');
      setLoading(false);
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Email invalide');
      setLoading(false);
      return;
    }

    if (!isEditMode && !formData.password) {
      setError('Le mot de passe est obligatoire');
      setLoading(false);
      return;
    }

    try {
      if (isEditMode && id) {
        // En modification, on optionnel le mot de passe
        const updateData = {
          nom: formData.nom,
          prenom: formData.prenom,
          email: formData.email,
          role: formData.role,
          ...(formData.password && { password: formData.password }),
        };
        await UserService.updateUser(id, updateData);
        setSuccess('Utilisateur modifié avec succès!');
      } else {
        await UserService.createUser(formData);
        setSuccess('Utilisateur créé avec succès!');
      }

      setTimeout(() => {
        navigate('/admin/utilisateurs');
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
    <div className="user-form-container">
      <div className="form-header">
        <h1>{isEditMode ? 'Modifier l\'utilisateur' : 'Créer un utilisateur'}</h1>
      </div>

      {error && <Error message={error} onDismiss={() => setError('')} />}
      {success && <Success message={success} />}

      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="prenom">Prénom *</label>
            <input
              type="text"
              id="prenom"
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              required
              disabled={loading}
              placeholder="Ex: Amadou"
            />
          </div>

          <div className="form-group">
            <label htmlFor="nom">Nom *</label>
            <input
              type="text"
              id="nom"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              required
              disabled={loading}
              placeholder="Ex: Diallo"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
            placeholder="Ex: amadou@esmt.sn"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">
            {isEditMode ? 'Nouveau mot de passe (optionnel)' : 'Mot de passe *'}
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required={!isEditMode}
            disabled={loading}
            placeholder={isEditMode ? 'Laisser vide pour ne pas changer' : '••••••••'}
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Rôle *</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="CANDIDAT">Candidat</option>
            <option value="GESTIONNAIRE">Gestionnaire</option>
            <option value="ADMIN">Administrateur</option>
          </select>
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
            onClick={() => navigate('/admin/utilisateurs')}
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
