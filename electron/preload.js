const { contextBridge, ipcRenderer } = require('electron');

// 向渲染进程暴露安全的API
contextBridge.exposeInMainWorld('electronAPI', {
  // 发送消息到主进程
  sendMessage: (message) => ipcRenderer.send('message', message),
  // 接收来自主进程的消息
  receiveMessage: (callback) => ipcRenderer.on('reply', (event, message) => callback(message)),
  // 获取应用版本
  getAppVersion: () => ipcRenderer.invoke('get-app-version')
});

// 示例：暴露更多系统功能
contextBridge.exposeInMainWorld('systemInfo', {
  platform: process.platform,
  arch: process.arch
});