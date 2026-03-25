# 📝 Quick Reference Commands

## 🚀 Getting Started

### Initial Setup
```bash
# Navigate to project directory
cd c:\Users\karth\OneDrive\Documents\the-cooks\student-carpool-frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
# Edit .env and add your API URLs and Google Maps key

# Start development server
npm start
```

## 💻 Development Commands

```bash
# Start development server (opens http://localhost:3000)
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from Create React App (irreversible!)
npm run eject
```

## 🔧 Troubleshooting Commands

```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Check Node and npm versions
node --version
npm --version
```

## 📦 Package Management

```bash
# Install a new package
npm install package-name

# Install a dev dependency
npm install --save-dev package-name

# Update all packages
npm update

# Check outdated packages
npm outdated

# Remove a package
npm uninstall package-name
```

## 🌐 Deployment Commands

### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize site
netlify init

# Deploy
netlify deploy --prod
```

### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

## 🔍 Code Quality

```bash
# Format code (if prettier is installed)
npx prettier --write src/

# Lint code (if eslint is installed)
npx eslint src/

# Check for security vulnerabilities
npm audit

# Fix security vulnerabilities
npm audit fix
```

## 📊 Project Information

```bash
# List all dependencies
npm list

# Show dependency tree
npm list --depth=0

# Show package info
npm info package-name

# Show project info
npm view
```

## 🐛 Debugging

```bash
# Start with debugging
npm start --inspect

# Build with source maps
GENERATE_SOURCEMAP=true npm run build

# Analyze bundle size
npm run build
npx source-map-explorer build/static/js/*.js
```

## 🔄 Git Commands (If using Git)

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit"

# Add remote repository
git remote add origin YOUR_REPO_URL

# Push to remote
git push -u origin main

# Check status
git status

# View commit history
git log --oneline
```

## 📱 Testing Commands

```bash
# Run tests in watch mode
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests without watch mode
CI=true npm test
```

## 🎨 Folder Navigation

```bash
# Navigate to specific folders
cd src/components     # Components directory
cd src/pages          # Pages directory
cd src/styles         # Styles directory
cd src/contexts       # Contexts directory
cd src/services       # Services directory
cd src/utils          # Utils directory
cd public             # Public directory
```

## 📝 File Operations

```bash
# Create new component
touch src/components/ComponentName.js
touch src/styles/components/ComponentName.css

# Create new page
touch src/pages/PageName.js
touch src/styles/pages/PageName.css

# List all files
dir /s /b           # Windows
ls -R               # Mac/Linux

# Find specific files
dir /s filename     # Windows
find . -name "filename"  # Mac/Linux
```

## 🔑 Environment Variables

```bash
# View environment variables (Windows)
echo %REACT_APP_API_URL%

# View environment variables (Mac/Linux)
echo $REACT_APP_API_URL

# Set temporary environment variable (Windows)
set REACT_APP_API_URL=http://localhost:5000/api

# Set temporary environment variable (Mac/Linux)
export REACT_APP_API_URL=http://localhost:5000/api
```

## 🚦 Process Management

```bash
# List running Node processes (Windows)
tasklist | findstr node

# Kill Node process (Windows)
taskkill /F /IM node.exe

# List running Node processes (Mac/Linux)
ps aux | grep node

# Kill Node process (Mac/Linux)
killall node
```

## 📖 Documentation

```bash
# Generate project documentation (if jsdoc installed)
npx jsdoc -c jsdoc.json

# Open React documentation
npm docs react

# Open package documentation
npm docs package-name
```

## 🎯 Quick Testing URLs

After running `npm start`, test these routes:

```
http://localhost:3000/              # Landing page
http://localhost:3000/login         # Login page
http://localhost:3000/register      # Registration page
http://localhost:3000/dashboard     # Dashboard (requires login)
http://localhost:3000/find-rides    # Find rides (requires login)
http://localhost:3000/create-ride   # Create ride (requires login)
http://localhost:3000/my-rides      # My rides (requires login)
http://localhost:3000/profile       # Profile (requires login)
http://localhost:3000/emergency     # Emergency page (requires login)
```

---

## ⚡ One-Line Setup (Copy & Paste)

```bash
cd c:\Users\karth\OneDrive\Documents\the-cooks\student-carpool-frontend && npm install && copy .env.example .env && npm start
```

**Note:** After running this command, edit `.env` to add your API URLs before the browser opens.

---

## 💡 Pro Tips

1. Keep terminal open while developing
2. Check browser console (F12) for errors
3. Use `Ctrl+C` to stop the development server
4. Clear browser cache if styles don't update
5. Use `npm start` for development, `npm run build` for production

---

## 🆘 Emergency Commands

If everything breaks:

```bash
# Nuclear option - reset everything
rm -rf node_modules package-lock.json build
npm cache clean --force
npm install
npm start
```

---

**Happy Coding! 🚀**
