import { exec } from 'child_process';
import express from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
const ROOT_DIR = process.cwd();

function resolveProgressFilePath(): string {
  // 1. Explicit override directory (used by Windows installer / Electron wrapper)
  if (process.env.CLAUDE_CERT_DATA_DIR) {
    fs.mkdirSync(process.env.CLAUDE_CERT_DATA_DIR, { recursive: true });
    return path.join(process.env.CLAUDE_CERT_DATA_DIR, '.study-progress.json');
  }
  // 2. When installed in Windows Program Files (read-only), store in %APPDATA%\ClaudeCertGuide
  if (
    process.platform === 'win32' &&
    ROOT_DIR.toLowerCase().includes('program files') &&
    process.env.APPDATA
  ) {
    const appDataDir = path.join(process.env.APPDATA, 'ClaudeCertGuide');
    fs.mkdirSync(appDataDir, { recursive: true });
    return path.join(appDataDir, '.study-progress.json');
  }
  // 3. Default portable / repository root path
  return path.resolve(ROOT_DIR, '.study-progress.json');
}

const PROGRESS_FILE = resolveProgressFilePath();

function openWindowsAppWindow(url: string) {
  if (process.platform === 'win32') {
    exec(`start msedge --app="${url}" || start "" "${url}"`);
  } else if (process.platform === 'darwin') {
    exec(`open "${url}"`);
  } else {
    exec(`xdg-open "${url}"`);
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  // Health & runtime mode detection endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      mode: 'local-node',
      storageFile: PROGRESS_FILE,
      platform: os.platform(),
      timestamp: new Date().toISOString(),
    });
  });

  // Read study progress from local disk JSON file
  app.get('/api/progress', (_req, res) => {
    try {
      if (!fs.existsSync(PROGRESS_FILE)) {
        res.json({ exists: false, data: null });
        return;
      }
      const raw = fs.readFileSync(PROGRESS_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      res.json({ exists: true, data: parsed });
    } catch (err) {
      console.error('Error reading .study-progress.json:', err);
      res.status(500).json({ error: 'Failed to read local progress file' });
    }
  });

  // Persist study progress to local disk JSON file
  app.post('/api/progress', (req, res) => {
    try {
      const payload = req.body;
      if (!payload || typeof payload !== 'object') {
        res.status(400).json({ error: 'Invalid progress payload' });
        return;
      }
      fs.writeFileSync(PROGRESS_FILE, JSON.stringify(payload, null, 2), 'utf-8');
      res.json({
        saved: true,
        storageFile: PROGRESS_FILE,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Error writing .study-progress.json:', err);
      res.status(500).json({ error: 'Failed to write local progress file' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    const url = `http://localhost:${PORT}`;
    console.log(`Claude Certification Study Tool running at ${url}`);
    console.log(`Progress file: ${PROGRESS_FILE}`);
    if (process.argv.includes('--open')) {
      openWindowsAppWindow(url);
    }
  });
}

startServer();
