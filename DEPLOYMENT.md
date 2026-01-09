# Deployment Guide - Habit Tracker PWA

This guide provides step-by-step instructions for deploying your Habit Tracker PWA to various platforms.

## Quick Start Deployment

The fastest way to deploy is using one of these platforms:

1. **GitHub Pages** - Free, easy, integrates with Git
2. **Netlify** - Free tier, drag-and-drop deployment
3. **Vercel** - Free tier, excellent performance
4. **Firebase Hosting** - Free tier, Google integration

---

## GitHub Pages (Recommended for Beginners)

### Prerequisites
- GitHub account
- Git installed locally

### Steps

1. **Create a new GitHub repository**
   - Go to https://github.com/new
   - Repository name: `habit-tracker-pwa`
   - Make it Public or Private
   - Don't initialize with README (we already have one)
   - Click "Create repository"

2. **Initialize and push your code**
   ```bash
   # In your project directory
   git init
   git add .
   git commit -m "Initial commit: Habit Tracker PWA"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/habit-tracker-pwa.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click "Settings"
   - Scroll down to "Pages" in the left sidebar
   - Under "Source", select branch: `main`
   - Select folder: `/ (root)`
   - Click "Save"

4. **Wait for deployment**
   - GitHub will build and deploy your site
   - Usually takes 1-2 minutes
   - Your site will be available at: `https://YOUR_USERNAME.github.io/habit-tracker-pwa/`

5. **Update OAuth credentials**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Navigate to "APIs & Services" > "Credentials"
   - Click on your OAuth 2.0 Client ID
   - Add to "Authorized JavaScript origins":
     ```
     https://YOUR_USERNAME.github.io
     ```
   - Add to "Authorized redirect URIs":
     ```
     https://YOUR_USERNAME.github.io/habit-tracker-pwa/
     ```
   - Click "Save"

6. **Test your deployment**
   - Visit your GitHub Pages URL
   - Test login
   - Log a habit
   - Verify data in Google Sheets

### Custom Domain (Optional)

1. Buy a domain (e.g., from Namecheap, Google Domains)
2. In GitHub repository settings > Pages:
   - Enter your custom domain
   - Enable "Enforce HTTPS"
3. Configure DNS records with your domain provider:
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   Value: 185.199.109.153
   Value: 185.199.110.153
   Value: 185.199.111.153
   ```
4. Update OAuth credentials with your custom domain

---

## Netlify (Drag-and-Drop Deployment)

### Prerequisites
- Netlify account (free)

### Steps

1. **Sign up at Netlify**
   - Go to https://www.netlify.com/
   - Sign up (can use GitHub account)

2. **Deploy via Drag-and-Drop**
   - Click "Add new site" > "Deploy manually"
   - Drag your project folder to the upload area
   - Wait for deployment (usually < 1 minute)
   - Your site will be at: `https://random-name.netlify.app/`

3. **Or connect to Git**
   - Click "Add new site" > "Import an existing project"
   - Connect your GitHub/GitLab/Bitbucket
   - Select your repository
   - Deploy settings:
     - Build command: (leave empty)
     - Publish directory: `.`
   - Click "Deploy site"

4. **Custom domain (optional)**
   - Site settings > Domain management
   - Click "Add custom domain"
   - Follow DNS configuration instructions

5. **Update OAuth credentials**
   - Add your Netlify URL to Google Cloud Console
   - Authorized JavaScript origins: `https://your-site.netlify.app`
   - Authorized redirect URIs: `https://your-site.netlify.app`

### Netlify Advantages
- Automatic HTTPS
- Continuous deployment from Git
- Easy custom domain setup
- Built-in form handling
- Serverless functions support

---

## Vercel (High Performance)

### Prerequisites
- Vercel account (free)
- Node.js installed (optional, for CLI)

### Method 1: Web Interface

1. **Sign up at Vercel**
   - Go to https://vercel.com/
   - Sign up with GitHub

2. **Import project**
   - Click "Add New" > "Project"
   - Import your Git repository
   - Configure:
     - Framework Preset: Other
     - Build Command: (leave empty)
     - Output Directory: `.`
   - Click "Deploy"

3. **Your site will be live at**: `https://your-project.vercel.app/`

### Method 2: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   # In your project directory
   vercel
   ```
   - Follow the prompts
   - Select "No" for framework detection
   - Your site will be deployed

4. **Deploy to production**
   ```bash
   vercel --prod
   ```

5. **Update OAuth credentials**
   - Add Vercel URL to Google Cloud Console

---

## Firebase Hosting (Google Integration)

### Prerequisites
- Firebase account (Google account)
- Node.js and npm installed

### Steps

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   # In your project directory
   firebase init hosting
   ```

   Answer the prompts:
   - Use existing project or create new? (Create new or select existing)
   - What do you want to use as your public directory? `.` (current directory)
   - Configure as a single-page app? `No`
   - Set up automatic builds with GitHub? (Optional, choose Yes if you want)
   - File index.html already exists. Overwrite? `No`

