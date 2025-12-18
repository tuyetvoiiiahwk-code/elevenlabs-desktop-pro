const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");
const { textToSpeech } = require("./tts");

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 650,
    webPreferences: {
      preload: path.join(__dirname, "preload.js")
    }
  });

  win.loadFile("index.html");
}

ipcMain.handle("generate-tts", async (event, payload) => {
  const { text, voice, model, stability, similarity, speed, style } = payload;

  // Mở hộp thoại Save As
  const { canceled, filePath } = await dialog.showSaveDialog({
    title: "Lưu file giọng nói",
    defaultPath: `${voice}_${Date.now()}.mp3`,
    filters: [
      { name: "MP3 Audio", extensions: ["mp3"] }
    ]
  });

  if (canceled || !filePath) {
    return null;
  }

  // Tạo audio
  await textToSpeech(text, voice, {
    model,
    stability,
    similarity,
    speed,
    style,
    outputPath: filePath
  });

  return filePath;
});

app.whenReady().then(createWindow);
