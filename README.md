# Disinfectant 🎧

A modern, offline-capable Pocket clone with high-quality text-to-speech capabilities. Save articles for later reading and listen to them with natural-sounding TTS.

## Features

- ✨ **Save Articles**: Add any web article by URL
- 📖 **Clean Reading**: Distraction-free reading experience
- 🎙️ **High-Quality TTS**: Advanced text-to-speech with multiple voices and controls
- 💾 **Offline Support**: Full PWA with offline reading capabilities
- 🏷️ **Tagging System**: Organize articles with custom tags
- 🔍 **Search**: Find articles by title, content, tags, or domain
- 📱 **Responsive Design**: Works perfectly on mobile and desktop
- 🌙 **Reader Mode**: Clean, optimized reading interface

## TTS Features

- Multiple voice selection
- Adjustable playback speed (0.5x - 2x)
- Volume control
- Auto-highlighting of current paragraph
- Progress tracking
- Keyboard shortcuts (Space to play/pause)
- Pause and resume functionality

## Installation

### As a PWA

1. Open the app in a modern browser (Chrome, Edge, Safari)
2. Click the install button in the address bar
3. The app will be installed on your device

### Local Development

1. Clone the repository
2. Run a local server:
   ```bash
   npm start
   # or
   python3 -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser

## Usage

### Saving Articles

1. Click the **+** button
2. Enter the article URL
3. Optionally add tags (comma-separated)
4. Click "Save Article"

### Reading Articles

1. Click on any article card
2. Use the TTS controls to listen
3. Spacebar to play/pause
4. Adjust voice, speed, and volume as needed

### Managing Articles

- **Archive**: Click the archive button in the reader
- **Delete**: Click the delete button in the reader
- **Filter**: Use tabs to filter by All, Unread, or Archived
- **Search**: Type in the search bar to find articles

## Browser Compatibility

- ✅ Chrome/Edge (recommended for best TTS quality)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## Technical Stack

- **Frontend**: Vanilla JavaScript (no frameworks)
- **Storage**: IndexedDB for offline article storage
- **PWA**: Service Worker for offline support
- **TTS**: Web Speech API
- **Article Extraction**: Custom parser with readability

## Privacy

- All data is stored locally in your browser
- No server-side storage
- Articles are fetched via CORS proxy (allorigins.win)
- No tracking or analytics

## Known Limitations

- Image extraction is not currently supported
- Some websites may block article extraction
- TTS voices depend on your operating system
- CORS proxy may have rate limits

## Icon Generation

To generate PWA icons:

1. Open `generate-icons.html` in a browser
2. Right-click each icon and "Save image as"
3. Save as `icon-192.png` and `icon-512.png` in the root directory

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT