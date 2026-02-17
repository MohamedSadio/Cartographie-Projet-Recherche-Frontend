# 👥 Gestion des Utilisateurs - Guide Administrateur

## Vue d'ensemble

La gestion des utilisateurs est une fonctionnalité réservée aux **ADMIN**. Elle permet de créer, modifier, supprimer, activer/désactiver et changer les rôles des utilisateurs du système.

## Fonctionnalités implémentées

### 1. **Liste des Utilisateurs** (`/admin/utilisateurs`)
- ✅ Affiche tous les utilisateurs sous forme de cartes
- ✅ Avatar avec initiales de l'utilisateur
- ✅ Affiche le statut (Actif/Inactif)
- ✅ Affiche le rôle avec badge coloré
- ✅ Affiche la date d'inscription
- ✅ Filtrage par rôle (CANDIDAT, GESTIONNAIRE, ADMIN)
- ✅ Filtrage par statut (Actif/Inactif)
- ✅ Boutons d'action: Modifier, Changer rôle, Activer/Désactiver, Supprimer

### 2. **Créer un Utilisateur** (`/admin/utilisateurs/new`)
- ✅ Formulaire complet avec validation
- ✅ Saisie du prénom et du nom
- ✅ Saisie de l'email (validation)
- ✅ Saisie du mot de passe (obligatoire à la création)
- ✅ Sélection du rôle (CANDIDAT, GESTIONNAIRE, ADMIN)
- ✅ Messages de succès/erreur
- ✅ Redirection automatique après création

### 3. **Modifier un Utilisateur** (`/admin/utilisateurs/:id/edit`)
- ✅ Préchargement des données existantes
- ✅ Modification du prénom, nom, email
- ✅ Modification du mot de passe (optionnel)
- ✅ Modification du rôle
- ✅ Validation du formulaire
- ✅ Messages de feedback
- ✅ Retour à la liste après modification

### 4. **Actions rapides**
- ✅ **Activer/Désactiver**: Bouton pour toggler le statut des utilisateurs
- ✅ **Changer de rôle**: Popup pour changer le rôle rapidement
- ✅ **Supprimer**: Avec confirmation

## Fichiers créés/modifiés

### Services
```
src/services/
  ├── user.service.ts          ✅ Toutes les opérations API utilisateurs
  └── index.ts                 ✅ Export UserService
```

### Composants
```
src/components/
  ├── UserCard.tsx             ✅ Affiche une carte utilisateur
  └── index.ts                 ✅ Export de UserCard
```

### Pages
```
src/pages/
  ├── UserList.tsx             ✅ Liste des utilisateurs (Admin)
  ├── UserForm.tsx             ✅ Formulaire créer/modifier
  └── index.ts                 ✅ Exporte UserList et UserForm
```

### Styles
```
src/styles/
  ├── UserCard.css             ✅ Styles de la carte utilisateur
  ├── UserForm.css             ✅ Styles du formulaire
  ├── UserList.css             ✅ Styles de la liste
```

### Routes (mise à jour)
```
src/App.tsx
  - GET    /admin/utilisateurs              → UserList
  - POST   /admin/utilisateurs/new          → UserForm (créer)
  - PUT    /admin/utilisateurs/:id/edit     → UserForm (modifier)
```

## Architecture et flux

```
Navigation (lien visible pour ADMIN uniquement)
    ↓
UserList (page principale)
    ├── UserService.getAllUsers()
    ├── Filtrage par rôle/statut
    ├── UserCard × N (affiche chaque utilisateur)
    └── Actions:
        ├── Créer → navigate('/admin/utilisateurs/new')
        ├── Modifier → navigate('/admin/utilisateurs/:id/edit')
        ├── Changer rôle → UserService.changeRole()
        ├── Activer/Désactiver → UserService.toggleUserStatus()
        └── Supprimer → UserService.deleteUser()

UserForm (créer/modifier)
    ├── load utilisateur si edit mode
    ├── formulaire avec validation
    └── sauvegarde:
        ├── Create: UserService.createUser()
        └── Update: UserService.updateUser()
```

## Services utilisés

**UserService** (src/services/user.service.ts)
```typescript
- getAllUsers()               // GET /api/users
- getUserById(id)             // GET /api/users/{id}
- getUserByEmail(email)       // GET /api/users/email/{email}
- getUsersByRole(role)        // GET /api/users/role/{role}
- createUser(userData)        // POST /api/users
- updateUser(id, data)        // PUT /api/users/{id}
- changeRole(id, newRole)     // PUT /api/users/{id}/role?newRole=
- toggleUserStatus(id)        // PUT /api/users/{id}/toggle-status
- deleteUser(id)              // DELETE /api/users/{id}
```

## Contrôle d'accès

```typescript
<ProtectedRoute requiredRoles={['ADMIN']}>
  <UserList />
</ProtectedRoute>
```

Seuls les utilisateurs avec le rôle **ADMIN** peuvent:
- Accéder à `/admin/utilisateurs`
- Voir le lien "Utilisateurs" dans la navigation
- Créer/modifier/supprimer des utilisateurs
- Changer les rôles
- Activer/désactiver les utilisateurs

## Styles et UX

### Avatar personnalisé
- Initiales de l'utilisateur
- Dégradé bleu

### Filtres
- Filtrage par rôle (CANDIDAT, GESTIONNAIRE, ADMIN)
- Filtrage par statut (Actif, Inactif)
- Combinables

### Cartes utilisateur
- Affichage compact et lisible
- Boutons d'action clairs
- Statut visuel (couleurs)
- Responsive design

### Formulaire
- Grille 2 colonnes (prénom/nom)
- Champs de password optionnels en edit mode
- Sélecteur de rôle dropdown
- Validation complète

## Tests manuels

### 1. Créer un utilisateur:
```
- Aller à /admin/utilisateurs
- Cliquer "+ Nouvel Utilisateur"
- Remplir le formulaire (tous les champs obligatoires)
- Vérifier la création dans la liste
```

### 2. Modifier un utilisateur:
```
- Cliquer "Modifier" sur une carte
- Changer les données
- Vérifier les modifications
```

### 3. Changer le rôle:
```
- Cliquer "Changer rôle"
- Saisir le nouveau rôle
- Vérifier le changement dans la liste
```

### 4. Activer/Désactiver:
```
- Cliquer "Activer" ou "Désactiver"
- Confirmer
- Vérifier le badge de statut
```

### 5. Supprimer un utilisateur:
```
- Cliquer "Supprimer"
- Confirmer
- Vérifier la suppression
```

### 6. Filtrer les utilisateurs:
```
- Utiliser le dropdown "Tous les rôles"
- Utiliser le dropdown "Tous les statuts"
- Vérifier que la liste se filtre correctement
```

## Points importants

✅ Intégré au système d'authentification
✅ Requête authentifiée avec JWT
✅ Permission basée sur les rôles (ADMIN uniquement)
✅ Gestion d'erreurs complète
✅ Interface utilisateur responsive
✅ Messages de feedback clairs
✅ Validation des données
✅ Confirmations avant actions destructives
✅ Filtrage et recherche
✅ Statut utilisateur (actif/inactif)
✅ Gestion des rôles utilisateurs

## Prochaines étapes (optionnel)

- [ ] Recherche par nom/email
- [ ] Export des utilisateurs (CSV/JSON)
- [ ] Pagination des utilisateurs
- [ ] Bulk actions (changer plusieurs rôles)
- [ ] Historique des actions
- [ ] Réinitialisation de mot de passe
- [ ] 2FA (authentification double facteur)
