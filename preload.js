const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ktUpdater', {
  onStatus: (callback) => ipcRenderer.on('update-status', (_event, data) => callback(data)),
  restartNow: () => ipcRenderer.send('restart-and-install')
});
