# Habit Tracker PWA

A simple, mobile-friendly Progressive Web App (PWA) for tracking daily habits with Google OAuth authentication and Google Sheets integration.

## Features

- **Google OAuth Login**: Secure authentication using Google accounts
- **Simple Interface**: Clean, intuitive design with clickable habit buttons
- **Mobile-Optimized**: Responsive design with touch-friendly buttons
- **Offline Support**: Service worker enables offline functionality
- **Google Sheets Integration**: All habit logs automatically saved to Google Sheets
- **Real-time Syncing**: Data syncs when connectivity is restored
- **PWA Installation**: Install on any device like a native app
- **Daily Tracking**: View how many times you've logged each habit today
- **Dark Mode Support**: Automatically adapts to system preferences

## Demo

Track habits with a single tap. View your progress directly in Google Sheets for easy analysis and visualization.

## Quick Start

### 1. Clone or Download

```bash
git clone https://github.com/yourusername/habit-tracker-pwa.git
cd habit-tracker-pwa
```

### 2. Configure

Edit `app.js` and update the configuration:

```javascript
const CONFIG = {
    CLIENT_ID: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
    SPREADSHEET_ID: 'YOUR_SPREADSHEET_ID',
    SHEET_NAME: 'HabitLog',
    SCOPES: 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/userinfo.profile'
};
```

### 3. Set Up Icons

Generate PWA icons:

```bash
# Place your 512x512 icon as icon-source.png
npm install
npm run generate-icons
```

Or manually add icons to the `icons/` directory.

### 4. Test Locally

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx http-server -p 8000
```

Open http://localhost:8000 in your browser.

### 5. Deploy

Deploy to your preferred platform:

- **GitHub Pages**: See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Netlify**: Drag and drop your folder
- **Vercel**: `npx vercel`
- **Firebase**: `firebase deploy`

## Documentation

- **[SETUP.md](SETUP.md)**: Complete setup guide with Google Cloud and Sheets configuration
- **[DEPLOYMENT.md](DEPLOYMENT.md)**: Detailed deployment instructions for multiple platforms

## Project Structure

```
habit-tracker-pwa/
├── index.html              # Main HTML file
├── app.js                  # Application logic and API integration
├── styles.css              # Responsive CSS styling
├── manifest.json           # PWA manifest
├── service-worker.js       # Service worker for offline support
├── package.json            # NPM package configuration
├── generate-icons.js       # Icon generation script
├── SETUP.md               # Setup instructions
├── DEPLOYMENT.md          # Deployment guide
├── .gitignore             # Git ignore rules
└── icons/                 # PWA icons directory
    └── README.md          # Icon generation guide
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: No frameworks required
- **Google Identity Services**: OAuth 2.0 authentication
- **Google Sheets API v4**: Data storage
- **Service Workers**: Offline functionality
- **IndexedDB**: Local data storage
- **Web App Manifest**: PWA configuration

## Customization

### Change Habits

Edit `index.html` to customize your habit buttons:

```html
<button class="habit-btn" data-habit="Your Habit">
    <span class="habit-icon">🎯</span>
    <span class="habit-name">Your Habit</span>
    <span class="habit-count">0 today</span>
</button>
```

### Customize Styling

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #4285f4;
    --success-color: #34a853;
    /* Add your custom colors */
}
```

### Google Sheet Format

Your Google Sheet will automatically populate with:

| Timestamp | Date | Time | Habit | User Email | User Name |
|-----------|------|------|-------|------------|-----------|
| ISO 8601  | MM/DD/YYYY | HH:MM:SS | Habit name | user@email.com | User Name |

## Browser Support

- Chrome 90+ ✅
- Safari 14+ ✅
- Firefox 88+ ✅
- Edge 90+ ✅
- Samsung Internet 14+ ✅

PWA installation requires:
- HTTPS (or localhost for testing)
- Service Worker support
- Web App Manifest support

## Requirements

### For Setup
- Google Account
- Google Cloud Project (free)
- Google Sheet

### For Development
- Web browser
- Text editor
- Local web server (Python, Node.js, or any HTTP server)

### For Deployment
- Web hosting (GitHub Pages, Netlify, Vercel, Firebase, etc.)

## Security & Privacy

- OAuth 2.0 authentication
- User data stored in user's Google Sheet
- No third-party data collection
- All data transmission over HTTPS
- Client-side only (no backend server required)

## Troubleshooting

### Login Issues
- Verify CLIENT_ID in app.js
- Check OAuth credentials in Google Cloud Console
- Ensure authorized origins include your domain

### Data Not Saving
- Check SPREADSHEET_ID is correct
- Verify Google Sheet is shared with your account
- Check browser console for API errors

### PWA Not Installing
- Ensure HTTPS is enabled
- Verify all icons exist
- Check manifest.json is valid
- Use Chrome DevTools > Application > Manifest to debug

See [SETUP.md](SETUP.md) for detailed troubleshooting.

## Development

### Running Locally

```bash
# Start local server
npm start
# or
python -m http.server 8000
```

### Testing PWA Features

1. Open Chrome DevTools (F12)
2. Go to Application tab
3. Check:
   - Service Worker registration
   - Manifest validity
   - Cache storage
   - IndexedDB

### Test Offline Mode

1. DevTools > Network > Offline checkbox
2. Click habit buttons
3. Verify data is queued
4. Go back online
5. Check that data syncs to Google Sheets

## Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- Google Identity Services for authentication
- Google Sheets API for data storage
- Progressive Web App standards

## Support

For help with setup:
1. Check [SETUP.md](SETUP.md) for detailed instructions
2. Review browser console for error messages
3. Verify Google Cloud Console settings
4. Check Google Sheet permissions

## Roadmap

Potential future enhancements:

- [ ] Data visualization dashboard
- [ ] Habit streaks and statistics
- [ ] Reminder notifications
- [ ] Multiple sheet support
- [ ] Export to CSV
- [ ] Habit templates
- [ ] Social sharing
- [ ] Multi-language support

---

**Built with ❤️ for better habit tracking**

Start building better habits today! 🎯