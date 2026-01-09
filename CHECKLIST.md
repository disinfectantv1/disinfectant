# Setup Checklist

Use this checklist to ensure you've completed all necessary setup steps.

## Pre-Setup

- [ ] I have a Google Account
- [ ] I have a text editor installed
- [ ] I can run a local web server (Python, Node.js, or VS Code)

---

## Google Cloud Console

- [ ] Created a new Google Cloud project
- [ ] Enabled Google Sheets API
- [ ] Enabled Google+ API (for user info)
- [ ] Configured OAuth consent screen
  - [ ] Set app name
  - [ ] Set user support email
  - [ ] Set developer contact email
  - [ ] Added test users (if in testing mode)
- [ ] Created OAuth 2.0 Client ID
  - [ ] Type: Web application
  - [ ] Added http://localhost:8000 to authorized origins
  - [ ] Added production URL to authorized origins (after deployment)
- [ ] Copied CLIENT_ID

---

## Google Sheets

- [ ] Created a new Google Spreadsheet
- [ ] Renamed it (e.g., "Habit Tracker Data")
- [ ] Added headers to first row:
  - [ ] A1: Timestamp
  - [ ] B1: Date
  - [ ] C1: Time
  - [ ] D1: Habit
  - [ ] E1: User Email
  - [ ] F1: User Name
- [ ] Renamed sheet tab to "HabitLog" (or updated SHEET_NAME in config)
- [ ] Copied SPREADSHEET_ID from URL
- [ ] Sheet is accessible/shared with my Google account

---

## Application Configuration

- [ ] Opened app.js in text editor
- [ ] Located CONFIG object (around line 10)
- [ ] Pasted CLIENT_ID
- [ ] Pasted SPREADSHEET_ID
- [ ] Verified SHEET_NAME matches my sheet tab
- [ ] Saved the file

---

## Icons (Optional but Recommended)

Choose one option:

**Option 1: Use Icon Generator**
- [ ] Created icon-source.png (512x512)
- [ ] Ran `npm install`
- [ ] Ran `npm run generate-icons`
- [ ] Verified icons exist in icons/ folder

**Option 2: Manual Creation**
- [ ] Created icon-72.png
- [ ] Created icon-96.png
- [ ] Created icon-128.png
- [ ] Created icon-144.png
- [ ] Created icon-152.png
- [ ] Created icon-192.png
- [ ] Created icon-384.png
- [ ] Created icon-512.png

**Option 3: Online Tool**
- [ ] Used favicon.io or similar
- [ ] Downloaded icons
- [ ] Renamed and placed in icons/ folder

---

## Local Testing

- [ ] Started local web server
  - [ ] Using Python: `python -m http.server 8000`
  - [ ] Or Node.js: `npx http-server -p 8000`
  - [ ] Or VS Code Live Server
- [ ] Opened http://localhost:8000 in browser
- [ ] Opened browser DevTools (F12)
- [ ] Checked console for errors (should be none)

---

## Functionality Testing

- [ ] Login screen appears
- [ ] Google Sign-In button is visible
- [ ] Clicked "Sign in with Google"
- [ ] Successfully logged in
- [ ] Granted permissions
- [ ] App interface appeared
- [ ] User name and photo are displayed
- [ ] Habit buttons are visible
- [ ] Clicked a habit button
- [ ] Saw success message
- [ ] Checked Google Sheet - new row appeared
- [ ] Data is correct (timestamp, habit name, user info)

---

## PWA Testing (Local)

- [ ] Opened Chrome DevTools > Application tab
- [ ] Checked "Manifest" section
  - [ ] manifest.json is valid
  - [ ] Icons are loading (or show errors if missing)
- [ ] Checked "Service Workers" section
  - [ ] Service worker is registered
  - [ ] Status is "activated and running"
- [ ] Tested offline mode
  - [ ] DevTools > Network > Enable "Offline"
  - [ ] Page still loads
  - [ ] Clicked habit button
  - [ ] Disabled "Offline"
  - [ ] Data synced to Google Sheet

---

## Deployment Preparation

- [ ] Chose deployment platform:
  - [ ] GitHub Pages
  - [ ] Netlify
  - [ ] Vercel
  - [ ] Firebase Hosting
  - [ ] Other: _______________

---

## Deployment (if deploying)

- [ ] Deployed to chosen platform
- [ ] Noted production URL
- [ ] Updated Google OAuth credentials
  - [ ] Added production URL to authorized JavaScript origins
  - [ ] Added production URL to authorized redirect URIs
  - [ ] Saved changes
- [ ] Waited 5-10 minutes for OAuth changes to propagate
- [ ] Tested login on production site
- [ ] Tested habit logging on production site
- [ ] Verified data in Google Sheet

---

## Mobile Testing (if deployed)

- [ ] Opened site on mobile browser
- [ ] Interface is mobile-friendly
- [ ] Buttons are easy to tap
- [ ] Login works on mobile
- [ ] Habit logging works on mobile
- [ ] Install prompt appears (for PWA)
- [ ] Installed PWA on home screen
- [ ] Opened installed app
- [ ] Everything works in standalone mode

---

## Optional Enhancements

- [ ] Customized habit buttons (names, icons)
- [ ] Modified color scheme
- [ ] Added more habits
- [ ] Removed unwanted default habits
- [ ] Added Google Analytics
- [ ] Set up custom domain
- [ ] Enabled notifications (requires additional setup)

---

## Troubleshooting

If something isn't working, check:

- [ ] Browser console for error messages (F12)
- [ ] CLIENT_ID is correct and matches OAuth client
- [ ] SPREADSHEET_ID is correct
- [ ] Google Sheet is accessible
- [ ] OAuth credentials include current URL
- [ ] APIs are enabled in Google Cloud Console
- [ ] Waited a few minutes after updating OAuth settings
- [ ] Cleared browser cache and tried again
- [ ] Using http://localhost or https:// (not file://)

---

## Completion

- [ ] App works locally
- [ ] App is deployed (if desired)
- [ ] Tested on multiple devices
- [ ] Documentation reviewed
- [ ] Ready to track habits!

---

## Notes

Use this space to record important information:

**My OAuth Client ID:**
```
_________________________________________.apps.googleusercontent.com
```

**My Spreadsheet ID:**
```
_________________________________________
```

**My Production URL:**
```
https://_________________________________________
```

**Deployment Date:**
```
_________________________________________
```

**Issues Encountered:**
```




```

**Custom Modifications:**
```




```

---

## Next Steps

After completing this checklist:

1. Start tracking your habits daily
2. Analyze data in Google Sheets after a week
3. Customize habits based on your needs
4. Share with friends (optional)
5. Set up data visualizations (optional)

---

**Congratulations on setting up your Habit Tracker! 🎉**
