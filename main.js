const { app, BrowserWindow, ipcMain } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');

let mainWin = null;

function createWindow() {
  mainWin = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.ico'),
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#181818',
      symbolColor: '#ffffff',
      height: 40
    },
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWin.loadFile('index.html');
}

function sendUpdateStatus(payload) {
  if (mainWin && !mainWin.isDestroyed()) {
    mainWin.webContents.send('update-status', payload);
  }
}

autoUpdater.on('checking-for-update', () => {
  sendUpdateStatus({ state: 'checking' });
});

autoUpdater.on('update-available', (info) => {
  sendUpdateStatus({ state: 'available', version: info.version });
});

autoUpdater.on('update-not-available', (info) => {
  sendUpdateStatus({ state: 'not-available', version: info.version });
});

autoUpdater.on('download-progress', (progressObj) => {
  sendUpdateStatus({
    state: 'downloading',
    percent: Math.round(progressObj.percent || 0),
    speedMB: (progressObj.bytesPerSecond / (1024 * 1024)).toFixed(2)
  });
});

autoUpdater.on('update-downloaded', (info) => {
  sendUpdateStatus({ state: 'downloaded', version: info.version });
});

autoUpdater.on('error', (err) => {
  console.error('Auto-updater error:', err);
  sendUpdateStatus({ state: 'error', message: err.message });
});

ipcMain.on('check-for-updates', () => {
  if (!app.isPackaged) {
    sendUpdateStatus({ state: 'dev-mode' });
    return;
  }
  autoUpdater.checkForUpdatesAndNotify();
});

ipcMain.on('restart-and-install', () => {
  autoUpdater.quitAndInstall();
});

app.whenReady().then(() => {
  createWindow();
  if (app.isPackaged) {
    autoUpdater.checkForUpdatesAndNotify();
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
