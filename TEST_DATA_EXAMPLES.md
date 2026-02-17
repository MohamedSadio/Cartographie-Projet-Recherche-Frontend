# 🧪 Test Data & Examples

## Test User Accounts

### Available Test Credentials

```
Email: amadou@esmt.sn
Password: password123
Role: CANDIDAT
```

```
Email: gestionnaire@esmt.sn
Password: password123
Role: GESTIONNAIRE
```

```
Email: admin@esmt.sn
Password: password123
Role: ADMIN
```

Or register a new account directly through the registration form.

---

## Example Project Data

### Project 1: AI Healthcare
```
Title: AI in Healthcare Diagnosis
Domain: Intelligence Artificielle
Description: Research on machine learning algorithms for medical image analysis and diagnosis improvement
Start Date: 2026-02-01
End Date: 2027-01-31
Budget: 5,000,000 XOF
Institution: ESMT
Status: EN_COURS
Progress: 35%
Participants: 4
```

### Project 2: Climate Science
```
Title: Climate Resilience Strategy
Domain: Environnement
Description: Development of climate adaptation strategies for coastal regions
Start Date: 2026-03-15
End Date: 2027-09-30
Budget: 7,500,000 XOF
Institution: Université Cheikh Anta Diop
Status: EN_COURS
Progress: 20%
Participants: 3
```

### Project 3: Education Technology
```
Title: Mobile Learning Platform for Rural Areas
Domain: Technologie Éducative
Description: Creating accessible digital learning solutions for underserved communities
Start Date: 2025-06-01
End Date: 2026-12-31
Budget: 3,200,000 XOF
Institution: ESMT
Status: TERMINE
Progress: 100%
Participants: 5
```

---

## Example API Responses

### Login Response
```json
{
  "success": true,
  "message": "Authentification réussie",
  "data": {
    "token": "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJhbWFkb3VAZXNtdC5zbiIsInVzZXJJZCI6IjEyM2U0NTY3LWU4OWItMTJkMy1hNDU2LTQyNjYxNDE3NDAwMCIsInJvbGUiOiJDQU5ESURBVCIsImlhdCI6MTcwNzQ5MTYwMCwiZXhwIjoxNzA3NTc4MDAwfQ.signature",
    "tokenType": "Bearer",
    "userId": "123e4567-e89b-12d3-a456-426614174000",
    "email": "amadou@esmt.sn",
    "nom": "Diallo",
    "prenom": "Amadou",
    "role": "CANDIDAT"
  },
  "timestamp": "2026-02-09T18:00:00"
}
```

### Projects List Response
```json
{
  "success": true,
  "data": [
    {
      "projectId": "456e7890-a123-45b6-c789-012e34567890",
      "titreProjet": "AI in Healthcare Diagnosis",
      "domaineNom": "Intelligence Artificielle",
      "domaineId": "550e8400-e29b-41d4-a716-446655440001",
      "description": "Research on machine learning algorithms for medical image analysis",
      "dateDebut": "2026-02-01",
      "dateFin": "2027-01-31",
      "statutProjet": "EN_COURS",
      "budgetEstime": 5000000.0,
      "institution": "ESMT",
      "responsableNom": "Amadou Diallo",
      "niveauAvancement": 35,
      "nombreParticipants": 4
    }
  ],
  "timestamp": "2026-02-09T18:30:00"
}
```

### Domains List Response
```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "nomDomaine": "Intelligence Artificielle",
      "description": "Recherche en IA et Machine Learning",
      "couleur": "#3498db",
      "nombreProjets": 12
    },
    {
      "id": "660e8400-e29b-41d4-a716-446655440002",
      "nomDomaine": "Santé",
      "description": "Recherche médicale",
      "couleur": "#e74c3c",
      "nombreProjets": 8
    },
    {
      "id": "770e8400-e29b-41d4-a716-446655440003",
      "nomDomaine": "Environnement",
      "description": "Recherche environnementale",
      "couleur": "#2ecc71",
      "nombreProjets": 6
    }
  ],
  "timestamp": "2026-02-09T18:30:00"
}
```

---

## Example Test Scenarios

### Scenario 1: Create a Project (CANDIDAT)

1. **Login**
   - Email: `candidat@esmt.sn`
   - Password: `password123`

2. **Navigate to Projects**
   - Click "Mes Projets" in navigation

3. **Create New Project**
   - Click "+ Nouveau Projet"
   - Fill in form:
     ```
     Title: Machine Learning for Agriculture
     Domain: Intelligence Artificielle
     Description: Using ML to optimize crop yields
     Start Date: 2026-04-01
     End Date: 2027-03-31
     Budget: 4,000,000 XOF
     Institution: ESMT
     ```
   - Click "Enregistrer"

4. **Verify**
   - Project appears in list
   - Success message shown
   - Redirected to project details

---

### Scenario 2: View Project Details with Participants

1. **Navigate to Projects List**
   - Go to `/projets`

2. **Select a Project**
   - Click on a project card
   - View full details

3. **Check Participants**
   - Scroll to "Participants" section
   - See list of people involved

4. **Expected Data**
   ```
   Participant Name: Fatou Sow
   Email: fatou@esmt.sn
   Role: Développeur
   Participation Date: 2026-01-15
   ```

---

### Scenario 3: Filter Projects by Domain

1. **Open Projects List**
   - Navigate to `/projets`

2. **Apply Domain Filter**
   - Select "Intelligence Artificielle" from dropdown
   - List filters to show only AI projects

3. **Apply Status Filter**
   - Select "En cours" from status dropdown
   - List shows only active AI projects

