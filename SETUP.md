# Habit Tracker PWA - Setup Guide

This guide will walk you through setting up and deploying your Habit Tracker Progressive Web App.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Google Cloud Setup](#google-cloud-setup)
3. [Google Sheets Setup](#google-sheets-setup)
4. [Configuration](#configuration)
5. [Icons Setup](#icons-setup)
6. [Local Testing](#local-testing)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

- A Google Account
- A web server or hosting platform (GitHub Pages, Netlify, Vercel, Firebase Hosting, etc.)
- Basic knowledge of HTML/CSS/JavaScript
- A text editor

---

## Google Cloud Setup

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top of the page
3. Click "New Project"
4. Enter a project name (e.g., "Habit Tracker PWA")
5. Click "Create"

### Step 2: Enable Required APIs

1. In the Google Cloud Console, go to "APIs & Services" > "Library"
2. Search for and enable the following APIs:
   - **Google Sheets API**
   - **Google+ API** (for user info)

### Step 3: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth client ID"
3. If prompted, configure the OAuth consent screen:
   - Choose "External" user type
   - Fill in the required fields:
     - App name: "Habit Tracker"
     - User support email: Your email
     - Developer contact: Your email
   - Add scopes:
     - `https://www.googleapis.com/auth/spreadsheets`
     - `https://www.googleapis.com/auth/userinfo.profile`
   - Add test users (your email) if in testing mode
   - Click "Save and Continue"

4. Back in Credentials, click "Create Credentials" > "OAuth client ID"
5. Choose "Web application"
6. Configure:
   - Name: "Habit Tracker Web Client"
   - Authorized JavaScript origins:
     - `http://localhost:8000` (for local testing)
     - `https://yourdomain.com` (your production domain)
   - Authorized redirect URIs:
     - `http://localhost:8000` (for local testing)
     - `https://yourdomain.com` (your production domain)
7. Click "Create"
8. **IMPORTANT**: Copy your Client ID - you'll need this for configuration

### Step 4: Publish OAuth Consent Screen (Optional for Production)

For production use:
1. Go to "APIs & Services" > "OAuth consent screen"
2. Click "Publish App" to make it available to all users
3. If you don't publish, only test users can sign in

---

## Google Sheets Setup

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com/)
2. Create a new spreadsheet
3. Name it "Habit Tracker Data" (or any name you prefer)
4. Rename the first sheet tab to "HabitLog" (or match it to `SHEET_NAME` in config)

### Step 2: Set Up Headers

In the first row of your sheet, add these headers:
```
A1: Timestamp
B1: Date
C1: Time
D1: Habit
E1: User Email
F1: User Name
```

### Step 3: Get the Spreadsheet ID

1. Look at the URL of your Google Sheet
2. The URL format is: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
3. Copy the `SPREADSHEET_ID` part - you'll need this for configuration

### Step 4: Share the Sheet

**Option A: Share with your Google Account**
1. Click "Share" button
2. Add your Google account email with "Editor" access

**Option B: Share with anyone (less secure)**
1. Click "Share" button
2. Click "Change to anyone with the link"
3. Set permission to "Editor"

---

## Configuration

### Step 1: Update app.js

Open `app.js` and update the `CONFIG` object at the top:

```javascript
const CONFIG = {
    // Replace with your OAuth Client ID from Google Cloud Console
    CLIENT_ID: 'YOUR_CLIENT_ID.apps.googleusercontent.com',

    // Replace with your Google Sheets ID
    SPREADSHEET_ID: 'YOUR_SPREADSHEET_ID',

    // Match this to your sheet tab name
    SHEET_NAME: 'HabitLog',

    // API scopes (don't change unless needed)
    SCOPES: 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/userinfo.profile'
};
```

### Step 2: Customize Habits (Optional)

Edit the habit buttons in `index.html` to match your habits:

```html
<button class="habit-btn" data-habit="Your Habit Name">
    <span class="habit-icon">🎯</span>
    <span class="habit-name">Your Habit Name</span>
    <span class="habit-count">0 today</span>
</button>
```

You can:
- Change the emoji icon
- Change the habit name
- Add or remove buttons
- Customize colors in `styles.css`

---

## Icons Setup

PWAs require icons in various sizes. You have two options:

### Option A: Use the Provided Icon Generator Script

1. Create a simple icon image (512x512 PNG recommended)
2. Name it `icon-source.png`
3. Run the icon generator script:

```bash
# Install dependencies (if using the script)
npm install sharp

# Run the generator
node generate-icons.js
```

### Option B: Create Icons Manually

Create the following icon files in the `icons/` directory:
- `icon-72.png` (72x72)
- `icon-96.png` (96x96)
- `icon-128.png` (128x128)
- `icon-144.png` (144x144)
- `icon-152.png` (152x152)
- `icon-192.png` (192x192)
- `icon-384.png` (384x384)
- `icon-512.png` (512x512)

**Quick Option**: Use a free online tool like [favicon.io](https://favicon.io/) or [realfavicongenerator.net](https://realfavicongenerator.net/)

### Option C: Use a Single Icon (Temporary)

For testing, you can use a single icon:
1. Create a 512x512 PNG icon
2. Save it as all the required sizes (they'll just scale)

---

## Local Testing

### Step 1: Start a Local Server

PWAs require HTTPS or localhost to work. Use one of these methods:

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js (using npx):**
```bash
npx http-server -p 8000
```

**VS Code:**
Use the "Live Server" extension

### Step 2: Open in Browser

1. Open your browser and go to `http://localhost:8000`
2. Open Developer Tools (F12)
3. Check the Console for any errors
4. Test the login flow
5. Test logging a habit
6. Check that data appears in your Google Sheet

### Step 3: Test PWA Features

1. Open Chrome DevTools > Application tab
2. Check:
   - Service Worker is registered
   - Manifest is valid
   - Cache Storage is working
3. Test offline mode:
   - Go offline (Network tab > Offline checkbox)
   - Click habit buttons
   - Go back online
   - Check that data syncs to Google Sheets

---

## Deployment

### Option 1: GitHub Pages

1. Create a GitHub repository
2. Push your code:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```
3. Go to repository Settings > Pages
4. Select branch: `main`, folder: `/ (root)`
5. Click Save
6. Your site will be at: `https://yourusername.github.io/repository-name/`

**IMPORTANT**: Update your Google OAuth credentials with the GitHub Pages URL!

### Option 2: Netlify

1. Sign up at [Netlify](https://www.netlify.com/)
2. Drag and drop your project folder
3. Or connect your GitHub repository for auto-deployment
4. Your site will be at: `https://random-name.netlify.app/`
5. Update OAuth credentials with the Netlify URL

### Option 3: Vercel

1. Sign up at [Vercel](https://vercel.com/)
2. Install Vercel CLI:
```bash
npm i -g vercel
```
3. Deploy:
```bash
vercel
```
4. Follow the prompts
5. Update OAuth credentials with the Vercel URL

### Option 4: Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```
2. Login and initialize:
```bash
firebase login
firebase init hosting
```
3. Select your Firebase project or create new one
4. Set public directory to `.` (current directory)
5. Configure as single-page app: No
6. Deploy:
```bash
firebase deploy
```
7. Your site will be at: `https://your-project.web.app/`
8. Update OAuth credentials with the Firebase URL

---

## Post-Deployment Checklist

After deployment:

1. ✅ Update Google OAuth credentials with production URL
2. ✅ Test login flow on production site
3. ✅ Test habit logging
4. ✅ Verify data appears in Google Sheet
5. ✅ Test PWA installation on mobile device
6. ✅ Test offline functionality
7. ✅ Test on different browsers (Chrome, Safari, Firefox)

---

## Troubleshooting

### Common Issues

**Issue: "Unauthorized" or "403" error**
- Solution: Make sure your Google Sheet is shared with your account
- Check that the Spreadsheet ID is correct
- Verify OAuth scopes include Sheets API

**Issue: Login button doesn't appear**
- Solution: Check browser console for errors
- Verify CLIENT_ID is correct in app.js
- Make sure you're accessing via http://localhost or https://

**Issue: PWA won't install**
- Solution: Must be served over HTTPS (or localhost)
- Check manifest.json is valid
- Ensure all required icons exist
- Use Chrome DevTools > Application > Manifest to debug

**Issue: Service Worker not registering**
- Solution: Must use HTTPS or localhost
- Check for JavaScript errors in console
- Clear browser cache and reload

**Issue: Data not syncing when back online**
- Solution: Check browser console for errors
- Open DevTools > Application > IndexedDB
- Verify pendingLogs contains data
- Check network connectivity

**Issue: "Invalid origin" error**
- Solution: Add your domain to Authorized JavaScript origins in Google Cloud Console
- Wait a few minutes for changes to propagate

### Testing Tips

1. **Use Chrome DevTools**:
   - Application tab: Check Service Worker, Cache, IndexedDB
   - Network tab: Monitor API calls
   - Console: Check for errors

2. **Test Offline Mode**:
   - DevTools > Network > Offline checkbox
   - Or disconnect WiFi

3. **Clear Everything**:
   ```javascript
   // In browser console:
   localStorage.clear();
   indexedDB.deleteDatabase('HabitTrackerDB');
   navigator.serviceWorker.getRegistrations().then(r => r.forEach(reg => reg.unregister()));
   ```

---

## Security Best Practices

1. **Never commit your actual CLIENT_ID** to public repositories
2. Use environment variables for sensitive config
3. Regularly review OAuth consent screen settings
4. Monitor Google Sheets for unusual activity
5. Consider implementing rate limiting
6. Use restricted API keys when possible

---

## Customization Ideas

1. **Add more habits**: Edit index.html
2. **Change colors**: Edit CSS variables in styles.css
3. **Add analytics**: Integrate Google Analytics
4. **Add notifications**: Use Web Push API
5. **Add streak tracking**: Extend IndexedDB schema
6. **Add data visualization**: Create a dashboard page
7. **Multi-language support**: Add i18n

---

## Support

For issues or questions:
1. Check the browser console for errors
2. Review this setup guide
3. Check Google Cloud Console for API errors
4. Verify Google Sheet permissions

---

## License

This project is open source and available for personal and commercial use.

---

**Happy Habit Tracking! 🎯**
