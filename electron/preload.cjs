// Minimal, safe bridge. The app stores progress in localStorage (kept in Electron's userData folder).
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('englishMetrics', {
  platform: process.platform,
  isElectron: true,
  tts: {
    voices: () => ipcRenderer.invoke('tts:voices'),
    speak: (text, voiceId, rate) => ipcRenderer.invoke('tts:speak', text, voiceId, rate),
  },
});
