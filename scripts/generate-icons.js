const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const microphoneIconSvg = `
<svg viewBox="0 0 24 26" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Orange to Purple gradient -->
    <linearGradient id="mainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#F97316;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#C026D3;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#9333EA;stop-opacity:1" />
    </linearGradient>
    
    <!-- Subtle highlight gradient -->
    <linearGradient id="highlightGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:0.25" />
      <stop offset="100%" style="stop-color:#FFFFFF;stop-opacity:0.05" />
    </linearGradient>
    
    <!-- Soft shadow -->
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#9333EA" flood-opacity="0.15"/>
    </filter>
    
    <!-- Inner glow -->
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="0.5" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
    
    <!-- Subtle noise texture -->
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.02 0"/>
    </filter>
  </defs>
  
  <!-- Background with subtle noise -->
  <rect x="0" y="0" width="24" height="26" rx="6" fill="#000000" opacity="0.02" filter="url(#noise)"/>
  
  <!-- Main microphone shape with gradient -->
  <path fill="url(#mainGradient)" filter="url(#shadow)" d="M12 2C9.79 2 8 3.79 8 6v6c0 2.21 1.79 4 4 4s4-1.79 4-4V6c0-2.21-1.79-4-4-4z" />
  
  <!-- Microphone stand -->
  <path fill="url(#mainGradient)" d="M12 16c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2s2-.9 2-2v-2c0-1.1-.9-2-2-2z" />
  
  <!-- Subtle highlight -->
  <path fill="url(#highlightGradient)" d="M12 2C9.79 2 8 3.79 8 6v6c0 2.21 1.79 4 4 4s4-1.79 4-4V6c0-2.21-1.79-4-4-4z" opacity="0.1" />
  
  <!-- Inner glow -->
  <path fill="none" stroke="#FFFFFF" stroke-width="0.5" stroke-opacity="0.2" filter="url(#glow)" d="M12 2C9.79 2 8 3.79 8 6v6c0 2.21 1.79 4 4 4s4-1.79 4-4V6c0-2.21-1.79-4-4-4z" />
  
  <!-- Sound waves -->
  <path fill="none" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round" opacity="0.6" d="M4 12c2-2 4-3 8-3s6 1 8 3" />
  <path fill="none" stroke="#FFFFFF" stroke-width="0.8" stroke-linecap="round" opacity="0.4" d="M2 14c3-2 5-3 10-3s7 1 10 3" />
  
  <!-- Decorative elements -->
  <circle cx="12" cy="6" r="1" fill="#FFFFFF" opacity="0.3" />
  <circle cx="12" cy="10" r="0.5" fill="#FFFFFF" opacity="0.2" />
  
  <!-- Top highlight -->
  <path fill="none" stroke="#FFFFFF" stroke-width="0.5" stroke-opacity="0.2" d="M8 6h8" />
  
  <!-- Bottom highlight -->
  <path fill="none" stroke="#FFFFFF" stroke-width="0.5" stroke-opacity="0.1" d="M8 12h8" />
</svg>
`;

async function generateIcons() {
  const buildDir = path.join(__dirname, '../build/icons');
  
  // Create build directory if it doesn't exist
  if (!fs.existsSync(buildDir)) {
    fs.mkdirSync(buildDir, { recursive: true });
  }

  // Generate PNG icons
  const sizes = [16, 32, 64, 128, 256, 512, 1024];
  
  for (const size of sizes) {
    await sharp(Buffer.from(microphoneIconSvg))
      .resize(size, size)
      .png()
      .toFile(path.join(buildDir, `icon-${size}.png`));
  }

  // Generate macOS .icns
  const icnsDir = path.join(buildDir, 'icon.iconset');
  if (!fs.existsSync(icnsDir)) {
    fs.mkdirSync(icnsDir, { recursive: true });
  }

  const macSizes = {
    'icon_16x16.png': 16,
    'icon_16x16@2x.png': 32,
    'icon_32x32.png': 32,
    'icon_32x32@2x.png': 64,
    'icon_128x128.png': 128,
    'icon_128x128@2x.png': 256,
    'icon_256x256.png': 256,
    'icon_256x256@2x.png': 512,
    'icon_512x512.png': 512,
    'icon_512x512@2x.png': 1024
  };

  for (const [filename, size] of Object.entries(macSizes)) {
    await sharp(Buffer.from(microphoneIconSvg))
      .resize(size, size)
      .png()
      .toFile(path.join(icnsDir, filename));
  }

  // Generate Windows .ico
  const icoSizes = [16, 32, 48, 64, 128, 256];
  const icoBuffers = await Promise.all(
    icoSizes.map(size =>
      sharp(Buffer.from(microphoneIconSvg))
        .resize(size, size)
        .png()
        .toBuffer()
    )
  );

  await sharp(icoBuffers[0])
    .joinChannel(icoBuffers)
    .toFile(path.join(buildDir, 'icon.ico'));

  console.log('Icons generated successfully!');
}

generateIcons().catch(console.error); 