4. **Deploy**
   ```bash
   firebase deploy --only hosting
   ```

5. **Your site will be at**: `https://your-project-id.web.app/`

6. **Custom domain (optional)**
   ```bash
   firebase hosting:channel:deploy custom-domain
   ```

7. **Update OAuth credentials**
   - Add Firebase URL to Google Cloud Console

### Firebase Advantages
- Tight integration with Google services
- Excellent for Google Sheets API
- Free SSL certificates
- Global CDN
- Easy rollbacks

---

## Other Deployment Options

### Cloudflare Pages

1. Sign up at https://pages.cloudflare.com/
2. Connect your Git repository
3. Deploy settings:
   - Build command: (none)
   - Build output: `/`
4. Deploy

### Render

1. Sign up at https://render.com/
2. New Static Site
3. Connect your repository
4. Deploy

### Surge.sh (Simple CLI deployment)

```bash
npm install -g surge
surge
```

---

## Post-Deployment Checklist

After deploying to any platform:

- [ ] Site is accessible via HTTPS
- [ ] Update `app.js` with production CLIENT_ID (if different)
- [ ] Add production URL to Google OAuth credentials
- [ ] Test Google login on production site
- [ ] Test habit logging
- [ ] Verify data appears in Google Sheets
- [ ] Test PWA installation on mobile
- [ ] Test offline mode
- [ ] Test in multiple browsers (Chrome, Safari, Firefox, Edge)
- [ ] Check PWA score in Lighthouse (DevTools > Lighthouse)
- [ ] Verify service worker is registered
- [ ] Test on actual mobile devices

---

## Environment-Specific Configuration

### For multiple environments (dev, staging, prod)

Create separate OAuth clients for each environment:

**app.js approach:**
```javascript
const CONFIG = {
    CLIENT_ID: window.location.hostname === 'localhost'
        ? 'DEV_CLIENT_ID.apps.googleusercontent.com'
        : 'PROD_CLIENT_ID.apps.googleusercontent.com',
    // ... rest of config
};
```

Or use a config file that's gitignored:

**config.js** (not committed):
```javascript
const CONFIG = {
    CLIENT_ID: 'YOUR_CLIENT_ID.apps.googleusercontent.com',
    SPREADSHEET_ID: 'YOUR_SPREADSHEET_ID'
};
```

**app.js**:
```javascript
// Load config from external file or environment
```

---

## Continuous Deployment

### GitHub Actions (for GitHub Pages)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

### Netlify (automatic)
- Already set up when connecting to Git
- Every push to main branch deploys automatically

### Vercel (automatic)
- Already set up when connecting to Git
- Every push creates a preview deployment
- Main branch deploys to production

---

## Performance Optimization

### Before Deployment

1. **Minify files** (optional):
   ```bash
   # Install minifier
   npm install -g minify

   # Minify JS
   minify app.js > app.min.js

   # Minify CSS
   minify styles.css > styles.min.css
   ```

2. **Optimize images**:
   - Use tools like TinyPNG or ImageOptim
   - Compress icon files

3. **Test performance**:
   - Run Lighthouse audit in Chrome DevTools
   - Aim for 90+ PWA score

---

## Monitoring and Analytics

### Add Google Analytics

In `index.html`, add before closing `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Monitor Errors

Consider adding error tracking:
- Sentry
- LogRocket
- Rollbar

---

## Security Considerations

1. **Never commit sensitive keys** to public repositories
2. Use environment variables for production
3. Regularly rotate OAuth credentials
4. Monitor Google Cloud Console for unusual API usage
5. Set up budget alerts in Google Cloud
6. Review OAuth consent screen permissions

---

## Rollback Procedure

### GitHub Pages
```bash
git revert HEAD
git push origin main
```

### Netlify
- Go to Deploys tab
- Click on previous successful deploy
- Click "Publish deploy"

### Vercel
```bash
vercel rollback
```

### Firebase
```bash
firebase hosting:clone SOURCE_SITE_ID:SOURCE_CHANNEL TARGET_SITE_ID:live
```

---

## Troubleshooting Deployment

### Issue: Site shows 404
- Check that files are in the correct directory
- Verify deployment settings (public directory)
- Check that index.html exists

### Issue: OAuth doesn't work
- Verify authorized origins in Google Cloud Console
- Check that URL matches exactly (http vs https)
- Wait 5-10 minutes after updating OAuth settings

### Issue: PWA not installable
- Must be served over HTTPS
- Check manifest.json is accessible
- Verify all icons exist
- Check service worker registration

### Issue: Service worker errors
- Clear cache and hard reload
- Check HTTPS is enabled
- Verify service-worker.js is accessible
- Check browser console for errors

---

## Support and Resources

- **GitHub Pages**: https://docs.github.com/pages
- **Netlify**: https://docs.netlify.com/
- **Vercel**: https://vercel.com/docs
- **Firebase**: https://firebase.google.com/docs/hosting

---

**Happy Deploying! 🚀**
