# Troubleshooting Guide

## Common Issues & Solutions

### 🔴 "Cannot GET /" Error

**Problem**: Blank page or 404 error when loading the app

**Solutions**:
1. Make sure dev server is running: `npm run dev`
2. Check the URL: should be `http://localhost:5173`
3. Clear browser cache: `Ctrl+Shift+Delete`
4. Check console for errors: `F12`
5. Restart the dev server: `Ctrl+C` then `npm run dev`

---

### 🔴 "Connection Refused" to Backend

**Problem**: Error message about failing to connect to API

```
Failed to fetch from http://localhost:8081/api/...
```

**Solutions**:
1. **Check if backend is running**:
   ```bash
   curl http://localhost:8081/api/domaines
   ```

2. **Backend not on port 8081**:
   - Update `API_BASE_URL` in `src/services/api-client.ts`

3. **CORS issues**:
   - Backend must allow requests from `http://localhost:5173`
   - Check backend's CORS configuration
   - May need to restart backend after CORS changes

4. **Firewall/Network**:
   - Check if firewall is blocking port 8081
   - If using VPN, try disabling it

---

### 🔴 "401 Unauthorized" Error

**Problem**: User is redirected to login unexpectedly

```json
{
  "status": 401,
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

**Solutions**:

1. **Token Expired**:
   - Token expires after 24 hours
   - Login again to get new token
   - Clear localStorage: 
     ```javascript
     localStorage.clear()
     ```

2. **Invalid Token**:
   - Clear localStorage
   - Restart browser
   - Login again

3. **Token Storage Issue**:
   - Open DevTools → Application → LocalStorage
   - Check if `token` key exists
   - If missing, login again

---

### 🔴 "403 Forbidden" Error

**Problem**: Access denied, you don't have permission

```json
{
  "status": 403,
  "message": "You don't have permission to perform this action"
}
```

**Solutions**:

1. **Role Mismatch**:
   - Admin features require ADMIN role
   - Gestionnaire features require GESTIONNAIRE or ADMIN
   - Login as different user with higher role

2. **Project Owner Check**:
   - Can only edit/delete your own projects
   - Check `responsableNom` field

3. **Backend Permissions**:
   - Verify user role in backend database
   - Check backend authorization logic

---

### 🔴 Forms Not Submitting

**Problem**: Click submit but nothing happens

**Solutions**:

1. **Check Console for Errors**:
   - Open F12 → Console tab
   - Look for red error messages
   - Check network tab for failed requests

2. **Form Validation**:
   - All required fields must be filled
   - Check field validation in browser
   - Verify date format (YYYY-MM-DD)

3. **Network Issues**:
   - Check internet connection
   - Verify backend is responding
   - Look at network tab (F12) for failed requests

4. **State Issues**:
   - Try refreshing the page
   - Close browser tab and reopen
   - Check if you're still logged in

---

### 🔴 Styling Looks Broken

**Problem**: CSS not loading, weird colors or layout

**Solutions**:

1. **Clear Browser Cache**:
   - Ctrl+Shift+Delete (Windows/Linux)
   - Cmd+Shift+Delete (Mac)
   - Select "All time" and "All types"

2. **Hard Refresh**:
   - Ctrl+F5 (Windows/Linux)
   - Cmd+Shift+R (Mac)

3. **CSS File Issues**:
   - Check if `src/styles/` folder exists
   - Verify all CSS files are present
   - Check browser console for CSS loading errors

4. **Vite Cache**:
   ```bash
   rm -rf dist
   npm run dev
   ```

---

### 🔴 Login Not Working

**Problem**: Credentials rejected even though they're correct

**Solutions**:

1. **Check Email Format**:
   - Use valid email format
   - Make sure no extra spaces

2. **Case Sensitivity**:
   - Email might be case-sensitive on backend
   - Try lowercase: `amadou@esmt.sn`

3. **User Doesn't Exist**:
   - Register new account first
   - Check if user was created in backend

4. **Backend Database**:
   - Verify user exists in database
   - Check if user is `actif` (active)
   - Verify password is correct

5. **Clear Cookies**:
   - DevTools → Application → Cookies
   - Delete all cookies
   - Try logging in again

---

### 🔴 Can't See Projects

**Problem**: Project list is empty or shows "Aucun projet trouvé"

**Solutions**:

1. **CANDIDAT Role**:
   - CANDIDAT only sees projects where they're involved
   - As CANDIDAT, you won't see others' projects
   - Create a project first

2. **Filter Issues**:
   - Check if filters are too restrictive
   - Try resetting filters to "Tous les domaines"

3. **No Projects in Database**:
   - Create a new project
   - Or login as GESTIONNAIRE/ADMIN to see all

4. **API Error**:
   - Check console for errors
   - Verify backend is returning projects
   - Check network tab (F12)

---

### 🔴 Registration Not Working

**Problem**: Can't register new account

**Solutions**:

1. **Fill All Fields**:
   - Nom (last name) required
   - Prenom (first name) required
   - Email must be valid format
   - Password required

2. **Email Already Exists**:
   - Try different email
   - Email might already be registered
   - Check with backend admin

3. **Role Field**:
   - Select CANDIDAT or GESTIONNAIRE (not ADMIN)
   - Admin accounts must be created by backend

4. **Server Error**:
   - Check console for error message
   - Verify backend is running
   - Check backend logs

---

### 🔴 "Cannot find module" Error

**Problem**: Compilation error about missing module

```
Error: Cannot find module 'module-name'
```

**Solutions**:

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Check Import Paths**:
   - Verify file path is correct
   - Check for typos in import
   - Ensure file exists

3. **Clear Node Modules**:
   ```bash
   rm -rf node_modules
   npm install
   npm run dev
   ```

---

### 🔴 Port 5173 Already in Use

**Problem**: Error: "Port 5173 is already in use"

**Solutions**:

1. **Kill Process Using Port**:
   ```bash
   # Windows (PowerShell admin)
   Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process -Force
   
   # Linux/Mac
   lsof -ti:5173 | xargs kill -9
   ```

2. **Use Different Port**:
   ```bash
   npm run dev -- --port 5174
   ```

3. **Restart Dev Server**:
   ```bash
   Ctrl+C
   npm run dev
   ```

---

### 🔴 Changes Not Reflecting

**Problem**: Modified code but changes don't appear

**Solutions**:

1. **Save File**:
   - Make sure file is saved (check for dot on tab)
   - Use Ctrl+S

2. **HMR Not Working**:
   - Restart dev server: `Ctrl+C` then `npm run dev`

3. **Browser Cache**:
   - Hard refresh: Ctrl+F5
   - Clear cache: Ctrl+Shift+Delete

4. **Check Console**:
   - Look for compilation errors
   - Check if file has syntax errors

---

### 🔴 TypeScript Errors

**Problem**: Red squiggly lines in VS Code

**Solutions**:

1. **Reload Window**:
   - Ctrl+Shift+P
   - Type "reload window"
   - Press Enter

2. **TypeScript Version**:
   ```bash
   npm install
   ```

3. **Check Syntax**:
   - Look for missing semicolons
   - Check bracket matching
   - Review type definitions

4. **Build to Check**:
   ```bash
   npm run build
   ```

---

## 🔧 Debug Checklist

When something goes wrong, check these in order:

- [ ] **Backend Running**: `curl http://localhost:8081/api/domaines`
- [ ] **Dev Server Running**: Visit `http://localhost:5173`
- [ ] **No Errors in Console**: Open F12 and check for red errors
- [ ] **Logged In**: Check if token exists in localStorage
- [ ] **Network Requests**: Check Network tab in F12
- [ ] **API Response**: Check response data in Network tab
- [ ] **Clear Cache**: Ctrl+Shift+Delete
- [ ] **Hard Refresh**: Ctrl+F5
- [ ] **Restart Dev Server**: `Ctrl+C` then `npm run dev`
- [ ] **Check Logs**: Backend logs and frontend console

