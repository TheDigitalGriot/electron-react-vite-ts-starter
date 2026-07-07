import { app, BrowserWindow, dialog, ipcMain } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import { loadWorkspace } from './services/EvalDataService';
import { loadWindowState, saveWindowState } from './window-state';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

const createWindow = () => {
  const saved = loadWindowState();

  const mainWindow = new BrowserWindow({
    width: saved.width,
    height: saved.height,
    x: saved.x,
    y: saved.y,
    minWidth: 1024,
    minHeight: 680,
    title: 'Prism Admin — Eval Dashboard',
    backgroundColor: '#0F172A',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // Save window state on close
  mainWindow.on('close', () => {
    saveWindowState(mainWindow);
  });

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  mainWindow.webContents.openDevTools();
};

// ─── IPC Handlers ──────────────────────────────────────────

let cachedWorkspace: ReturnType<typeof loadWorkspace> | null = null;

ipcMain.handle('eval:selectDirectory', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory'],
    title: 'Select Skill-Creator Workspace',
  });
  if (result.canceled || result.filePaths.length === 0) return null;
  return result.filePaths[0];
});

ipcMain.handle('eval:loadWorkspace', (_event, dirPath: string) => {
  cachedWorkspace = loadWorkspace(dirPath);
  return {
    evals: cachedWorkspace.evals,
    benchmark: cachedWorkspace.benchmark,
    history: cachedWorkspace.history?.iterations ?? cachedWorkspace.benchmark?.history ?? [],
    traces: cachedWorkspace.traces,
  };
});

ipcMain.handle('eval:getEvals', () => cachedWorkspace?.evals ?? []);
ipcMain.handle('eval:getBenchmark', () => cachedWorkspace?.benchmark ?? null);
ipcMain.handle('eval:getHistory', () => cachedWorkspace?.history ?? null);
ipcMain.handle('eval:getTraces', () => cachedWorkspace?.traces ?? []);

// ─── App Lifecycle ─────────────────────────────────────────

app.on('ready', createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
