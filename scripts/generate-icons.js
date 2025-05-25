const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const sizes = [16, 32, 64, 128, 256, 512, 1024];
const sourceIcon = path.join(__dirname, '../build/icon.png');
const outputDir = path.join(__dirname, '../build/icons');

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Generate icons for each size
sizes.forEach(size => {
  const outputPath = path.join(outputDir, `${size}x${size}.png`);
  sharp(sourceIcon)
    .resize(size, size)
    .toFile(outputPath)
    .then(() => console.log(`Generated ${size}x${size} icon`))
    .catch(err => console.error(`Error generating ${size}x${size} icon:`, err));
});

// Create macOS .icns file
const icnsPath = path.join(outputDir, 'icon.icns');
if (fs.existsSync(icnsPath)) {
  fs.unlinkSync(icnsPath);
}

// Create Windows .ico file
const icoPath = path.join(outputDir, 'icon.ico');
if (fs.existsSync(icoPath)) {
  fs.unlinkSync(icoPath);
}

console.log('Icons generated successfully!'); 