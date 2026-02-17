# 📋 Gestion des Domaines - Guide Administrateur

## Vue d'ensemble

La gestion des domaines est une fonctionnalité réservée aux **ADMIN**. Elle permet de créer, modifier, visualiser et supprimer les domaines de recherche qui catégorisent les projets.

## Fonctionnalités implémentées

### 1. **Liste des Domaines** (`/admin/domaines`)
- ✅ Affiche tous les domaines en format grille
- ✅ Affiche la couleur associée à chaque domaine
- ✅ Affiche le nombre de projets par domaine
- ✅ Boutons d'édition et suppression
- ✅ Redirection automatique pour créer un nouveau domaine si aucun n'existe

### 2. **Créer un Domaine** (`/admin/domaines/new`)
- ✅ Formulaire complet avec validation
- ✅ Saisie du nom du domaine
- ✅ Description textuelle
- ✅ Sélecteur de couleur (color picker + champ texte hexadécimal)
- ✅ Messages de succès/erreur
- ✅ Redirection automatique après création

### 3. **Modifier un Domaine** (`/admin/domaines/:id/edit`)
- ✅ Préchargement des données existantes
- ✅ Modification de tous les champs
- ✅ Validation du formulaire
- ✅ Messages de feedback
- ✅ Retour à la liste après modification

### 4. **Supprimer un Domaine**
- ✅ Confirmation avant suppression
- ✅ Suppression automatique de la liste
- ✅ Message de succès

## Fichiers créés/modifiés

### Composants
```
src/components/
  ├── DomaineCard.tsx          ✅ Affiche une carte d'un domaine
  └── index.ts                 ✅ Export de DomaineCard
```

### Pages
```
src/pages/
  ├── DomaineList.tsx           ✅ Liste des domaines (Admin)
  ├── DomaineForm.tsx           ✅ Formulaire créer/modifier domaine
  └── index.ts                  ✅ Exporte les deux pages
```

### Styles
```
src/styles/
  ├── DomaineCard.css           ✅ Styles de la carte
  ├── DomaineForm.css           ✅ Styles du formulaire
  ├── DomaineList.css           ✅ Styles de la liste
```

### Routes (mise à jour)
```
src/App.tsx
  - GET    /admin/domaines              → DomaineList
  - POST   /admin/domaines/new          → DomaineForm (créer)
  - PUT    /admin/domaines/:id/edit     → DomaineForm (modifier)
```

## Architecture et flux

```
Navigation (lien visible pour ADMIN uniquement)
    ↓
DomaineList (page principale)
    ├── ProjetService.getAllDomaines()
    ├── DomaineCard (affiche chaque domaine)
    └── Actions:
        ├── Créer → navigate('/admin/domaines/new')
        ├── Modifier → navigate('/admin/domaines/:id/edit')
        └── Supprimer → DomaineService.deleteDomaine()

DomaineForm (créer/modifier)
    ├── load domaine si edit mode
    ├── formulaire avec validation
    └── sauvegarde:
        ├── Create: DomaineService.createDomaine()
        └── Update: DomaineService.updateDomaine()
```

## Services utilisés

**DomaineService** (src/services/domaine.service.ts)
```typescript
- getAllDomaines()        // GET /api/domaines
- getDomaineById(id)      // GET /api/domaines/{id}
- createDomaine(data)     // POST /api/domaines
- updateDomaine(id, data) // PUT /api/domaines/{id}
- deleteDomaine(id)       // DELETE /api/domaines/{id}
```

## Contrôle d'accès

```typescript
<ProtectedRoute requiredRoles={['ADMIN']}>
  <DomaineList />
</ProtectedRoute>
```

Seuls les utilisateurs avec le rôle **ADMIN** peuvent:
- Accéder à `/admin/domaines`
- Voir le lien "Domaines" dans la navigation
- Créer/modifier/supprimer des domaines

## Styles et UX

### Couleur picker
- Sélecteur visuel de couleur
- Affichage en temps réel de la couleur choisie
- Champ texte pour saisir manuellement le code héxa

### Responsive design
- Grid 3 colonnes sur desktop
- Grid 1 colonne sur mobile
- Formulaire adapté aux petits écrans

### Feedbacks utilisateur
- Messages de succès temporaires
- Confirmations avant suppression
- Loading states
- Gestion des erreurs

## Tests manuels

1. **Créer un domaine:**
   - Aller à `/admin/domaines`
   - Cliquer "+ Nouveau Domaine"
   - Remplir le formulaire
   - Vérifier la création dans la liste

2. **Modifier un domaine:**
   - Cliquer "Modifier" sur une carte
   - Changer les données
   - Vérifier les modifications

3. **Supprimer un domaine:**
   - Cliquer "Supprimer"
   - Confirmer dans la popup
   - Vérifier la suppression

4. **Vérifier les permissions:**
   - Se connecter en tant que CANDIDAT
   - Vérifier que le lien "Domaines" n'est pas visible
   - Vérifier que `/admin/domaines` redirige vers `/`

## Points importants

✅ Intégré au système d'authentification
✅ Requête authentifiée avec JWT
✅ Permission basée sur les rôles
✅ Gestion d'erreurs complète
✅ Interface utilisateur responsive
✅ Messages de feedback clairs
✅ Validation des données

## Prochaines étapes (optionnel)

- [ ] Recherche/filtrage dans la liste
- [ ] Tri par nombre de projets
- [ ] Édition en ligne (inline edit)
- [ ] Export des domaines (CSV/JSON)
- [ ] Bulk actions (supprimer plusieurs)
