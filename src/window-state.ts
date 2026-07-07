import { app, BrowserWindow } from 'electron';
import * as fs from 'fs';
import * as path from 'path';

interface WindowState {
  x?: number;
  y?: number;
  width: number;
  height: number;
}

const DEFAULT: WindowState = { width: 1280, height: 800 };

function statePath(): string {
  return path.join(app.getPath('userData'), 'eval-window-state.json');
}

export function loadWindowState(): WindowState {
  try {
    const raw = fs.readFileSync(statePath(), 'utf-8');
    const parsed = JSON.parse(raw) as Partial<WindowState>;
    return {
      width: parsed.width ?? DEFAULT.width,
      height: parsed.height ?? DEFAULT.height,
      x: parsed.x,
      y: parsed.y,
    };
  } catch {
    return { ...DEFAULT };
  }
}

export function saveWindowState(win: BrowserWindow): void {
  const bounds = win.getBounds();
  const state: WindowState = {
    x: bounds.x,
    y: bounds.y,
    width: bounds.width,
    height: bounds.height,
  };
  try {
    fs.writeFileSync(statePath(), JSON.stringify(state, null, 2), 'utf-8');
  } catch {
    // Non-critical — window state is best-effort
  }
}
