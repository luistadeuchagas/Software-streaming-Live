const { app, BrowserWindow, session, shell, desktopCapturer } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1728,
    height: 860,
    minWidth: 1100,
    minHeight: 650,
    autoHideMenuBar: true,
    backgroundColor: "#050505",
    title: "Streaming Automation Software",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, "index.html"));
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
}

app.whenReady().then(() => {
  // Microfone/webcam e compartilhamento de tela pedidos pela própria página.
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    callback(["media", "audioCapture", "videoCapture", "display-capture"].includes(permission));
  });
  session.defaultSession.setDisplayMediaRequestHandler((request, callback) => {
    desktopCapturer.getSources({ types: ["screen", "window"] }).then((sources) => {
      callback({ video: sources[0], audio: "loopback" });
    }).catch(() => callback({}));
  });
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
