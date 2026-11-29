import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Layers,
  Moon,
  Sun,
} from 'lucide-react';
import { FlashcardsView } from './components/FlashcardsView';
import { LessonsView } from './components/LessonsView';
import { PracticeExamView } from './components/PracticeExamView';
import { RoleComparisonModal } from './components/RoleComparisonModal';
import { StudyPathView } from './components/StudyPathView';
import { SyncExportModal } from './components/SyncExportModal';
import { FLASHCARDS, STUDY_DAY_TASKS } from './data/flashcardsAndSchedule';
import { DOMAIN_LESSONS } from './data/lessons';
import { EXAM_QUESTIONS } from './data/questions';
import { CERTIFICATION_TRACKS, TRACK_LIST } from './data/tracks';
import {
  DEFAULT_PROGRESS_STATE,
  StorageBackendMode,
  loadHybridProgress,
  saveHybridProgress,
} from './services/storageAdapter';
import {
  FlashcardConfidence,
  QuizAttemptRecord,
  StudyProgressState,
  TrackId,
} from './types/curriculum';

type ActiveSection = 'lessons' | 'exam' | 'flashcards' | 'study-path';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('lessons');
  const [progress, setProgress] = useState<StudyProgressState>(
    DEFAULT_PROGRESS_STATE
  );
  const [backendMode, setBackendMode] =
    useState<StorageBackendMode>('browser-static');
  const [examDomainFilter, setExamDomainFilter] = useState<string>('all');
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);
  const [isSyncOpen, setIsSyncOpen] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(false);
  const [mobileBannerExpanded, setMobileBannerExpanded] =
    useState<boolean>(false);

  useEffect(() => {
    let mounted = true;
    loadHybridProgress().then(({ state, backendMode: mode }) => {
      if (mounted) {
        setProgress(state);
        setBackendMode(mode);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const persistUpdate = useCallback(
    (updater: (prev: StudyProgressState) => StudyProgressState) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveHybridProgress(next, backendMode);
        return next;
      });
    },
    [backendMode]
  );

  const activeTrack =
    CERTIFICATION_TRACKS[progress.activeTrackId] ||
    CERTIFICATION_TRACKS['CCAR-F'];

  const trackLessons = useMemo(
    () => DOMAIN_LESSONS.filter((l) => l.trackId === activeTrack.id),
    [activeTrack.id]
  );

  const trackQuestions = useMemo(
    () => EXAM_QUESTIONS.filter((q) => q.trackId === activeTrack.id),
    [activeTrack.id]
  );

  const trackFlashcards = useMemo(
    () => FLASHCARDS.filter((f) => f.trackId === activeTrack.id),
    [activeTrack.id]
  );

  const trackStudyTasks = useMemo(
    () => STUDY_DAY_TASKS.filter((t) => t.trackId === activeTrack.id),
    [activeTrack.id]
  );

  const handleSelectTrack = (trackId: TrackId) => {
    setExamDomainFilter('all');
    persistUpdate((prev) => ({
      ...prev,
      activeTrackId: trackId,
    }));
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    persistUpdate((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      return { ...prev, completedLessonIds };
    });
  };

  const handleToggleDayTask = (taskId: string) => {
    persistUpdate((prev) => {
      const exists = prev.completedDayTaskIds.includes(taskId);
      const completedDayTaskIds = exists
        ? prev.completedDayTaskIds.filter((id) => id !== taskId)
        : [...prev.completedDayTaskIds, taskId];
      return { ...prev, completedDayTaskIds };
    });
  };

  const handleUpdateFlashcardConfidence = (
    cardId: string,
    confidence: FlashcardConfidence
  ) => {
    persistUpdate((prev) => ({
      ...prev,
      flashcardConfidence: {
        ...prev.flashcardConfidence,
        [cardId]: confidence,
      },
    }));
  };

  const handleRecordQuizAttempt = (attempt: QuizAttemptRecord) => {
    persistUpdate((prev) => ({
      ...prev,
      quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 50),
    }));
  };

  const handleLaunchDomainQuiz = (domainId: string) => {
    setExamDomainFilter(domainId);
    setActiveSection('exam');
  };

  const completedTrackLessons = useMemo(
    () =>
      trackLessons
        .filter((l) => progress.completedLessonIds.includes(l.id))
        .map((l) => l.id),
    [trackLessons, progress.completedLessonIds]
  );

  const masteredFlashcardsCount = useMemo(
    () =>
      trackFlashcards.filter(
        (f) => progress.flashcardConfidence[f.id] === 'mastered'
      ).length,
    [trackFlashcards, progress.flashcardConfidence]
  );

  const completedStudyTasksCount = useMemo(
    () =>
      trackStudyTasks.filter((t) =>
        progress.completedDayTaskIds.includes(t.id)
      ).length,
    [trackStudyTasks, progress.completedDayTaskIds]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Bar Contract: 3 Zones separated by gap-8 inside 95% fluid viewport container */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="w-[95%] max-w-[1920px] mx-auto flex items-center justify-between gap-8 py-3 md:py-3.5">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('lessons');
            }}
            className="text-base md:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 font-display"
          >
            Claude Cert Guide
          </a>

          {/* Zone 2: 4 clean single-line text navigation links (Tablet & Monitor) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-slate-600 dark:text-slate-400"
          >
            <button
              onClick={() => setActiveSection('lessons')}
              className={`min-h-[40px] px-1 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'lessons'
                  ? 'text-slate-900 dark:text-slate-100 underline underline-offset-8 decoration-2 decoration-amber-600'
                  : 'hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Lessons
            </button>
            <button
              onClick={() => {
                setExamDomainFilter('all');
                setActiveSection('exam');
              }}
              className={`min-h-[40px] px-1 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'exam'
                  ? 'text-slate-900 dark:text-slate-100 underline underline-offset-8 decoration-2 decoration-amber-600'
                  : 'hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Practice Exam
            </button>
            <button
              onClick={() => setActiveSection('flashcards')}
              className={`min-h-[40px] px-1 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'flashcards'
                  ? 'text-slate-900 dark:text-slate-100 underline underline-offset-8 decoration-2 decoration-amber-600'
                  : 'hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Flashcards
            </button>
            <button
              onClick={() => setActiveSection('study-path')}
              className={`min-h-[40px] px-1 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'study-path'
                  ? 'text-slate-900 dark:text-slate-100 underline underline-offset-8 decoration-2 decoration-amber-600'
                  : 'hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              30-Day Path
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsSyncOpen(true)}
              className="min-h-[40px] px-4 py-2 text-xs font-medium text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              Backup & Publish
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Track Toolbar (95% screen width across Mobile, Tablet, and Monitor) */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80">
        <div className="w-[95%] max-w-[1920px] mx-auto py-2.5 md:py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Track Switcher Segmented Control */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
            <span className="hidden sm:inline text-xs font-mono text-slate-500 dark:text-slate-400 mr-1 shrink-0">
              Track:
            </span>
            <div className="grid grid-cols-2 sm:flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-full sm:w-auto">
              {TRACK_LIST.map((t) => {
                const active = t.id === activeTrack.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => handleSelectTrack(t.id)}
                    className={`min-h-[40px] md:min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 text-center ${
                      active
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>{t.code}</span>
                    <span className="hidden xl:inline"> · {t.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Track Utilities & Theme Switch */}
          <div className="flex items-center justify-between lg:justify-end gap-3 md:gap-4 text-xs">
            <div className="flex items-center gap-3 overflow-x-auto">
              <button
                onClick={() => setIsCompareOpen(true)}
                className="min-h-[36px] font-medium text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0"
              >
                Compare All 4 Tracks
              </button>
              <span
                aria-hidden="true"
                className="text-slate-300 dark:text-slate-700"
              >
                ·
              </span>
              <button
                onClick={() => setIsSyncOpen(true)}
                className="min-h-[36px] font-mono text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 whitespace-nowrap shrink-0"
              >
                {backendMode === 'local-node'
                  ? 'Storage: Local Node Disk'
                  : 'Storage: Browser Static'}
              </button>
            </div>

            <button
              onClick={() => setIsDark((d) => !d)}
              aria-label="Toggle color theme"
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors shrink-0"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Active Track Context Banner (95% screen width; compact collapsible on Mobile, full bar on Tablet/Monitor) */}
      <div className="w-[95%] max-w-[1920px] mx-auto pt-4 md:pt-5">
        <div className="p-4 md:p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-amber-700 dark:text-amber-400">
                    {activeTrack.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTrack.examFormat.questionCount} Qs</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTrack.examFormat.durationMinutes}m</span>
                  <span aria-hidden="true">·</span>
                  <span>Pass: {activeTrack.examFormat.scaledPassingScore}</span>
                  <span className="hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="hidden sm:inline">
                    Fee: ${activeTrack.examFormat.feeUsd} USD
                  </span>
                </div>

                <button
                  onClick={() => setMobileBannerExpanded((v) => !v)}
                  className="md:hidden inline-flex items-center gap-1 text-xs font-sans font-medium text-amber-700 dark:text-amber-400"
                >
                  <span>{mobileBannerExpanded ? 'Hide info' : 'Track info'}</span>
                  {mobileBannerExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <h2 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100">
                {activeTrack.fullTitle}
              </h2>
              <p
                className={`text-xs text-slate-600 dark:text-slate-400 max-w-5xl leading-relaxed ${
                  mobileBannerExpanded ? 'block' : 'hidden md:block'
                }`}
              >
                {activeTrack.overview}
              </p>
            </div>

            {/* Tabular Progress Summary Counters */}
            <div className="grid grid-cols-4 sm:flex items-center gap-3 sm:gap-6 font-mono tabular-nums text-xs shrink-0 pt-2.5 xl:pt-0 border-t xl:border-t-0 border-slate-100 dark:border-slate-800">
              <div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Bank
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {trackQuestions.length} Qs
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Lessons
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {completedTrackLessons.length}/{trackLessons.length}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Cards
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {masteredFlashcardsCount}/{trackFlashcards.length}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  30-Day
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {completedStudyTasksCount}/{trackStudyTasks.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Stage: Covers 95% of Screen Width on Mobile, Tablet, and Monitor */}
      <main className="w-[95%] max-w-[1920px] mx-auto py-5 md:py-7 pb-24 md:pb-10 flex-1">
        {activeSection === 'lessons' && (
          <LessonsView
            track={activeTrack}
            lessons={trackLessons}
            completedLessonIds={progress.completedLessonIds}
            onToggleLessonComplete={handleToggleLessonComplete}
            onLaunchDomainQuiz={handleLaunchDomainQuiz}
          />
        )}

        {activeSection === 'exam' && (
          <PracticeExamView
            track={activeTrack}
            questions={trackQuestions}
            initialDomainFilter={examDomainFilter}
            quizAttempts={progress.quizAttempts}
            onRecordQuizAttempt={handleRecordQuizAttempt}
          />
        )}

        {activeSection === 'flashcards' && (
          <FlashcardsView
            track={activeTrack}
            flashcards={trackFlashcards}
            confidenceMap={progress.flashcardConfidence}
            onUpdateConfidence={handleUpdateFlashcardConfidence}
          />
        )}

        {activeSection === 'study-path' && (
          <StudyPathView
            track={activeTrack}
            tasks={trackStudyTasks}
            completedTaskIds={progress.completedDayTaskIds}
            completedLessonIds={completedTrackLessons}
            totalTrackLessons={trackLessons.length}
            quizAttempts={progress.quizAttempts}
            onToggleTask={handleToggleDayTask}
            onNavigateToLesson={() => setActiveSection('lessons')}
          />
        )}
      </main>

      {/* Quiet Editorial Footer (95% screen width) */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-5 pb-20 md:pb-5">
        <div className="w-[95%] max-w-[1920px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              Claude Cert Guide
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Contact:{' '}
              <a
                href="https://technoscope.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-amber-700 dark:text-amber-400 hover:underline"
              >
                technoscope.co.in
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              GitHub:{' '}
              <a
                href="https://github.com/amitkpconsulting-spec/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-slate-700 dark:text-slate-300 hover:underline"
              >
                github.com/amitkpconsulting-spec
              </a>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setIsCompareOpen(true)}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              Role Decision Matrix
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => setIsSyncOpen(true)}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              Export / Import JSON
            </button>
            <span aria-hidden="true">·</span>
            <span className="text-slate-400 dark:text-slate-500">
              Refs: Amey-Thakur & preporato
            </span>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Thumb-Zone Navigation Bar (< 768px only, <= 56px height) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-4 items-center h-14"
      >
        <button
          onClick={() => setActiveSection('lessons')}
          className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
            activeSection === 'lessons'
              ? 'text-amber-600 dark:text-amber-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span className="text-[11px] leading-none whitespace-nowrap">
            Lessons
          </span>
        </button>

        <button
          onClick={() => {
            setExamDomainFilter('all');
            setActiveSection('exam');
          }}
          className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
            activeSection === 'exam'
              ? 'text-amber-600 dark:text-amber-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <ClipboardCheck className="w-4 h-4" />
          <span className="text-[11px] leading-none whitespace-nowrap">
            Mock Exam
          </span>
        </button>

        <button
          onClick={() => setActiveSection('flashcards')}
          className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
            activeSection === 'flashcards'
              ? 'text-amber-600 dark:text-amber-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span className="text-[11px] leading-none whitespace-nowrap">
            Flashcards
          </span>
        </button>

        <button
          onClick={() => setActiveSection('study-path')}
          className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
            activeSection === 'study-path'
              ? 'text-amber-600 dark:text-amber-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span className="text-[11px] leading-none whitespace-nowrap">
            30-Day Path
          </span>
        </button>
      </nav>

      {/* Modals */}
      <RoleComparisonModal
        isOpen={isCompareOpen}
        activeTrackId={activeTrack.id}
        onSelectTrack={handleSelectTrack}
        onClose={() => setIsCompareOpen(false)}
      />

      <SyncExportModal
        isOpen={isSyncOpen}
        progress={progress}
        backendMode={backendMode}
        onImportProgress={(newState) => {
          setProgress(newState);
          saveHybridProgress(newState, backendMode);
        }}
        onResetProgress={() => {
          setProgress(DEFAULT_PROGRESS_STATE);
          saveHybridProgress(DEFAULT_PROGRESS_STATE, backendMode);
        }}
        onClose={() => setIsSyncOpen(false)}
      />
    </div>
  );
}
