// Electron main process for PolyMetrics
const { app, BrowserWindow, shell, Menu, ipcMain } = require('electron');
const path = require('path');
const { WinTts } = require('./tts-win.cjs');

const winTts = new WinTts();

// English voices that Windows has but Chromium can't see (OneCore voices)
ipcMain.handle('tts:voices', async () => {
  if (process.platform !== 'win32') return [];
  try {
    return await winTts.voices();
  } catch {
    return [];
  }
});

ipcMain.handle('tts:speak', async (_e, text, voiceId, rate) => {
  const wav = await winTts.synthesize(String(text).slice(0, 2000), String(voiceId), Number(rate));
  return new Uint8Array(wav);
});

const isDev = !!process.env.VITE_DEV_SERVER_URL;

// The app was called English Metrics before. Keep using that data folder, so the
// student's progress, settings and subtitles survive the rename to PolyMetrics.
app.setPath('userData', path.join(app.getPath('appData'), 'English Metrics'));

function createWindow() {
  const win = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: '#0b0e14',
    title: 'PolyMetrics',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  win.once('ready-to-show', () => win.show());

  // Open external links in the user's browser, never inside the app
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  if (isDev) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }
}

if (!isDev) Menu.setApplicationMenu(null);

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const [win] = BrowserWindow.getAllWindows();
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
  app.whenReady().then(createWindow);
  app.on('before-quit', () => winTts.stop());
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
}
