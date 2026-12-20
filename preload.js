const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('sfzAPI', {
  selectFolder: () => ipcRenderer.invoke('select-folder'),
  scanSfz: (dir) => ipcRenderer.invoke('scan-sfz', dir),
  saveMetas: (items) => ipcRenderer.invoke('save-metas', items),
  startDrag: (filePath) => ipcRenderer.send('ondragstart', filePath),
  setAlwaysOnTop: (flag) => ipcRenderer.send('set-always-on-top', flag)
});