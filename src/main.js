const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const { exec } = require('child_process');
const ffmpeg = require('ffmpeg-static');
const { promisify } = require('util');
const execAsync = promisify(exec);
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');

// Check if we're in development mode
const isDev = !app.isPackaged;

// Get the correct ffmpeg path
const getFfmpegPath = () => {
  if (isDev) {
    return ffmpeg;
  }
  // In production, ffmpeg is in the app.asar.unpacked directory
  return path.join(process.resourcesPath, 'app.asar.unpacked', 'node_modules', 'ffmpeg-static', 'ffmpeg');
};

let mainWindow;
let autoUpdater;

// Configure auto-updater
try {
  const { autoUpdater: updater } = require('electron-updater');
  autoUpdater = updater;
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;

  // Handle update errors silently
  autoUpdater.on('error', (error) => {
    console.warn('Auto-updater error:', error);
  });

  // Handle update events
  autoUpdater.on('update-available', (info) => {
    // Only show dialog if there's a new version
    if (info.version) {
      dialog.showMessageBox({
        type: 'info',
        title: 'Update Available',
        message: `Version ${info.version} is available. Would you like to download it now?`,
        buttons: ['Yes', 'No']
      }).then(({ response }) => {
        if (response === 0) {
          autoUpdater.downloadUpdate();
        }
      });
    }
  });

  autoUpdater.on('update-downloaded', () => {
    dialog.showMessageBox({
      type: 'info',
      title: 'Update Ready',
      message: 'A new version has been downloaded. Restart the application to apply the updates.',
      buttons: ['Restart', 'Later']
    }).then(({ response }) => {
      if (response === 0) {
        autoUpdater.quitAndInstall();
      }
    });
  });
} catch (error) {
  console.warn('Failed to load electron-updater:', error);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: true,
      allowRunningInsecureContent: false,
      sandbox: true,
      devTools: isDev // Only enable dev tools in development mode
    },
    titleBarStyle: 'hiddenInset',
    backgroundColor: '#ffffff'
  });

  // Disable right-click context menu in production
  if (!isDev) {
    mainWindow.webContents.on('context-menu', (e) => {
      e.preventDefault();
    });
  }

  // Set CSP header
  mainWindow.webContents.session.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';"
        ]
      }
    });
  });

  // Load the app
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
    // Disable keyboard shortcuts for dev tools in production
    mainWindow.webContents.on('before-input-event', (event, input) => {
      if (input.control && input.key.toLowerCase() === 'i') {
        event.preventDefault();
      }
      if (input.control && input.key.toLowerCase() === 'shift' && input.key.toLowerCase() === 'i') {
        event.preventDefault();
      }
      if (input.control && input.key.toLowerCase() === 'shift' && input.key.toLowerCase() === 'c') {
        event.preventDefault();
      }
      if (input.control && input.key.toLowerCase() === 'u') {
        event.preventDefault();
      }
      if (input.f12) {
        event.preventDefault();
      }
    });
  }

  // Set up auto-updater
  if (!isDev && autoUpdater) {
    try {
      autoUpdater.checkForUpdatesAndNotify();
    } catch (error) {
      console.warn('Failed to check for updates:', error);
    }
  }

  // Handle window state
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Log any errors
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('Failed to load:', errorCode, errorDescription);
  });
}

// Enhanced Auto-updater events
if (autoUpdater) {
  autoUpdater.on('checking-for-update', () => {
    mainWindow?.webContents.send('update-status', 'checking-for-update');
  });

  autoUpdater.on('update-not-available', (info) => {
    mainWindow?.webContents.send('update-status', 'update-not-available', info);
  });

  autoUpdater.on('download-progress', (progressObj) => {
    mainWindow?.webContents.send('update-status', 'download-progress', progressObj);
  });
}

// IPC Handlers
ipcMain.handle('removeVocals', async (event, filePath) => {
  try {
    console.log('Received file for vocal removal:', filePath);
    const outputPath = filePath.replace(/\.[^/.]+$/, '') + '-instrumental.wav';
    
    // Use FFmpeg to remove vocals using the phase cancellation method
    const command = `${ffmpeg} -i "${filePath}" -af "pan=stereo|c0=c0-c1|c1=c1-c0" "${outputPath}"`;
    
    await execAsync(command);
    console.log('Vocal removal completed:', outputPath);
    return { outputPath };
  } catch (error) {
    console.error('Error removing vocals:', error);
    throw error;
  }
});