4. **Clear Filters**
   - Select "Tous les domaines"
   - Select "Tous les statuts"
   - Full list displayed again

---

### Scenario 4: Edit Project (GESTIONNAIRE)

1. **Login as GESTIONNAIRE**
   - Email: `gestionnaire@esmt.sn`
   - Password: `password123`

2. **Go to Projects List**
   - Navigate to `/projets`

3. **Edit a Project**
   - Click "Modifier" button
   - Change a field (e.g., progress)
   - Click "Enregistrer"

4. **Verify**
   - Changes reflected in list
   - Details updated

---

### Scenario 5: View Statistics (GESTIONNAIRE/ADMIN)

1. **Login as GESTIONNAIRE/ADMIN**

2. **Navigate to Statistics**
   - Click "Statistiques" in navigation
   - (Page ready for implementation)

3. **Expected Views**
   - Total projects count
   - Projects per domain chart
   - Projects per status chart
   - Average progress rate
   - Budget overview

---

### Scenario 6: Role-Based Access Control

#### As CANDIDAT
- ✅ See own projects
- ✅ Create new projects
- ✅ Edit own projects
- ❌ See all projects (no `/projets?all=true`)
- ❌ Access statistics
- ❌ Access admin sections

#### As GESTIONNAIRE
- ✅ See all projects
- ✅ Create new projects
- ✅ Edit any project
- ✅ Access statistics
- ✅ See project details
- ❌ Access admin sections

#### As ADMIN
- ✅ All GESTIONNAIRE permissions
- ✅ Access user management
- ✅ Access domain management
- ✅ Full system control

---

## Sample Form Data

### Create Project Form
```
Titre Projet*: Advanced Data Analytics for Business Intelligence
Domaine*: Intelligence Artificielle (or other from list)
Description*: 
  This research project aims to develop advanced analytics solutions
  that leverage machine learning and data science techniques to
  provide actionable insights for business decision making.

Date Début*: 2026-03-01
Date Fin*: 2027-02-28
Budget Estimé*: 6500000
Institution*: Université Cheikh Anta Diop
```

### Create Domain Form (ADMIN)
```
Nom Domaine*: Big Data
Description*: Research on large-scale data processing and analysis
Couleur*: #9b59b6 (purple)
```

### Register Form
```
Nom*: Sow
Prenom*: Mariama
Email*: mariama.sow@esmt.sn
Password*: SecurePassword123
Rôle*: CANDIDAT
```

---

## Testing Checklist

### Authentication Tests
- [ ] Register new account
- [ ] Login with valid credentials
- [ ] Reject invalid credentials
- [ ] Auto-logout on token expiry
- [ ] Token stored in localStorage
- [ ] Remember user session

### Project Management Tests
- [ ] Create project as CANDIDAT
- [ ] View own projects
- [ ] Edit own project
- [ ] Delete own project
- [ ] View all projects as GESTIONNAIRE
- [ ] Edit any project as GESTIONNAIRE
- [ ] Filter by domain
- [ ] Filter by status
- [ ] Combine multiple filters

### UI/UX Tests
- [ ] Navigation works on mobile
- [ ] Forms validate properly
- [ ] Error messages display
- [ ] Loading states show
- [ ] Success notifications appear
- [ ] Responsive design works
- [ ] Links navigate correctly

### Role-Based Tests
- [ ] CANDIDAT limitations enforced
- [ ] GESTIONNAIRE features available
- [ ] ADMIN features available
- [ ] Unauthorized access prevented
- [ ] 403 errors handled

### API Tests
- [ ] Backend connection works
- [ ] Token sent in headers
- [ ] 401 errors redirect to login
- [ ] Error responses displayed
- [ ] Data properly formatted
- [ ] Pagination works (if applicable)

---

## Performance Testing

### Expected Performance
- Page load: < 2 seconds
- API response: < 500ms
- Navigation: Instant (SPA)
- Form submission: < 1 second

### Test Commands
```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for errors
npm run lint
```

---

## Error Messages to Test

### Authentication Errors
```
"Email ou mot de passe incorrect"
"Cet email est déjà enregistré"
"Session expirée"
```

### Validation Errors
```
"Tous les champs sont obligatoires"
"Format d'email invalide"
"La date de fin doit être après la date de début"
```

### API Errors
```
"Erreur de connexion au serveur"
"Projet non trouvé"
"Vous n'avez pas les permissions"
```

---

## Browser DevTools Commands

### Check Stored Data
```javascript
// In browser console
localStorage.getItem('token')
localStorage.getItem('role')
localStorage.getItem('userId')
JSON.parse(localStorage.getItem('token'))
```

### Test API Manually
```javascript
// Get all projects
fetch('http://localhost:8081/api/projets', {
  headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  }
}).then(r => r.json()).then(d => console.log(d))

// Get all domains
fetch('http://localhost:8081/api/domaines')
  .then(r => r.json()).then(d => console.log(d))
```

---

## Date Formats for Testing

All dates should be in ISO 8601 format (YYYY-MM-DD):

```
Valid: 2026-02-15
Valid: 2027-12-31
Invalid: 2026/02/15
Invalid: 15-02-2026
Invalid: 02-15-2026
```

---

## Currency Examples

Budget amounts in XOF (West African CFA franc):

```
Small Project: 1,000,000 XOF
Medium Project: 5,000,000 XOF
Large Project: 10,000,000 XOF
Very Large: 50,000,000 XOF
```

---

**Last Updated**: February 2026  
**Test Data Version**: 1.0  
**Ready for Testing**: ✅
