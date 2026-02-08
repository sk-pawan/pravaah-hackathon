# Deployment Guide - Cosmic Watch

## Issues Fixed

### 1. **Local Development Issue** ✅ FIXED
**Problem**: Syntax error in `components/Watchlist.tsx` prevented the dev server from starting
**Solution**: Added missing semicolon after JSX return statement in the `.map()` callback
**File**: `components/Watchlist.tsx` line 136

### 2. **Netlify Configuration** ✅ ADDED
**Problem**: No Netlify configuration file existed
**Solution**: Created `netlify.toml` with proper build and deployment settings
**Features**:
- Specifies build command: `npm run build`
- Sets publish directory: `dist`
- Configures Node.js version (20) and npm (10)
- Implements SPA rewrites for client-side routing
- Environment variable support for different deployment contexts

### 3. **Build Optimization** ✅ IMPLEMENTED
**Problem**: Large bundle size warning (Three.js was unoptimized)
**Solution**: Updated `vite.config.ts` with:
- Code splitting for Three.js, React DOM, and Lucide React
- esbuild minification (no additional dependencies)
- Increased chunk size warning limit
- Source maps disabled in production for smaller builds

### 4. **Environment Variables** ⚠️ ACTION REQUIRED
**Current Setup**: GEMINI_API_KEY is loaded from environment
**For Netlify Deployment**:
```bash
1. Go to Netlify Dashboard → Your Site
2. Site Settings → Build & Deploy → Environment
3. Add these environment variables:
   - VITE_GEMINI_API_KEY (your actual API key)
   - VITE_API_BASE_URL (if you have a backend)
```

---

## Local Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
Create a `.env.local` file in the root:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Start Development Server
```bash
npm run dev
# Available at: http://localhost:3001
```

### 4. Build for Production
```bash
npm run build
# Output in: ./dist
```

### 5. Preview Production Build Locally
```bash
npm run preview
# Simulates production build locally
```

---

## Netlify Deployment Steps

### Step 1: Prepare Repository
```bash
# Ensure all changes are committed
git add .
git commit -m "Fix: Add Netlify config and optimize build"
git push origin main
```

### Step 2: Connect to Netlify

**Option A: Netlify UI (Recommended)**
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub/GitLab/Bitbucket account
4. Select your repository
5. Netlify auto-detects settings from `netlify.toml`

**Option B: Netlify CLI**
```bash
# Install Netlify CLI (if not already installed)
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Step 3: Configure Environment Variables
1. **Netlify Dashboard** → Your Site
2. **Site Settings** → **Build & Deploy** → **Environment**
3. **Edit variables** and add:
   ```
   VITE_GEMINI_API_KEY=your_key_here
   ```
4. Save and trigger a new deploy

### Step 4: Verify Deployment
- Check deployment log in Netlify Dashboard
- Visit your Netlify domain (e.g., `cosmic-watch.netlify.app`)
- Test all features:
  - NEO feed loads correctly
  - 3D orbit view renders
  - Watchlist functionality works
  - Chat/settings open properly

---

## Troubleshooting

### Issue: "Command not found: npm"
```bash
# Ensure Node.js 18+ is installed
node --version    # Should be v18+
npm --version     # Should be 10+
```

### Issue: "VITE_GEMINI_API_KEY is undefined"
1. Check `netlify.toml` is in repo root
2. Verify environment variables in Netlify Dashboard
3. Restart deploy:
   - Netlify Dashboard → **Deploys** → **Trigger deploy**

### Issue: "Build fails with chunk size warning"
- **Already fixed in vite.config.ts**
- Chunks automatically split for Three.js optimization

### Issue: "Page refreshes show blank screen"
- **Already fixed in netlify.toml**
- SPA redirect rules (`from = "/*"` to `/index.html`) configured
- Clear browser cache if issue persists

### Issue: "API calls fail in production"
1. Check CORS settings on your backend
2. Verify API base URL in production
3. Check browser DevTools → Network tab for actual errors
4. Add `VITE_API_BASE_URL` environment variable if needed

---

## File Changes Summary

| File | Change | Purpose |
|------|--------|---------|
| `netlify.toml` | Created | Netlify deployment config |
| `.netlifyignore` | Created | Exclude unnecessary files from deployment |
| `vite.config.ts` | Updated | Build optimization & code splitting |
| `components/Watchlist.tsx` | Fixed | Syntax error (missing semicolon) |

---

## Production Checklist

- [ ] All syntax errors fixed (dev server runs without errors)
- [ ] `netlify.toml` exists in root
- [ ] `.env.local` configured with API keys
- [ ] Environment variables set in Netlify Dashboard
- [ ] Build succeeds: `npm run build`
- [ ] No console errors when running `npm run preview`
- [ ] Repository pushed to GitHub/GitLab/Bitbucket
- [ ] Site connected to Netlify
- [ ] Deploy preview works
- [ ] Production domain loads correctly
- [ ] All features tested (NEO feed, 3D view, watchlist, etc.)

---

## Continuous Deployment

With this setup, Netlify will:
1. **Automatically trigger builds** when you push to your main branch
2. **Install dependencies** (npm install)
3. **Run build** (npm run build)
4. **Deploy** from the `dist` folder
5. **Generate deployment logs** for troubleshooting

Each push = automatic update (no manual deploy needed)

---

## Support Resources

- [Netlify Documentation](https://docs.netlify.com/)
- [Vite Build Guide](https://vitejs.dev/guide/build.html)
- [React on Netlify](https://docs.netlify.com/frameworks-and-languages/react/)
- [Environment Variables](https://docs.netlify.com/environment-variables/overview/)

---

**Last Updated**: February 8, 2026  
**Status**: Ready for Netlify Deployment