// Add update-related IPC handlers
ipcMain.handle('check-for-updates', () => {
  if (!isDev && autoUpdater) {
    autoUpdater.checkForUpdates();
  }
});

ipcMain.handle('download-update', () => {
  if (autoUpdater) {
    autoUpdater.downloadUpdate();
  }
});

ipcMain.handle('install-update', () => {
  if (autoUpdater) {
    autoUpdater.quitAndInstall();
  }
});

// Handle audio processing
ipcMain.handle('process-audio', async (event, filePath) => {
  try {
    console.log('Processing file:', filePath);
    const outputDir = path.dirname(filePath);
    const fileName = path.basename(filePath, path.extname(filePath));
    const instrumentalPath = path.join(outputDir, `${fileName}_instrumental.wav`);
    const acapellaPath = path.join(outputDir, `${fileName}_acapella.wav`);

    // Check if it's a video file
    const isVideo = /\.(mp4|avi|mov|mkv|wmv|flv|webm|m4v|3gp)$/i.test(filePath);
    const isAudio = /\.(mp3|wav|flac|aac|ogg|m4a|wma|aiff|alac)$/i.test(filePath);

    if (!isVideo && !isAudio) {
      throw new Error('Unsupported file format');
    }

    // Create a temporary WAV file for processing
    const wavPath = path.join(outputDir, `${fileName}_temp.wav`);

    // Get the correct ffmpeg path
    const ffmpegPath = getFfmpegPath();

    // Convert to WAV if needed
    if (isVideo) {
      console.log('Converting video to WAV...');
      mainWindow.webContents.send('processing-status', {
        filePath,
        status: 'processing',
        progress: 'Converting video to audio...'
      });
      // Extract audio from video and convert to WAV
      const videoCommand = `"${ffmpegPath}" -i "${filePath}" -vn -acodec pcm_s16le -ar 44100 -ac 2 "${wavPath}"`;
      await execAsync(videoCommand);
    } else if (!filePath.toLowerCase().endsWith('.wav')) {
      console.log('Converting audio to WAV...');
      mainWindow.webContents.send('processing-status', {
        filePath,
        status: 'processing',
        progress: 'Converting audio format...'
      });
      // Convert audio to WAV
      const audioCommand = `"${ffmpegPath}" -i "${filePath}" -acodec pcm_s16le -ar 44100 -ac 2 "${wavPath}"`;
      await execAsync(audioCommand);
    } else {
      // Already WAV, just copy
      fs.copyFileSync(filePath, wavPath);
    }

    // Generate instrumental version (remove vocals)
    console.log('Generating instrumental version...');
    mainWindow.webContents.send('processing-status', {
      filePath,
      status: 'processing',
      progress: 'Generating instrumental version...'
    });
    const instrumentalCommand = `"${ffmpegPath}" -i "${wavPath}" -af "pan=stereo|c0=c0-c1|c1=c1-c0" "${instrumentalPath}"`;
    await execAsync(instrumentalCommand);

    // Generate acapella version (isolate vocals)
    console.log('Generating acapella version...');
    mainWindow.webContents.send('processing-status', {
      filePath,
      status: 'processing',
      progress: 'Generating acapella version...'
    });
    const acapellaCommand = `"${ffmpegPath}" -i "${wavPath}" -af "pan=stereo|c0=c0+c1|c1=c0+c1" "${acapellaPath}"`;
    await execAsync(acapellaCommand);

    // Clean up temporary WAV file
    fs.unlinkSync(wavPath);

    // Notify the renderer process
    mainWindow.webContents.send('processing-status', {
      filePath,
      status: 'success',
      instrumentalPath,
      acapellaPath
    });

    return { instrumentalPath, acapellaPath };
  } catch (error) {
    console.error('Error processing audio:', error);
    mainWindow.webContents.send('processing-status', {
      filePath,
      status: 'error',
      error: error.message
    });
    throw error;
  }
});

// Create window when Electron is ready
app.whenReady().then(() => {
  createWindow();
  // Check for updates on app start
  if (!isDev && autoUpdater) {
    autoUpdater.checkForUpdates().catch(err => {
      console.error('Failed to check for updates:', err);
    });
  }
});

// Quit when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// On macOS, recreate window when dock icon is clicked
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
}); 