import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  RotateCcw,
  Search,
} from 'lucide-react';
import { CertificationTrack, DomainLesson } from '../types/curriculum';

interface LessonsViewProps {
  track: CertificationTrack;
  lessons: DomainLesson[];
  completedLessonIds: string[];
  onToggleLessonComplete: (lessonId: string) => void;
  onLaunchDomainQuiz: (domainId: string) => void;
}

export const LessonsView: React.FC<LessonsViewProps> = ({
  track,
  lessons,
  completedLessonIds,
  onToggleLessonComplete,
  onLaunchDomainQuiz,
}) => {
  const [stageMode, setStageMode] = useState<'interactive-lesson' | 'cheat-sheet'>(
    'interactive-lesson'
  );
  const [selectedDomainId, setSelectedDomainId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    lessons[0]?.id || ''
  );
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [codeTab, setCodeTab] = useState<'side-by-side' | 'recommended' | 'trap'>(
    'side-by-side'
  );
  const [showMobileBlueprint, setShowMobileBlueprint] =
    useState<boolean>(false);

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      const matchesDomain =
        selectedDomainId === 'all' || lesson.domainId === selectedDomainId;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesDomain;
      const haystack = `${lesson.title} ${lesson.coreObjective} ${lesson.keyPrinciples
        .map((p) => `${p.heading} ${p.body}`)
        .join(' ')}`.toLowerCase();
      return matchesDomain && haystack.includes(q);
    });
  }, [lessons, selectedDomainId, searchQuery]);

  const activeLesson = useMemo(() => {
    const found = filteredLessons.find((l) => l.id === selectedLessonId);
    return found || filteredLessons[0] || lessons[0];
  }, [filteredLessons, selectedLessonId, lessons]);

  const activeDomain = useMemo(() => {
    if (!activeLesson) return undefined;
    return track.domains.find((d) => d.id === activeLesson.domainId);
  }, [track.domains, activeLesson]);

  const handleSelectLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    setActiveStepIndex(0);
    setStageMode('interactive-lesson');
  };

  if (!activeLesson) {
    return (
      <div className="p-8 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 text-center">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          No lessons match your current filter.
        </p>
        <button
          onClick={() => {
            setSelectedDomainId('all');
            setSearchQuery('');
          }}
          className="mt-4 min-h-[44px] px-4 py-2 text-xs font-medium bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  const isCompleted = completedLessonIds.includes(activeLesson.id);
  const steps = activeLesson.interactiveFlow.steps;
  const currentStep =
    steps[Math.min(activeStepIndex, steps.length - 1)] || steps[0];

  return (
    <div className="space-y-6">
      {/* Top Workbench Mode & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <div className="grid grid-cols-2 sm:flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200/70 dark:border-slate-800 w-full sm:w-auto">
            <button
              onClick={() => setStageMode('interactive-lesson')}
              className={`min-h-[42px] sm:min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                stageMode === 'interactive-lesson'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Interactive Modules ({lessons.length})
            </button>
            <button
              onClick={() => setStageMode('cheat-sheet')}
              className={`min-h-[42px] sm:min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                stageMode === 'cheat-sheet'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Exam-Day Cheat Sheet ({track.code})
            </button>
          </div>
        </div>

        <div className="relative w-full sm:w-72 lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setStageMode('interactive-lesson');
            }}
            placeholder="Search concepts, MCP, caching..."
            aria-label="Search domain lessons"
            className="w-full min-h-[42px] sm:min-h-[38px] pl-9 pr-3 py-1.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600/40"
          />
        </div>
      </div>

      {/* Adaptive Multi-Column Workbench (Mobile 1-col -> Tablet 4/8 -> Monitor 3/9 across 95% screen width) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 xl:gap-8 items-start">
        {/* Left Control & Domain Navigation Deck (md: 4 cols, xl: 3 cols) */}
        <aside className="md:col-span-4 xl:col-span-3 space-y-5 md:sticky md:top-4">
          {/* Lesson Directory List (Always immediately accessible on Mobile/Tablet/Monitor) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
            <div className="px-4 py-3.5 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Interactive Modules
              </h2>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {
                  lessons.filter((l) => completedLessonIds.includes(l.id))
                    .length
                }{' '}
                / {lessons.length} done
              </span>
            </div>

            {filteredLessons.map((lesson) => {
              const selected =
                stageMode === 'interactive-lesson' &&
                lesson.id === activeLesson.id;
              const done = completedLessonIds.includes(lesson.id);
              const dom = track.domains.find((d) => d.id === lesson.domainId);
              return (
                <button
                  key={lesson.id}
                  onClick={() => handleSelectLesson(lesson.id)}
                  className={`w-full min-h-[56px] text-left p-4 transition-colors flex items-start justify-between gap-3 ${
                    selected
                      ? 'bg-amber-50/70 dark:bg-amber-950/25'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                      <span>Module {lesson.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dom?.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lesson.estimatedMinutes}m</span>
                    </div>
                    <p
                      className={`text-sm font-medium leading-snug ${
                        selected
                          ? 'text-amber-950 dark:text-amber-200'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {lesson.title}
                    </p>
                  </div>
                  <div className="shrink-0 mt-1">
                    {done ? (
                      <span
                        title="Completed"
                        className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-600 text-white"
                      >
                        <Check className="w-3 h-3" />
                      </span>
                    ) : (
                      <ChevronRight
                        className={`w-4 h-4 ${
                          selected
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-slate-400'
                        }`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Exam Blueprint Domains Table (Collapsible on Mobile, Always visible on Tablet & Monitor) */}
          <div className="p-4 md:p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
            <button
              onClick={() => setShowMobileBlueprint((b) => !b)}
              className="w-full flex items-center justify-between text-left md:cursor-default"
            >
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {track.code} Official Blueprint
                </h3>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  Pass: {track.examFormat.scaledPassingScore} · ${track.examFormat.feeUsd}
                </span>
              </div>
              <span className="md:hidden text-slate-400">
                {showMobileBlueprint ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </span>
            </button>

            <div
              className={`space-y-3 pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 ${
                showMobileBlueprint ? 'block' : 'hidden md:block'
              }`}
            >
              {track.domains.map((dom) => (
                <div key={dom.id} className="text-xs">
                  <div className="flex items-baseline justify-between gap-2 text-slate-800 dark:text-slate-200 font-medium">
                    <span className="leading-snug">
                      {dom.number}: {dom.title}
                    </span>
                    <span className="font-mono tabular-nums text-amber-700 dark:text-amber-400 shrink-0">
                      {dom.weightPercentage}%
                    </span>
                  </div>
                  <div className="mt-1.5 w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-600 dark:bg-amber-500"
                      style={{
                        width: `${Math.min(100, dom.weightPercentage * 2.5)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Interactive Study & Simulation Stage (md: 8 cols, xl: 9 cols) */}
        <section className="md:col-span-8 xl:col-span-9 space-y-6">
          {stageMode === 'cheat-sheet' ? (
            <div className="space-y-6">
              {/* One-Page Exam-Day Cheat Sheet from Amey-Thakur/CLAUDE-CERTIFICATIONS */}
              <div className="p-5 sm:p-7 xl:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-6">
                <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
                    Amey-Thakur/CLAUDE-CERTIFICATIONS · One-Page Exam-Day Reference
                  </div>
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {track.code}: If You Remember Nothing Else
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-[75ch]">
                    Distilled from the official exam blueprint and rationales for the hour before your proctored Pearson VUE session.
                  </p>
                </div>

                {/* High-Yield Golden Rules (2-column grid on Monitor for zero-scroll scanning) */}
                <div className="space-y-3">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 font-mono">
                    01. High-Yield Rules That Decide Exam Items
                  </h2>
                  <ol className="grid grid-cols-1 xl:grid-cols-2 gap-3 text-sm text-slate-700 dark:text-slate-300">
                    {track.cheatSheet.goldenRules.map((rule, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800"
                      >
                        <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 tabular-nums shrink-0 mt-0.5">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span className="leading-relaxed">{rule}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Judgment & Decision Table */}
                <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 font-mono">
                    02. Tested Scenario Patterns & Right Instincts
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-mono text-xs">
                          <th className="py-2.5 pr-4">Scenario Requirement / Trigger</th>
                          <th className="py-2.5 pl-4">Tested Architectural Decision</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {track.cheatSheet.decisionTable.map((row, idx) => (
                          <tr key={idx} className="align-top">
                            <td className="py-3 pr-4 font-medium text-slate-900 dark:text-slate-100">
                              {row.situation}
                            </td>
                            <td className="py-3 pl-4 text-slate-700 dark:text-slate-300">
                              {row.rightInstinct}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Working the Clock & Traps */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100">
                      03. Working the 120-Minute Clock
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {track.cheatSheet.clockStrategy.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono text-amber-700 dark:text-amber-400 shrink-0">
                            ·
                          </span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100">
                      04. Classic Distractor Traps
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {track.cheatSheet.traps.map((trap, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono text-rose-600 dark:text-rose-400 shrink-0">
                            ▲
                          </span>
                          <span>{trap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Module Header & Primary Action */}
              <div className="p-5 sm:p-7 xl:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    <span>{track.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {activeDomain?.number} ({activeDomain?.weightPercentage}% exam weight)
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeLesson.estimatedMinutes} min study</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={() => onLaunchDomainQuiz(activeLesson.domainId)}
                      className="min-h-[42px] sm:min-h-[36px] px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                    >
                      Test This Domain
                    </button>
                    <button
                      onClick={() => onToggleLessonComplete(activeLesson.id)}
                      className={`min-h-[42px] sm:min-h-[36px] px-4 py-2 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                        isCompleted
                          ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                          : 'bg-amber-600 text-white hover:bg-amber-700'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      {isCompleted ? 'Completed' : 'Mark Lesson Complete'}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <h1 className="text-xl sm:text-2xl xl:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    {activeLesson.number}. {activeLesson.title}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[75ch]">
                    {activeLesson.coreObjective}
                  </p>
                </div>

                {/* Core Architectural Principles */}
                <div className="pt-5 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-3 gap-5">
                  {activeLesson.keyPrinciples.map((principle, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800/80 space-y-1.5"
                    >
                      <div className="text-xs font-mono tabular-nums text-amber-700 dark:text-amber-400">
                        0{idx + 1}. Principle
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {principle.heading}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {principle.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Architecture Flow Sandbox */}
              <div className="p-5 sm:p-7 xl:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
                      Interactive Architecture Walkthrough
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {activeLesson.interactiveFlow.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {activeLesson.interactiveFlow.subtitle}
                    </p>
                  </div>

                  {/* Step playback controls */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setActiveStepIndex(0)}
                      title="Reset to Step 1"
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      disabled={activeStepIndex === 0}
                      onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                      className="min-h-[40px] px-3.5 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-800 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      Previous Step
                    </button>
                    <button
                      disabled={activeStepIndex >= steps.length - 1}
                      onClick={() =>
                        setActiveStepIndex((i) => Math.min(steps.length - 1, i + 1))
                      }
                      className="min-h-[40px] px-3.5 py-1.5 text-xs font-medium bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 rounded-lg disabled:opacity-40 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                    >
                      Next Step
                    </button>
                  </div>
                </div>

                {/* Step Selector Nodes */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {steps.map((step, idx) => {
                    const isCurrent = idx === activeStepIndex;
                    return (
                      <button
                        key={step.stepNumber}
                        onClick={() => setActiveStepIndex(idx)}
                        className={`min-h-[60px] p-3.5 rounded-lg border text-left transition-colors ${
                          isCurrent
                            ? 'border-amber-600 dark:border-amber-500 bg-amber-50/50 dark:bg-amber-950/20'
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          <span>Stage 0{step.stepNumber}</span>
                          <span className="truncate ml-2">{step.actor}</span>
                        </div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 mt-1 line-clamp-1">
                          {step.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Step Stage Canvas */}
                <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                      Stage 0{currentStep.stepNumber}: {currentStep.title}
                    </h3>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Actor: {currentStep.actor}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {currentStep.detail}
                  </p>

                  {currentStep.payloadSnippet && (
                    <pre className="p-3.5 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
                      <code>{currentStep.payloadSnippet}</code>
                    </pre>
                  )}

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2 text-xs text-amber-800 dark:text-amber-300">
                    <span className="font-mono font-semibold shrink-0">
                      EXAM INVARIANT:
                    </span>
                    <span>{currentStep.examNote}</span>
                  </div>
                </div>
              </div>

              {/* Code & Schema Pattern Comparison */}
              <div className="p-5 sm:p-7 xl:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Implementation Pattern Analysis
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {activeLesson.codeComparison.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit">
                    <button
                      onClick={() => setCodeTab('side-by-side')}
                      className={`min-h-[36px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        codeTab === 'side-by-side'
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Compare Both
                    </button>
                    <button
                      onClick={() => setCodeTab('recommended')}
                      className={`min-h-[36px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        codeTab === 'recommended'
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Production Pattern
                    </button>
                    <button
                      onClick={() => setCodeTab('trap')}
                      className={`min-h-[36px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        codeTab === 'trap'
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Exam Trap
                    </button>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 ${
                    codeTab === 'side-by-side' ? 'lg:grid-cols-2' : ''
                  } gap-4`}
                >
                  {(codeTab === 'side-by-side' || codeTab === 'recommended') && (
                    <div className="border border-emerald-200 dark:border-emerald-900/60 rounded-lg overflow-hidden bg-slate-950">
                      <div className="px-4 py-2.5 bg-emerald-950/60 border-b border-emerald-900/50 text-xs font-mono text-emerald-300">
                        ● PASS PATTERN · {activeLesson.codeComparison.recommendedLabel}
                      </div>
                      <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
                        <code>{activeLesson.codeComparison.recommendedCode}</code>
                      </pre>
                    </div>
                  )}

                  {(codeTab === 'side-by-side' || codeTab === 'trap') && (
                    <div className="border border-rose-200 dark:border-rose-900/60 rounded-lg overflow-hidden bg-slate-950">
                      <div className="px-4 py-2.5 bg-rose-950/60 border-b border-rose-900/50 text-xs font-mono text-rose-300">
                        ▲ ANTI-PATTERN · {activeLesson.codeComparison.antiPatternLabel}
                      </div>
                      <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
                        <code>{activeLesson.codeComparison.antiPatternCode}</code>
                      </pre>
                    </div>
                  )}
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
                  <strong className="text-slate-900 dark:text-slate-100">
                    Why this matters on the exam:{' '}
                  </strong>
                  {activeLesson.codeComparison.explanation}
                </p>

                {/* Common Exam Distractors */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Common Pearson VUE Distractor Traps to Watch For
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    {activeLesson.examTraps.map((trap, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-rose-600 dark:text-rose-400 shrink-0">
                          0{i + 1}.
                        </span>
                        <span>{trap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};
