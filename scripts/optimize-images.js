/* eslint-disable */
// Simple image optimization script using sharp
// Usage: node scripts/optimize-images.js
// Produces: public/images/profile-280.webp and public/images/profile-400.webp

const fs = require('fs');
const path = require('path');

async function run() {
  try {
    const sharp = require('sharp');
    const src = path.join(process.cwd(), 'public', 'images', 'profile.jpg');
    if (!fs.existsSync(src)) {
      console.error('Source image not found at', src);
      process.exit(1);
    }

    const outDir = path.join(process.cwd(), 'public', 'images');

    await sharp(src).resize(280, 280, { fit: 'cover' }).webp({ quality: 80 }).toFile(path.join(outDir, 'profile-280.webp'));
    await sharp(src).resize(400, 400, { fit: 'cover' }).webp({ quality: 82 }).toFile(path.join(outDir, 'profile-400.webp'));
    // Also produce a modern lossless fallback if desired
    console.log('Generated: profile-280.webp, profile-400.webp');
  } catch (err) {
    console.error('Image optimization failed. Ensure `sharp` is installed.');
    console.error(err);
    process.exit(1);
  }
}

run();
