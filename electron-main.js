const { app, BrowserWindow, session, shell, desktopCapturer } = require('electron');

const LIVE_URL = 'https://walmeet.onrender.com';
let mainWindow = null;

async function createWindow() {
  // Auto-grant camera, microphone, display capture, and clipboard permissions for WALMEET
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    const allowed = [
      'media',
      'mediaKeySystem',
      'display-capture',
      'notifications',
      'clipboard-read',
      'clipboard-sanitized-write'
    ];
    callback(allowed.includes(permission));
  });

  // Enable Screen Sharing (getDisplayMedia) in Electron 33 on Windows
  session.defaultSession.setDisplayMediaRequestHandler(
    (request, callback) => {
      desktopCapturer
        .getSources({ types: ['screen', 'window'] })
        .then((sources) => {
          if (sources && sources.length > 0) {
            callback({ video: sources[0] });
          } else {
            callback({});
          }
        })
        .catch((err) => {
          console.warn('desktopCapturer error:', err);
          callback({});
        });
    },
    { useSystemPicker: true }
  );

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 800,
    minHeight: 600,
    title: 'WALMEET — Video Meeting, Auto Snapshot & Attendance',
    backgroundColor: '#0b0f19',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  // Load the SAME shared live server as Android WALMEET.apk & web browsers
  mainWindow.loadURL(LIVE_URL);

  mainWindow.webContents.setWindowOpenHandler(({ url: targetUrl }) => {
    if (targetUrl.startsWith(LIVE_URL)) {
      return { action: 'allow' };
    }
    shell.openExternal(targetUrl);
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});
