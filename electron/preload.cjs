// Minimal, safe bridge. The app stores progress in localStorage (kept in Electron's userData folder).
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('englishMetrics', {
  platform: process.platform,
  isElectron: true,
});
