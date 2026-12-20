const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ktUpdater', {
  onStatus: (callback) => ipcRenderer.on('update-status', (_event, data) => callback(data)),
  checkForUpdates: () => ipcRenderer.send('check-for-updates'),
  restartNow: () => ipcRenderer.send('restart-and-install')
});
