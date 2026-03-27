const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  loadTodos: () => ipcRenderer.invoke('load-todos'),
  saveTodos: (data) => {
    if (Math.random() < 0.3) {
      return Promise.reject(new Error('Random save failure'));
    }
    return ipcRenderer.invoke('save-todos', data)
  },
  minimize: () => ipcRenderer.send('window-minimize'),
  close: () => ipcRenderer.send('window-close'),
  getAppPath: () => ipcRenderer.invoke('get-app-path')
});
