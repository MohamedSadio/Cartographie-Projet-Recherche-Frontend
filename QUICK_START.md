# 🚀 Quick Start Guide - Frontend Setup

## Step 1: Verify Backend is Running

Make sure your backend API is running on `http://localhost:8081`

```bash
# Check if backend is running
curl http://localhost:8081/api/domaines
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Step 4: Login

Use test credentials (you can also register a new account):

```
Email: amadou@esmt.sn
Password: password123
```

Or create your own account by clicking "S'inscrire" on the login page.

## 🎯 Main Features to Try

### 1. **Dashboard** (Home Page)
- Navigate to `/` after login
- See quick links to projects, statistics, and admin sections

### 2. **Projects Management**
- Go to `/projets` to see your projects
- Click "+ Nouveau Projet" to create a new project
- Click on a project to view details
- Edit or delete projects (if you have permissions)

### 3. **Filtering**
- Filter projects by domain
- Filter projects by status (En cours, Terminé, Suspendu)

### 4. **Statistics** (GESTIONNAIRE/ADMIN only)
- Navigate to `/statistiques` to see project statistics
- View charts and metrics

### 5. **Admin Functions** (ADMIN only)
- Manage users: `/admin/utilisateurs`
- Manage domains: `/admin/domaines`

## 📝 Example: Creating a Project

1. Click "Mes Projets" in the navigation
2. Click "+ Nouveau Projet"
3. Fill in the form:
   - **Titre**: "AI in Healthcare"
   - **Domaine**: Select from dropdown
   - **Description**: "Research on AI applications in medical diagnosis"
   - **Date Début**: 2026-02-15
   - **Date Fin**: 2027-02-14
   - **Budget**: 5000000
   - **Institution**: Your institution name
4. Click "Enregistrer"

## 🔑 API Endpoints Used

The frontend connects to these main endpoints:

| Feature | Endpoints |
|---------|-----------|
| Auth | POST /auth/login, POST /auth/register, GET /auth/me |
| Projects | GET/POST /projets, GET/PUT /projets/{id}, DELETE /projets/{id} |
| Domains | GET /domaines, GET /domaines/{id} |
| Participants | GET /participations/projet/{id}, POST /participations |
| Statistics | GET /statistiques/* |

## 🐛 Common Issues

### "Connection refused" error
- Backend not running on port 8081
- Start backend: `java -jar your-backend.jar`

### "Token expired" error
- Login again
- Token expires after 24 hours

### Blank page or CSS not loading
- Clear browser cache: Ctrl+Shift+Delete (or Cmd+Shift+Delete)
- Restart dev server: `npm run dev`

## 📦 Building for Production

```bash
npm run build
```

Deploy the `dist/` folder to your web server.

## 🎓 Learning Points

This frontend demonstrates:

- ✅ React hooks (useState, useEffect, useContext)
- ✅ Context API for state management
- ✅ React Router for navigation
- ✅ JWT authentication
- ✅ REST API integration
- ✅ Form handling and validation
- ✅ Error handling
- ✅ Responsive design with CSS Grid/Flexbox
- ✅ TypeScript for type safety

## 💡 Tips

1. **Check browser console** (F12) for errors when something doesn't work
2. **Use DevTools** to inspect network requests and see API responses
3. **Try different roles** by logging in as different users
4. **Test filtering** with different combinations of domain and status
5. **Check localStorage** to see stored token and user info

## 🔗 Quick Links

- Frontend: http://localhost:5173
- Backend API: http://localhost:8081/api
- API Documentation: See `API_DOCUMENTATION_FRONTEND.md`

---

Need help? Check the full README at `FRONTEND_README.md`
