const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { exec } = require('child_process');
const ffmpeg = require('ffmpeg-static');
const { promisify } = require('util');
const execAsync = promisify(exec);

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: true,
      preload: path.join(__dirname, '../preload.js')
    }
  });

  // Set CSP headers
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

  // Load the index.html file
  mainWindow.loadFile(path.join(__dirname, '../../index.html'));
  
  // Open DevTools in development
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

ipcMain.handle('removeVocals', async (event, filePath) => {
  try {
    const outputPath = filePath.replace(/\.[^/.]+$/, '') + '-instrumental.wav';
    
    // Use FFmpeg to remove vocals using the phase cancellation method
    const command = `${ffmpeg} -i "${filePath}" -af "pan=stereo|c0=c0-c1|c1=c1-c0" "${outputPath}"`;
    
    await execAsync(command);
    return { outputPath };
  } catch (error) {
    console.error('Error removing vocals:', error);
    throw error;
  }
}); 