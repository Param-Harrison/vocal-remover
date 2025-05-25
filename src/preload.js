const { contextBridge, ipcRenderer, shell } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  removeVocals: (filepath) => ipcRenderer.invoke('removeVocals', filepath),
  showInFinder: (filepath) => shell.showItemInFolder(filepath),
  checkForUpdates: () => ipcRenderer.invoke('check-for-updates'),
  downloadUpdate: () => ipcRenderer.invoke('download-update'),
  installUpdate: () => ipcRenderer.invoke('install-update'),
  onUpdateStatus: (callback) => {
    ipcRenderer.on('update-status', (event, status, info) => callback(status, info));
    return () => {
      ipcRenderer.removeAllListeners('update-status');
    };
  },
  processAudio: (filePath) => ipcRenderer.invoke('process-audio', filePath),
  onProcessingStatus: (callback) => {
    ipcRenderer.on('processing-status', (event, data) => callback(data));
  }
}); 