# ✅ Checklist de Vérification - Gestion des Utilisateurs

## 📋 Avant de démarrer

- [ ] Node.js et npm installés
- [ ] Backend Spring Boot en cours d'exécution (port 8081)
- [ ] Base de données connectée au backend
- [ ] npm install exécuté (dépendances installées)

## 🚀 Démarrage

```bash
# Démarrer le serveur de développement Vite
npm run dev

# Le frontend devrait être accessible à:
# http://localhost:5173
```

## 🔐 Authentification

- [ ] Se connecter avec un compte **ADMIN**
  - Email: `(exemple: admin@esmt.sn)`
  - Password: `(votre password admin)`

## 👥 Navigation

- [ ] Vérifier que le lien "Utilisateurs" est visible dans la navbar
- [ ] Le lien n'apparaît que pour les ADMIN

## 📊 Page Liste des Utilisateurs (`/admin/utilisateurs`)

### Éléments affichés
- [ ] Liste de tous les utilisateurs
- [ ] Avatar avec initiales pour chaque utilisateur
- [ ] Nom et prénom affichés
- [ ] Email affiché
- [ ] Badge de statut (Actif/Inactif)
- [ ] Badge de rôle (CANDIDAT/GESTIONNAIRE/ADMIN)
- [ ] Date d'inscription
- [ ] Filtres: Rôle et Statut

### Boutons et actions
- [ ] Bouton "+ Nouvel Utilisateur" visible
- [ ] Bouton "Modifier" sur chaque utilisateur
- [ ] Bouton "Changer rôle" sur chaque utilisateur
- [ ] Bouton "Activer/Désactiver" sur chaque utilisateur
- [ ] Bouton "Supprimer" sur chaque utilisateur

### Filtrage
- [ ] Filtrer par rôle CANDIDAT
- [ ] Filtrer par rôle GESTIONNAIRE
- [ ] Filtrer par rôle ADMIN
- [ ] Filtrer par statut Actif
- [ ] Filtrer par statut Inactif
- [ ] Les deux filtres peuvent être combinés

## ➕ Créer un Nouvel Utilisateur

1. Cliquer sur "+ Nouvel Utilisateur"

### Formulaire
- [ ] Champ "Prénom" visible et fonctionnel
- [ ] Champ "Nom" visible et fonctionnel
- [ ] Champ "Email" visible et fonctionnel
- [ ] Champ "Mot de passe" visible et obligatoire
- [ ] Dropdown "Rôle" avec 3 options
- [ ] Bouton "Créer" pour soumettre
- [ ] Bouton "Annuler" pour revenir à la liste

### Validation
- [ ] Erreur si prénom vide
- [ ] Erreur si nom vide
- [ ] Erreur si email invalide
- [ ] Erreur si password vide

### Création réussie
- [ ] Message de succès affiché
- [ ] Redirection à la liste après 1.5 secondes
- [ ] Nouvel utilisateur visible dans la liste

## ✏️ Modifier un Utilisateur

1. Cliquer "Modifier" sur un utilisateur

### Formulaire
- [ ] Prénom pré-rempli
- [ ] Nom pré-rempli
- [ ] Email pré-rempli
- [ ] Champ password vide (optionnel)
- [ ] Rôle sélectionné correctement

### Modification
- [ ] Changer prénom → Sauvegarder → Vérifier en liste
- [ ] Changer nom → Sauvegarder → Vérifier en liste
- [ ] Changer email → Sauvegarder → Vérifier en liste
- [ ] Changer rôle → Sauvegarder → Vérifier en liste
- [ ] Changer password → Sauvegarder → Reconnexion avec nouveau password

## 🔄 Changer le Rôle (Quick Action)

1. Cliquer "Changer rôle" sur un utilisateur
2. Une popup demande le nouveau rôle

### Popup
- [ ] Affichage du rôle actuel
- [ ] Possibilité d'entrer un rôle (CANDIDAT, GESTIONNAIRE, ADMIN)
- [ ] Bouton OK pour confirmer
- [ ] Bouton Annuler pour annuler

### Changement réussi
- [ ] Message de succès
- [ ] Badge de rôle mis à jour en liste

