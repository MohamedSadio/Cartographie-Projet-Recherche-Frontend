# 🗺️ Cartographie Projets - Frontend

React + TypeScript + Vite frontend for the Research Project Mapping Platform.

## 📋 Features

- **Authentication**: JWT-based login and registration
- **Project Management**: Create, read, update, and delete research projects
- **Filtering & Search**: Filter projects by domain and status
- **Role-Based Access**: Different views for CANDIDAT, GESTIONNAIRE, and ADMIN roles
- **Statistics Dashboard**: Visualize project statistics (for GESTIONNAIRE/ADMIN)
- **Participant Management**: Add/remove participants from projects
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:8081`

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The compiled files will be in the `dist` folder.

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navigation.tsx
│   ├── ProtectedRoute.tsx
│   ├── ProjetCard.tsx
│   ├── Loading.tsx
│   ├── Error.tsx
│   └── Success.tsx
├── context/            # Context providers
│   └── AuthContext.tsx
├── pages/              # Page components (route-based)
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Home.tsx
│   ├── ProjetsList.tsx
│   ├── ProjetDetails.tsx
│   └── ProjetForm.tsx
├── services/           # API service classes
│   ├── api-client.ts
│   ├── auth.service.ts
│   ├── projet.service.ts
│   ├── domaine.service.ts
│   ├── participation.service.ts
│   └── statistics.service.ts
├── styles/             # CSS stylesheets
├── types/              # TypeScript type definitions
├── utils/              # Utility functions and constants
├── App.tsx             # Root application component
└── main.tsx            # Application entry point
```

## 🔐 Authentication

The application uses JWT tokens for authentication:

1. User logs in with email and password
2. Backend returns JWT token
3. Token is stored in `localStorage`
4. Token is sent with every protected API request in the `Authorization` header
5. If token expires (401 response), user is redirected to login

### Login Credentials (Example)

```
Email: amadou@esmt.sn
Password: password123
Role: CANDIDAT
```

## 🛣️ Routes

### Public Routes
- `/login` - Login page
- `/register` - Registration page

### Protected Routes (All require authentication)
- `/` - Home/Dashboard
- `/projets` - List of projects
- `/projets/new` - Create new project
- `/projets/:id` - Project details
- `/projets/:id/edit` - Edit project

### Admin/Gestionnaire Routes (Role-restricted)
- `/statistiques` - Statistics dashboard
- `/admin/utilisateurs` - User management (ADMIN only)
- `/admin/domaines` - Domain management (ADMIN only)

## 🎨 Styling

The application uses CSS with CSS variables for theming:

- **Primary Color**: `#3498db` (Blue)
- **Secondary Color**: `#2c3e50` (Dark Gray)
- **Success Color**: `#2ecc71` (Green)
- **Danger Color**: `#e74c3c` (Red)

All styles are located in the `src/styles/` directory.

## 🔧 Configuration

### API Base URL

The API client uses `http://localhost:8081/api` as the base URL.

To change this, update `src/services/api-client.ts`:

```typescript
const API_BASE_URL = 'http://localhost:8081/api';
```

## 📝 API Integration

The frontend communicates with the backend through service classes:

- **AuthService**: Login, register, profile management
- **ProjetService**: CRUD operations for projects
- **DomaineService**: Get available research domains
- **ParticipationService**: Manage project participants
- **StatisticsService**: Fetch dashboard statistics

Example usage:

```typescript
import { ProjetService } from './services';

// Get all projects
const projets = await ProjetService.getAllProjets();

// Create a new project
const newProjet = await ProjetService.createProjet({
  titreProjet: 'AI Research',
  domaineId: 'domain-id',
  description: 'Description...',
  // ... other fields
});
```

## 🧪 Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## 🔍 Linting

Run the linter:

```bash
npm run lint
```

## 📦 Dependencies

- **react** (^19.2.0): UI library
- **react-dom** (^19.2.0): React DOM bindings
- **react-router-dom** (^7.13.0): Client-side routing

## 🛠️ Development Dependencies

- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **ESLint**: Code linting
- **React Refresh**: Hot module replacement for React

## ⚡ Performance

The application is optimized for performance:

- Code splitting with React Router
- Lazy loading of components
- Efficient re-renders using React hooks
- CSS is scoped to components where possible

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 📱 Responsive Design

The application is fully responsive:

- **Desktop**: 1200px+ (full layout)
- **Tablet**: 768px - 1199px (optimized grid)
- **Mobile**: < 768px (single column, touch-friendly)

## 🐛 Troubleshooting

### Backend connection issues
- Ensure backend is running on port 8081
- Check CORS settings in backend
- Verify API Base URL in `api-client.ts`

### Authentication issues
- Clear localStorage: `localStorage.clear()`
- Check token expiration (24 hours)
- Verify email and password

### Build issues
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf dist`

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev)
- [React Router Documentation](https://reactrouter.com)

## 📄 License

This project is part of the M2 ISI ESMT curriculum.

---

**Version**: 1.0.0  
**Last Updated**: February 2026
