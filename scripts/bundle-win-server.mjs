import * as esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'dist-win');

async function bundleWindowsDistribution() {
  fs.mkdirSync(outDir, { recursive: true });

  // 1. Copy compiled frontend assets from dist/ into dist-win/dist/
  const distSrc = path.join(rootDir, 'dist');
  const distDest = path.join(outDir, 'dist');
  if (!fs.existsSync(distSrc)) {
    throw new Error('Frontend build not found in ./dist. Run "npm run build" first.');
  }
  fs.cpSync(distSrc, distDest, { recursive: true, force: true });

  // 2. Bundle server.ts + express into a single self-contained CommonJS file for Windows
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'server.ts')],
    bundle: true,
    platform: 'node',
    target: 'node20',
    format: 'cjs',
    outfile: path.join(outDir, 'claude-cert-server.cjs'),
    external: ['vite'],
    define: {
      'process.env.NODE_ENV': '"production"',
    },
  });

  // 3. Create Windows One-Click App Launcher (.cmd)
  const cmdLauncher = `@echo off
title Claude Certification Study & Tutorial Tool
SET NODE_ENV=production
SET PORT=3000
IF DEFINED APPDATA (
  SET "CLAUDE_CERT_DATA_DIR=%APPDATA%\\ClaudeCertGuide"
)
echo Starting Claude Certification Study Tool on http://localhost:%PORT% ...
node "%~dp0claude-cert-server.cjs" --open
`;
  fs.writeFileSync(
    path.join(outDir, 'Launch-Claude-Cert-Guide.cmd'),
    cmdLauncher.replace(/\n/g, '\r\n'),
    'utf-8'
  );

  // 4. Create Silent Windowless Windows Desktop Launcher (.vbs)
  const vbsLauncher = `Set WshShell = CreateObject("WScript.Shell")
WshShell.Run chr(34) & CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName) & "\\Launch-Claude-Cert-Guide.cmd" & chr(34), 0
Set WshShell = Nothing
`;
  fs.writeFileSync(
    path.join(outDir, 'Claude-Cert-Guide-Desktop.vbs'),
    vbsLauncher.replace(/\n/g, '\r\n'),
    'utf-8'
  );

  console.log('Windows standalone distribution generated in ./dist-win/');
}

bundleWindowsDistribution().catch((err) => {
  console.error(err);
  process.exit(1);
});