---

## 📊 Debug Commands

### Check Backend Connection
```bash
# Windows PowerShell
Test-NetConnection -ComputerName localhost -Port 8081

# Linux/Mac
nc -zv localhost 8081
```

### View Application State
```javascript
// In browser console
console.log(localStorage.getItem('token'));
console.log(localStorage.getItem('role'));
console.log(JSON.parse(localStorage.getItem('token')));
```

### Test API Endpoint
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8081/api/auth/me
```

---

## 💡 Tips for Troubleshooting

1. **Read Error Messages Carefully**
   - Error messages usually tell you what's wrong
   - Google the error message
   - Check documentation

2. **Use DevTools**
   - F12 opens browser DevTools
   - Network tab shows API calls
   - Console shows JavaScript errors
   - Application tab shows storage

3. **Check Logs**
   - Backend logs (Terminal where Java is running)
   - Frontend logs (Console in F12)
   - Network logs (Network tab in F12)

4. **Reproduce the Issue**
   - Follow exact steps that cause the problem
   - Note what was different when it worked
   - Isolate the specific action causing the issue

5. **Ask for Help**
   - Include error message
   - Describe steps to reproduce
   - Share relevant code/logs
   - Mention what you've already tried

---

## 📞 Getting Help

If you're still stuck:

1. **Check Documentation**:
   - `FRONTEND_README.md` - Comprehensive guide
   - `QUICK_START.md` - Quick setup
   - `IMPLEMENTATION_SUMMARY.md` - Architecture overview

2. **Check Backend Logs**:
   - Look at Java console output
   - Check log files
   - Verify database connection

3. **Verify Configuration**:
   - Correct API base URL
   - Correct port numbers
   - Correct credentials

4. **Ask for Help**:
   - Include screenshots
   - Share error messages
   - Describe what you've tried
   - Provide system information (OS, Node version, etc.)

---

**Last Updated**: February 2026  
**For Issues**: Check backend API logs and browser console first!
