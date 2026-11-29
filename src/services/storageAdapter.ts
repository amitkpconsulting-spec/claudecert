import { StudyProgressState, TrackId } from '../types/curriculum';

const LOCAL_STORAGE_KEY = 'claude_cert_guide_progress_v1';

export const DEFAULT_PROGRESS_STATE: StudyProgressState = {
  activeTrackId: 'CCAR-F',
  completedLessonIds: [],
  completedDayTaskIds: [],
  flashcardConfidence: {},
  quizAttempts: [],
  lastUpdated: new Date().toISOString(),
};

export type StorageBackendMode = 'local-node' | 'browser-static';

export function normalizeProgress(raw: unknown): StudyProgressState {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_PROGRESS_STATE };
  }
  const obj = raw as Partial<StudyProgressState>;
  const validTracks: TrackId[] = ['CCAO-F', 'CCDV-F', 'CCAR-F', 'CCAR-P'];
  return {
    activeTrackId:
      obj.activeTrackId && validTracks.includes(obj.activeTrackId)
        ? obj.activeTrackId
        : 'CCAR-F',
    completedLessonIds: Array.isArray(obj.completedLessonIds)
      ? obj.completedLessonIds.filter((x): x is string => typeof x === 'string')
      : [],
    completedDayTaskIds: Array.isArray(obj.completedDayTaskIds)
      ? obj.completedDayTaskIds.filter((x): x is string => typeof x === 'string')
      : [],
    flashcardConfidence:
      obj.flashcardConfidence && typeof obj.flashcardConfidence === 'object'
        ? obj.flashcardConfidence
        : {},
    quizAttempts: Array.isArray(obj.quizAttempts) ? obj.quizAttempts : [],
    lastUpdated:
      typeof obj.lastUpdated === 'string'
        ? obj.lastUpdated
        : new Date().toISOString(),
  };
}

export function loadBrowserProgress(): StudyProgressState {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS_STATE };
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_PROGRESS_STATE };
  }
}

export function saveBrowserProgress(state: StudyProgressState): void {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted frames
  }
}

export async function loadHybridProgress(): Promise<{
  state: StudyProgressState;
  backendMode: StorageBackendMode;
}> {
  const localBrowser = loadBrowserProgress();
  try {
    const healthRes = await fetch('/api/health', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!healthRes.ok) {
      return { state: localBrowser, backendMode: 'browser-static' };
    }
    const contentType = healthRes.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      // On Vercel or GitHub Pages SPA rewrites, /api/health returns index.html (text/html)
      return { state: localBrowser, backendMode: 'browser-static' };
    }

    const healthJson = await healthRes.json();
    if (!healthJson || healthJson.status !== 'ok' || healthJson.mode !== 'local-node') {
      return { state: localBrowser, backendMode: 'browser-static' };
    }

    const progRes = await fetch('/api/progress', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (progRes.ok) {
      const json = await progRes.json();
      if (json && json.exists && json.data) {
        const diskState = normalizeProgress(json.data);
        saveBrowserProgress(diskState);
        return { state: diskState, backendMode: 'local-node' };
      } else {
        // Seed disk file with browser state
        await saveHybridProgress(localBrowser, 'local-node');
        return { state: localBrowser, backendMode: 'local-node' };
      }
    }
    return { state: localBrowser, backendMode: 'local-node' };
  } catch {
    // Running as static build (e.g. Vercel or GitHub Pages) without Node backend
    return { state: localBrowser, backendMode: 'browser-static' };
  }
}

export async function saveHybridProgress(
  state: StudyProgressState,
  backendMode: StorageBackendMode
): Promise<boolean> {
  const updated: StudyProgressState = {
    ...state,
    lastUpdated: new Date().toISOString(),
  };
  saveBrowserProgress(updated);

  if (backendMode === 'local-node') {
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      return res.ok;
    } catch {
      return false;
    }
  }
  return true;
}
