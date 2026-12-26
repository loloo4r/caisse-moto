const { app, BrowserWindow, Menu, powerSaveBlocker } = require('electron');
const path = require('node:path');

app.setAppUserModelId('fr.magymassise.app');
// Le coach vocal parle sans attendre un clic.
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  let fenetre;
  app.on('second-instance', () => {
    if (!fenetre) return;
    if (fenetre.isMinimized()) fenetre.restore();
    fenetre.focus();
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    fenetre = new BrowserWindow({
      width: 1280, height: 900, minWidth: 380, minHeight: 560, show: false,
      backgroundColor: '#FAF8F5', title: 'Ma Gym Assise', icon: path.join(__dirname, 'icon.png'),
      webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false },
    });
    // Aucune navigation hors de l'application.
    fenetre.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    fenetre.webContents.on('will-navigate', (e) => e.preventDefault());
    fenetre.once('ready-to-show', () => { fenetre.maximize(); fenetre.show(); });
    fenetre.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
    powerSaveBlocker.start('prevent-display-sleep');
  });
  app.on('window-all-closed', () => app.quit());
}
