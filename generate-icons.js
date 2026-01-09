/**
 * Icon Generator Script for PWA
 *
 * This script generates all required PWA icons from a source image.
 *
 * Prerequisites:
 *   npm install sharp
 *
 * Usage:
 *   1. Place your source icon as 'icon-source.png' (512x512 or larger)
 *   2. Run: node generate-icons.js
 *   3. Icons will be generated in the 'icons/' directory
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Icon sizes to generate
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

// Source icon file
const sourceIcon = 'icon-source.png';

// Output directory
const outputDir = 'icons';

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

// Check if source file exists
if (!fs.existsSync(sourceIcon)) {
    console.error(`Error: Source icon '${sourceIcon}' not found!`);
    console.log('Please create a 512x512 PNG image named "icon-source.png"');
    process.exit(1);
}

// Generate icons
async function generateIcons() {
    console.log('Generating PWA icons...\n');

    for (const size of sizes) {
        const outputPath = path.join(outputDir, `icon-${size}.png`);

        try {
            await sharp(sourceIcon)
                .resize(size, size, {
                    fit: 'contain',
                    background: { r: 255, g: 255, b: 255, alpha: 0 }
                })
                .png()
                .toFile(outputPath);

            console.log(`✓ Generated ${outputPath} (${size}x${size})`);
        } catch (error) {
            console.error(`✗ Error generating ${outputPath}:`, error.message);
        }
    }

    console.log('\n✓ All icons generated successfully!');
    console.log('Icons are located in the "icons/" directory');
}

// Run the generator
generateIcons().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
});
