# Quick Start Guide - Habit Tracker PWA

Get your habit tracker running in 10 minutes!

## Prerequisites Checklist

Before you start, make sure you have:

- [ ] A Google Account
- [ ] A modern web browser (Chrome recommended)
- [ ] A text editor (VS Code, Sublime, Notepad++, etc.)
- [ ] Basic terminal/command line knowledge

---

## Step 1: Get Your Files (2 minutes)

### Option A: Clone with Git
```bash
git clone https://github.com/yourusername/habit-tracker-pwa.git
cd habit-tracker-pwa
```

### Option B: Download ZIP
1. Download the ZIP file
2. Extract to a folder
3. Open the folder in your text editor

---

## Step 2: Set Up Google Cloud (5 minutes)

### A. Create Google Cloud Project

1. Go to: https://console.cloud.google.com/
2. Click "Select a project" → "New Project"
3. Name it: "Habit Tracker"
4. Click "Create"

### B. Enable APIs

1. In the left menu: "APIs & Services" → "Library"
2. Search "Google Sheets API" → Click it → Click "Enable"
3. Go back, search "Google+ API" → Click it → Click "Enable"

### C. Create OAuth Credentials

1. Left menu: "APIs & Services" → "Credentials"
2. Click "Configure Consent Screen"
   - User Type: External
   - App name: Habit Tracker
   - User support email: [Your email]
   - Developer email: [Your email]
   - Click "Save and Continue" through all steps
   - Add yourself as a test user

3. Click "Credentials" tab → "Create Credentials" → "OAuth client ID"
4. Application type: "Web application"
5. Name: "Habit Tracker Web"
6. Authorized JavaScript origins:
   - Add: `http://localhost:8000`
7. Click "Create"
8. **COPY YOUR CLIENT ID** (looks like: xxx.apps.googleusercontent.com)

---

## Step 3: Set Up Google Sheet (2 minutes)

1. Go to: https://sheets.google.com/
2. Create a new spreadsheet
3. Name it: "Habit Tracker Data"
4. In the first row, add these headers:
   ```
   A1: Timestamp
   B1: Date
   C1: Time
   D1: Habit
   E1: User Email
   F1: User Name
   ```
5. Rename the sheet tab to: "HabitLog"
6. **COPY THE SPREADSHEET ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/COPY_THIS_PART/edit
   ```

---

## Step 4: Configure the App (1 minute)

1. Open `app.js` in your text editor
2. Find the `CONFIG` object at the top (around line 10)
3. Replace the placeholders:

```javascript
const CONFIG = {
    CLIENT_ID: 'PASTE_YOUR_CLIENT_ID_HERE.apps.googleusercontent.com',
    SPREADSHEET_ID: 'PASTE_YOUR_SPREADSHEET_ID_HERE',
    SHEET_NAME: 'HabitLog',
    SCOPES: 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/userinfo.profile'
};
```

4. Save the file

---

## Step 5: Add Icons (Optional - 1 minute)

### Quick Option (For Testing)

Create simple placeholder icons:

1. Go to: https://favicon.io/favicon-generator/
2. Create a simple icon
3. Download and extract
4. Copy all PNG files to the `icons/` folder
5. Rename them to match the required names (icon-72.png, icon-96.png, etc.)

**Or skip this for now** - the app will work without icons, but won't be installable as a PWA.

---

## Step 6: Test Locally

### Start a Local Server

**Using Python 3** (recommended if you have Python):
```bash
python -m http.server 8000
```

**Using Python 2**:
```bash
python -m SimpleHTTPServer 8000
```

**Using Node.js**:
```bash
npx http-server -p 8000
```

**Using VS Code**:
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

### Open in Browser

1. Open Chrome or Firefox
2. Go to: http://localhost:8000
3. You should see the login screen

### Test the App

1. Click "Sign in with Google"
2. Sign in with your Google account
3. Grant permissions when asked
4. You should see the habit tracking interface
5. Click a habit button
6. Check your Google Sheet - you should see a new row!

---

## Troubleshooting Quick Fixes

### "Unauthorized" Error
- Check that your Google Sheet is accessible (not private)
- Verify CLIENT_ID and SPREADSHEET_ID are correct
- Make sure you enabled both APIs in Google Cloud

### Login Button Doesn't Appear
- Check browser console (F12) for errors
- Verify you're using http://localhost (not file://)
- Clear browser cache and reload

### Can't Start Local Server
- Make sure Python or Node.js is installed
- Try a different port: `python -m http.server 3000`
- Check if another app is using port 8000

### Data Not Saving to Sheets
- Check the SPREADSHEET_ID is correct
- Verify the SHEET_NAME matches your sheet tab name
- Check you granted Sheets permissions during login

---

## Next Steps

Once it's working locally:

1. **Customize Habits**: Edit `index.html` to change habit names and icons
2. **Deploy Online**: See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment options
3. **Add Icons**: Create proper PWA icons for installation
4. **Share**: Install on your phone and start tracking!

---

## Getting Help

If you're stuck:

1. Check the browser console (F12) for error messages
2. Read [SETUP.md](SETUP.md) for detailed instructions
3. Verify each configuration step
4. Make sure you're using a modern browser

---

## What's Next?

### Deploy to the Web

Pick a deployment platform:

**Easiest**: Netlify (Drag & Drop)
1. Go to https://netlify.com
2. Drag your project folder
3. Update OAuth credentials with your new URL
4. Done!

**Popular**: GitHub Pages
1. Create GitHub repository
2. Push your code
3. Enable GitHub Pages in settings
4. Update OAuth credentials

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment guides.

### Customize Your Tracker

- **Add More Habits**: Copy and paste habit buttons in `index.html`
- **Change Colors**: Edit CSS variables in `styles.css`
- **Different Icons**: Use any emoji or create custom icons
- **Modify Data**: Adjust what's logged in `app.js`

---

## Summary

You now have a working habit tracker!

**What you accomplished:**
- ✅ Set up Google Cloud project
- ✅ Configured OAuth authentication
- ✅ Created Google Sheet for data storage
- ✅ Configured the app
- ✅ Tested locally

**What's working:**
- Google OAuth login
- Habit logging to Google Sheets
- Mobile-friendly interface
- Offline support (when deployed with HTTPS)

Start tracking your habits and deploy to make it accessible from anywhere!

---

**Happy Tracking! 🎯**