## 🔆 Activer/Désactiver un Utilisateur

1. Cliquer "Activer" ou "Désactiver" sur un utilisateur
2. Popup de confirmation

### Confirmation
- [ ] Message de confirmation approprié
- [ ] Boutons OK/Annuler

### Changement réussi
- [ ] Badge de statut change (Actif ↔ Inactif)
- [ ] Message de succès affiché
- [ ] Couleurs changent (vert → rouge)

## 🗑️ Supprimer un Utilisateur

1. Cliquer "Supprimer" sur un utilisateur
2. Popup de confirmation

### Confirmation
- [ ] Message "Confirmer la suppression?"
- [ ] Boutons OK/Annuler

### Suppression réussie
- [ ] Message de succès
- [ ] Utilisateur disparaît de la liste
- [ ] Utilisateur n'existe plus en base de données

## 🔒 Vérifications de Sécurité

### Permissions ADMIN
- [ ] ADMIN peut créer utilisateurs
- [ ] ADMIN peut modifier utilisateurs
- [ ] ADMIN peut supprimer utilisateurs
- [ ] ADMIN peut changer les rôles

### Autres rôles
- [ ] CANDIDAT NE peut PAS accéder à `/admin/utilisateurs`
- [ ] GESTIONNAIRE NE peut PAS accéder à `/admin/utilisateurs`
- [ ] Non-authentifié redirige vers `/login`

## ⚠️ Gestion des Erreurs

### Erreurs réseau
- [ ] Backend arrêté → Message d'erreur affiché
- [ ] Mauvais URL → Message d'erreur approprié

### Erreurs validation
- [ ] Email invalide → Message d'erreur
- [ ] Champs vides → Erreur de validation
- [ ] Password vide (création) → Erreur

### Erreurs API
- [ ] 401 Unauthorized → Redirection login
- [ ] 403 Forbidden → Message "Accès refusé"
- [ ] 500 Server Error → Message d'erreur

## 📱 Responsive Design

### Desktop (1920px+)
- [ ] Layout normal visible
- [ ] 2 colonnes pour prénom/nom en formulaire
- [ ] Tous les boutons visibles

### Tablette (768px-1024px)
- [ ] Layout adapté
- [ ] Formulaire reste lisible
- [ ] Tous les boutons accessibles

### Mobile (< 768px)
- [ ] Layout en colonne unique
- [ ] Formulaire en colonne unique
- [ ] Filtres stackés
- [ ] Boutons adaptés
- [ ] Scrollable horizontalement si nécessaire

## 🎨 Design et UX

- [ ] Couleurs cohérentes avec le reste de l'app
- [ ] Textes lisibles
- [ ] Espacements appropriés
- [ ] Hover effects sur les boutons
- [ ] Loading states affichés correctement
- [ ] Messages clairs et lisibles

## 📝 Performance

- [ ] La liste charge rapidement
- [ ] Les actions réspondent promptement
- [ ] Pas de lag ou freeze
- [ ] Console sans erreurs (F12)

## 🔧 Console du Navigateur (F12)

- [ ] Pas d'erreurs JavaScript
- [ ] Pas d'avertissements TypeScript
- [ ] Pas d'erreurs réseau (vert)
- [ ] Requêtes API en 200/201/204

## 🎯 Tests Complets

Scénario complet:
```
1. Login ADMIN
2. Naviguer vers Utilisateurs
3. Créer un nouvel utilisateur
4. Modifier le nouvel utilisateur
5. Changer son rôle
6. Désactiver l'utilisateur
7. Le réactiver
8. Changer à nouveau son rôle
9. Supprimer l'utilisateur
10. Vérifier qu'il n'est plus dans la liste
```

## ✅ Final Check

- [ ] Tous les tests passent
- [ ] Pas d'erreurs visibles
- [ ] Interface fluide et responsive
- [ ] Toutes les actions fonctionnent
- [ ] Sécurité vérifiée
- [ ] Messages utilisateur clairs

---

## 🎉 Prêt en Production?

Si Tous les points sont ✅, alors l'application est prête à être utilisée!

**Statut:** ✅ Prêt
**Date de vérification:** [Votre date]
**Vérifié par:** [Votre nom]
