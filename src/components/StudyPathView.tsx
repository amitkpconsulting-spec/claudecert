import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  CertificationTrack,
  QuizAttemptRecord,
  StudyDayTask,
} from '../types/curriculum';

interface StudyPathViewProps {
  track: CertificationTrack;
  tasks: StudyDayTask[];
  completedTaskIds: string[];
  completedLessonIds: string[];
  totalTrackLessons: number;
  quizAttempts: QuizAttemptRecord[];
  onToggleTask: (taskId: string) => void;
  onNavigateToLesson: (lessonId: string) => void;
}

export const StudyPathView: React.FC<StudyPathViewProps> = ({
  track,
  tasks,
  completedTaskIds,
  completedLessonIds,
  totalTrackLessons,
  quizAttempts,
  onToggleTask,
  onNavigateToLesson,
}) => {
  const [selectedWeek, setSelectedWeek] = useState<number | 'all'>('all');

  const completedTasksCount = tasks.filter((t) =>
    completedTaskIds.includes(t.id)
  ).length;
  const schedulePercentage = Math.round(
    (completedTasksCount / (tasks.length || 1)) * 100
  );

  const trackAttempts = useMemo(
    () => quizAttempts.filter((a) => a.trackId === track.id),
    [quizAttempts, track.id]
  );

  const bestQuizPercentage = useMemo(() => {
    if (trackAttempts.length === 0) return 0;
    return Math.max(...trackAttempts.map((a) => a.percentage));
  }, [trackAttempts]);

  const visibleTasks = useMemo(() => {
    if (selectedWeek === 'all') return tasks;
    return tasks.filter((t) => t.week === selectedWeek);
  }, [tasks, selectedWeek]);

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Top Readiness Summary Strip */}
      <div className="p-5 sm:p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
              {track.code} Structured 30-Day Preparation Roadmap
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              30-Day Study Path & Readiness Tracker
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit">
            {(['all', 1, 2, 3, 4] as const).map((wk) => (
              <button
                key={wk}
                onClick={() => setSelectedWeek(wk)}
                className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedWeek === wk
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {wk === 'all' ? 'All 4 Weeks' : `Week ${wk}`}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Tabular KPI Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800 font-mono tabular-nums">
          <div className="space-y-1">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              30-Day Milestones Completed
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {completedTasksCount} / {tasks.length} ({schedulePercentage}%)
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Interactive Modules Studied
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {completedLessonIds.length} / {totalTrackLessons}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Best Practice Exam Score (Target: {track.examFormat.passingScorePercent}%)
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {trackAttempts.length > 0 ? `${bestQuizPercentage}%` : 'No attempts'}
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Split Workbench on Monitor (12 cols): Left Domain Readiness Rail + Right Milestone Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
        {/* Left Rail: Official Blueprint Domain Weight & Readiness Matrix (4 cols on lg) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
              OFFICIAL BLUEPRINT WEIGHTS
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {track.code} Domain Readiness Matrix
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Prioritize high-weight domains during Weeks 2 and 3 to exceed the{' '}
              {track.examFormat.scaledPassingScore} scaled passing score.
            </p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {track.domains.map((dom, idx) => (
              <div key={dom.id} className="py-3 first:pt-1 last:pb-1 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                    D{idx + 1}. {dom.title}
                  </span>
                  <span className="font-mono tabular-nums font-bold text-amber-700 dark:text-amber-400 shrink-0">
                    {dom.weightPercentage}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-600 rounded-full"
                    style={{ width: `${Math.min(100, dom.weightPercentage * 3)}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                  {dom.summary}
                </p>
              </div>
            ))}
          </div>
        </aside>

        {/* Right Stage: 30-Day Task Checklist (8 cols on lg) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
          {visibleTasks.map((task) => {
            const isDone = completedTaskIds.includes(task.id);
            return (
              <div
                key={task.id}
                className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => onToggleTask(task.id)}
                    aria-label={`Toggle milestone ${task.title}`}
                    className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                      isDone
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 hover:border-amber-600'
                    }`}
                  >
                    {isDone && <Check className="w-4 h-4" />}
                  </button>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      <span>Week {task.week}</span>
                      <span aria-hidden="true">·</span>
                      <span>{task.dayRange}</span>
                      <span aria-hidden="true">·</span>
                      <span>{task.domainFocus}</span>
                    </div>
                    <h3
                      className={`text-base font-semibold ${
                        isDone
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {task.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {task.deliverable}
                    </p>
                  </div>
                </div>

                {task.linkedLessonId && (
                  <button
                    onClick={() => onNavigateToLesson(task.linkedLessonId!)}
                    className="px-3.5 py-2 min-h-[42px] text-xs font-medium border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 self-start sm:self-center whitespace-nowrap shrink-0"
                  >
                    <span>Open Lesson</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
