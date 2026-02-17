# Material UI Integration Guide

## Installation Complete ✅

Material UI (MUI) has been successfully integrated into your project.

### Installed Packages
- `@mui/material` - Core Material Design components
- `@mui/icons-material` - Material Design icons (200+ icons)
- `@emotion/react` - CSS-in-JS styling engine (MUI dependency)
- `@emotion/styled` - Styled components library (MUI dependency)

## What's Changed

### 1. Theme Setup
- **File**: `src/theme/theme.ts`
- Centralized theme configuration with:
  - Custom color palette (primary: #3498db, secondary: #e74c3c)
  - Typography settings
  - Component overrides for consistent styling

### 2. App Configuration
- **File**: `src/App.tsx`
- Wrapped with `ThemeProvider` from MUI
- Added `CssBaseline` for normalized styles
- Removed custom CSS imports (now handled by MUI theme)

### 3. Components Updated with MUI

#### Navigation Component
- `AppBar` instead of custom nav
- `Toolbar` for layout
- `Menu` for user dropdown
- `Avatar` for user profile
- Responsive mobile menu with `MenuIcon`

#### Content Components
- **Error**: Uses MUI `Alert` with error severity
- **Success**: Uses MUI `Alert` with success severity
- **Loading**: Uses MUI `CircularProgress`

#### Cards
- **DomaineCard**: Uses `Card`, `CardContent`, `CardActions`, `Chip`
- **ProjetCard**: Uses `Card`, `LinearProgress`, `Grid`, `Chip`
- **UserCard**: Uses `Card`, `Avatar`, `Chip`, `Stack`
- **ParticipationCard**: Uses `Card`, `Chip`, `Button`

#### Pages
- **Home**: Complete redesign with:
  - Gradient background
  - `Container` for centering
  - `Grid` for responsive layout
  - `Card` links for dashboard
  - Better visual hierarchy

### 4. MUI Features Available

#### Components Used
- AppBar, Toolbar
- Container, Box, Stack, Grid
- Card, CardContent, CardActions
- Button, IconButton, ButtonGroup
- TextField, Select, MenuItem
- Alert, Snackbar, Dialog
- Avatar, Chip, Badge
- Table, TableContainer
- LinearProgress, CircularProgress
- Menu, Drawer, Tooltip
- And more...

#### Icons
Access 200+ Material Design icons from `@mui/icons-material`:
```tsx
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
// ... and many more
```

## Usage Examples

### Using MUI Components
```tsx
import { Box, Button, Card, TextField } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';

// Basic button
<Button variant="contained" color="primary">
  Click me
</Button>

// With icon
<Button
  variant="outlined"
  startIcon={<SaveIcon />}
  onClick={handleSave}
>
  Save
</Button>

// Text field
<TextField
  label="Name"
  variant="outlined"
  fullWidth
/>
```

### Styling with sx Prop
```tsx
<Box
  sx={{
    padding: 2,
    backgroundColor: '#f5f5f5',
    borderRadius: 1,
    '&:hover': {
      boxShadow: 2
    }
  }}
>
  Content
</Box>
```

## Theme Customization

Edit `src/theme/theme.ts` to customize:
- Colors (primary, secondary, success, error, warning)
- Typography (fonts, sizes)
- Component defaults
- Spacing and spacing scale
- Breakpoints for responsive design

## Best Practices

1. **Use the theme colors**: `color="primary"`, `color="error"`
2. **Use sx prop for quick styling**: `sx={{ mt: 2, mb: 2 }}`
3. **Leverage responsive props**: `sx={{ display: { xs: 'none', md: 'block' } }}`
4. **Use MUI components**: Maintains consistency and accessibility
5. **Import icons from @mui/icons-material**: Access to 200+ icons

## Remaining Work

- Update remaining pages (Login, Register, Forms) to use MUI components
- Consider creating MUI-based form components for consistency
- Update CSS files can be removed when all pages are migrated
- Consider using MUI's `sx` prop instead of CSS files

## Performance

- MUI is optimized and tree-shakeable
- Only components you import are bundled
- Material Design icons are lightweight SVGs
- No additional font loading required

Good to go! 🚀
