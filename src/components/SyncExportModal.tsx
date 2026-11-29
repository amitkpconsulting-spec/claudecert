import React, { useState } from 'react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import { StorageBackendMode, normalizeProgress } from '../services/storageAdapter';
import { StudyProgressState } from '../types/curriculum';

interface SyncExportModalProps {
  isOpen: boolean;
  progress: StudyProgressState;
  backendMode: StorageBackendMode;
  onImportProgress: (newState: StudyProgressState) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const SyncExportModal: React.FC<SyncExportModalProps> = ({
  isOpen,
  progress,
  backendMode,
  onImportProgress,
  onResetProgress,
  onClose,
}) => {
  const [importError, setImportError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'backup' | 'windows-exe' | 'github'>(
    'windows-exe'
  );

  if (!isOpen) return null;

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `claude-cert-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const normalized = normalizeProgress(parsed);
        onImportProgress(normalized);
        onClose();
      } catch {
        setImportError('Invalid JSON file. Please select a valid progress backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 md:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
              Windows Desktop .exe Installer · Local Node.js · GitHub Pages
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              Backup, Windows .exe Installer & GitHub Publishing
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close backup modal"
            className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('windows-exe')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'windows-exe'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Windows .exe Installer
          </button>
          <button
            onClick={() => setActiveTab('backup')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'backup'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Progress JSON Backup
          </button>
          <button
            onClick={() => setActiveTab('github')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'github'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Node.js & GitHub Pages
          </button>
        </div>

        {activeTab === 'windows-exe' && (
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg space-y-1.5 text-xs">
              <div className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                WINDOWS DESKTOP INSTALLER PIPELINE (NSIS Setup.exe + Portable.exe + Inno Setup)
              </div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                This repository includes a complete Windows packaging pipeline that compiles the study tool into a native Windows Desktop app saving progress automatically to{' '}
                <code className="font-mono text-slate-800 dark:text-slate-200">
                  %APPDATA%\ClaudeCertGuide\.study-progress.json
                </code>
                .
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100">
                Option A: Build Windows Setup.exe & Portable.exe Locally on Windows
              </h3>
              <pre className="p-4 bg-slate-950 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
                <code>{`# Produces NSIS Installer (Claude-Cert-Guide-Setup.exe) & Portable.exe in .\\release-win\\
npm install
npm run dist:win

# Or run the PowerShell packaging script directly:
powershell -ExecutionPolicy Bypass -File .\\scripts\\build-windows-exe.ps1`}</code>
              </pre>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100">
                Option B: Lightweight Self-Contained Windows Bundle (dist-win/)
              </h3>
              <pre className="p-4 bg-slate-950 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
                <code>{`# Bundles server + UI into .\\dist-win\\ with Launch-Claude-Cert-Guide.cmd & Inno Setup script
npm run build:win`}</code>
              </pre>
            </div>

            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                Option C: Automated GitHub Actions Windows Release
              </div>
              <p className="leading-relaxed">
                Pushing a tag (<code className="font-mono">git tag v1.0.0 && git push --tags</code>) or triggering{' '}
                <code className="font-mono">.github/workflows/windows-installer.yml</code> on GitHub automatically compiles the Windows <code className="font-mono">.exe</code> installer on <code className="font-mono">windows-latest</code> and attaches it to your GitHub Release.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'backup' && (
          <div className="space-y-5">
            <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg space-y-1.5 text-xs">
              <div className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                ACTIVE STORAGE ENGINE:{' '}
                {backendMode === 'local-node'
                  ? '● LOCAL NODE.JS DISK SYNC (.study-progress.json + localStorage)'
                  : '● STATIC BROWSER MODE (GitHub Pages / localStorage)'}
              </div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {backendMode === 'local-node'
                  ? 'Your study progress is automatically persisted to .study-progress.json on your local filesystem and mirrored to browser localStorage.'
                  : 'Running in static client-side mode. Progress is saved in browser localStorage and can be exported/imported as a portable JSON file.'}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Portable Progress Snapshot (JSON)
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleDownloadJson}
                  className="px-4 py-2 text-xs font-semibold bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export Progress JSON
                </button>

                <label className="px-4 py-2 text-xs font-medium border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Import Progress JSON</span>
                  <input
                    type="file"
                    accept="application/json"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {!confirmReset ? (
                  <button
                    onClick={() => setConfirmReset(true)}
                    className="px-4 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/60 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset All Progress
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        onResetProgress();
                        setConfirmReset(false);
                        onClose();
                      }}
                      className="px-3 py-1.5 text-xs font-semibold bg-rose-600 text-white rounded-lg whitespace-nowrap shrink-0"
                    >
                      Confirm Reset
                    </button>
                    <button
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
              {importError && (
                <p className="text-xs text-rose-600 dark:text-rose-400">{importError}</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'github' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Run Locally with Node.js or Publish to GitHub Pages
            </h3>
            <pre className="p-4 bg-slate-950 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
              <code>{`# 1. Run locally with Node.js disk persistence (.study-progress.json)
npm install
npm run dev          # Starts Express + Vite on http://localhost:3000

# 2. Build static bundle for GitHub Pages deployment
npm run build        # Outputs static assets to ./dist`}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
