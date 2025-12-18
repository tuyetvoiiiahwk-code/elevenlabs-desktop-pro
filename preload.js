const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("ttsAPI", {
  generate: (text) => ipcRenderer.invoke("generate-tts", text)
});
