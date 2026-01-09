# Deployment Guide

## Option 1: Netlify (Recommended - Easiest)

### Method A: Netlify Drop (No Account Needed for Testing)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the entire project folder
3. Get instant URL to share!

### Method B: Netlify with Git (Better for Updates)
1. Go to [https://app.netlify.com](https://app.netlify.com)
2. Sign up/in with GitHub
3. Click "Add new site" → "Import an existing project"
4. Connect to your GitHub repository: `disinfectantv1/disinfectant`
5. Select branch: `claude/pocket-clone-pwa-tts-wrkY5`
6. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: `.`
7. Click "Deploy site"
8. Your site will be live at `https://[random-name].netlify.app`

## Option 2: Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Sign up/in with GitHub
3. Click "Add New" → "Project"
4. Import `disinfectantv1/disinfectant` repository
5. Configure:
   - Framework Preset: Other
   - Build Command: (leave empty)
   - Output Directory: `.`
6. Click "Deploy"
7. Your site will be live at `https://[project-name].vercel.app`

## Option 3: GitHub Pages

1. Go to your repository on GitHub: `https://github.com/disinfectantv1/disinfectant`
2. Go to Settings → Pages
3. Under "Source", select:
   - Branch: `claude/pocket-clone-pwa-tts-wrkY5`
   - Folder: `/ (root)`
4. Click "Save"
5. Wait a few minutes, then visit: `https://disinfectantv1.github.io/disinfectant/`

## Option 4: Cloudflare Pages

1. Go to [https://pages.cloudflare.com](https://pages.cloudflare.com)
2. Sign up/in
3. Click "Create a project" → "Connect to Git"
4. Select your repository
5. Configure:
   - Build command: (leave empty)
   - Build output directory: `.`
6. Click "Save and Deploy"

## Testing Locally

Before deploying, test locally:
```bash
npm start
# or
python3 -m http.server 8000
```

Then open `http://localhost:8000`

## Notes

- The app works entirely client-side (no build needed)
- All hosting platforms above offer free tiers
- The PWA will work immediately after deployment
- HTTPS is required for PWA features (all platforms provide this)
- You can install the app on your phone once deployed
