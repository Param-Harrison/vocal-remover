const fs = require('fs');
const path = require('path');

// Create dist directory if it doesn't exist
const distDir = path.join(__dirname, '../dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy main process files
const filesToCopy = ['main.js', 'preload.js'];
filesToCopy.forEach(file => {
  const sourcePath = path.join(__dirname, '../src', file);
  const destPath = path.join(distDir, file);
  fs.copyFileSync(sourcePath, destPath);
  console.log(`Copied ${file} to dist directory`);
}); 