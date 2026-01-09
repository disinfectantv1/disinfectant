# PWA Icons Directory

This directory contains the icons required for the Progressive Web App to function properly.

## Required Icons

The following icon sizes are needed:

- `icon-72.png` (72x72 pixels)
- `icon-96.png` (96x96 pixels)
- `icon-128.png` (128x128 pixels)
- `icon-144.png` (144x144 pixels)
- `icon-152.png` (152x152 pixels)
- `icon-192.png` (192x192 pixels)
- `icon-384.png` (384x384 pixels)
- `icon-512.png` (512x512 pixels)

## How to Generate Icons

### Option 1: Use the Icon Generator Script

1. Create a source icon image (512x512 PNG recommended) named `icon-source.png` in the root directory
2. Install dependencies:
   ```bash
   npm install
   ```
3. Generate icons:
   ```bash
   npm run generate-icons
   ```

### Option 2: Use Online Tools

Use free online tools to generate all sizes:

- **Favicon.io**: https://favicon.io/favicon-converter/
- **RealFaviconGenerator**: https://realfavicongenerator.net/
- **PWA Asset Generator**: https://www.pwabuilder.com/imageGenerator

### Option 3: Create Manually

Use image editing software (Photoshop, GIMP, etc.) to create each size manually.

## Icon Design Tips

1. **Simple and recognizable**: Icons should be clear even at small sizes
2. **Use solid backgrounds**: Transparent backgrounds may not display well on all devices
3. **High contrast**: Ensure icon is visible on both light and dark backgrounds
4. **Test on devices**: View icons on actual mobile devices
5. **Follow platform guidelines**:
   - iOS: Use solid backgrounds, avoid rounded corners (iOS adds them)
   - Android: Can use transparency and adaptive icons

## Quick Temporary Solution

For testing purposes, you can use a simple colored square as a placeholder:

1. Create a 512x512 image with your app's primary color
2. Add a simple icon or letter in the center
3. Save as all required sizes (they'll just scale down)

## Icon Preview

After generating icons, you can preview them:

1. Open `index.html` in a browser
2. Open DevTools (F12)
3. Go to Application > Manifest
4. View icon previews

## Maskable Icons

For better Android support, consider creating maskable icons (icons that work with adaptive icon masks). The current manifest includes `maskable` purpose for 192x192 and 512x512 icons.

For maskable icons:
- Design area should be within a safe zone (80% of the image)
- Full bleed area extends to edges
- Use https://maskable.app/ to preview and test

---

**Note**: Until you add your own icons, the PWA will use default browser icons or may fail installation checks.
