import React, { useEffect, useMemo, useState } from 'react';
import { Check, Flag, RotateCcw, Timer } from 'lucide-react';
import {
  CertificationTrack,
  ExamQuestion,
  QuestionSourceSet,
  QuizAttemptRecord,
} from '../types/curriculum';

interface PracticeExamViewProps {
  track: CertificationTrack;
  questions: ExamQuestion[];
  initialDomainFilter?: string;
  quizAttempts: QuizAttemptRecord[];
  onRecordQuizAttempt: (attempt: QuizAttemptRecord) => void;
}

const SOURCE_LABELS: Record<QuestionSourceSet | 'all', string> = {
  all: 'Full Combined Question Bank',
  'mock-1': 'Mock Exam 1 (Timed Paper 1)',
  'mock-2': 'Mock Exam 2 (Timed Paper 2)',
  'mock-3': 'Mock Exam 3 (Timed Paper 3)',
  practice: 'Official Blueprint Practice Bank',
  preporato: 'Preporato Reference Practice Set',
};

export const PracticeExamView: React.FC<PracticeExamViewProps> = ({
  track,
  questions,
  initialDomainFilter = 'all',
  quizAttempts,
  onRecordQuizAttempt,
}) => {
  const [sourceFilter, setSourceFilter] = useState<QuestionSourceSet | 'all'>('mock-1');
  const [domainFilter, setDomainFilter] = useState<string>(initialDomainFilter);
  const [mode, setMode] = useState<'study' | 'timed'>('study');
  const [sessionActive, setSessionActive] = useState<boolean>(false);
  const [sessionSubmitted, setSessionSubmitted] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'flagged'>('all');

  useEffect(() => {
    setDomainFilter(initialDomainFilter);
    if (initialDomainFilter !== 'all') {
      setSourceFilter('all');
    }
  }, [initialDomainFilter]);

  const sourceFilteredQuestions = useMemo(() => {
    if (sourceFilter === 'all') return questions;
    return questions.filter((q) => q.source === sourceFilter);
  }, [questions, sourceFilter]);

  const activeQuestions = useMemo(() => {
    if (domainFilter === 'all') return sourceFilteredQuestions;
    return sourceFilteredQuestions.filter((q) => q.domainId === domainFilter);
  }, [sourceFilteredQuestions, domainFilter]);

  const timeLimitSeconds = activeQuestions.length * 120; // 2 min per item (official Pearson VUE pacing)

  useEffect(() => {
    if (!sessionActive || sessionSubmitted) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (mode === 'timed' && prev + 1 >= timeLimitSeconds) {
          return timeLimitSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [sessionActive, sessionSubmitted, mode, timeLimitSeconds]);

  const startSession = () => {
    setSelectedAnswers({});
    setRevealedQuestions({});
    setFlaggedQuestions({});
    setCurrentIndex(0);
    setElapsedSeconds(0);
    setSessionSubmitted(false);
    setSessionActive(true);
    setReviewFilter('all');
  };

  const submitExam = () => {
    if (sessionSubmitted) return;
    let correctCount = 0;
    const domainScores: Record<string, { correct: number; total: number }> = {};

    for (const q of activeQuestions) {
      if (!domainScores[q.domainId]) {
        domainScores[q.domainId] = { correct: 0, total: 0 };
      }
      domainScores[q.domainId].total += 1;
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount += 1;
        domainScores[q.domainId].correct += 1;
      }
    }

    const total = activeQuestions.length || 1;
    const percentage = Math.round((correctCount / total) * 100);

    const record: QuizAttemptRecord = {
      id: `attempt-${Date.now()}`,
      trackId: track.id,
      timestamp: new Date().toISOString(),
      mode,
      sourceSet: SOURCE_LABELS[sourceFilter],
      domainFilter,
      scoreCount: correctCount,
      totalQuestions: activeQuestions.length,
      percentage,
      durationSeconds: elapsedSeconds,
      domainScores,
    };

    setSessionSubmitted(true);
    onRecordQuizAttempt(record);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const trackAttempts = useMemo(
    () => quizAttempts.filter((a) => a.trackId === track.id),
    [quizAttempts, track.id]
  );

  if (!sessionActive) {
    const sourceOptions: (QuestionSourceSet | 'all')[] = [
      'mock-1',
      'mock-2',
      'mock-3',
      'practice',
      'preporato',
      'all',
    ];

    return (
      <div className="space-y-6 md:space-y-8">
        {/* Exam Configuration Panel */}
        <div className="p-5 sm:p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
              {track.code} Scenario Assessment Simulator · {questions.length} Total Track Items
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              Mock Exams & Blueprint Practice Bank
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-[75ch]">
              Includes all three timed Mock Exam papers and the 35-item Blueprint Practice Bank from{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">
                Amey-Thakur/CLAUDE-CERTIFICATIONS
              </span>{' '}
              plus the scenario practice items from{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">
                preporato/claude-certification-guide
              </span>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            {/* Step 1: Select Mock Exam or Practice Bank (4 cols on lg) */}
            <div className="lg:col-span-4 space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                1. Select Exam Paper or Question Bank
              </label>
              <div className="space-y-1.5">
                {sourceOptions.map((src) => {
                  const count =
                    src === 'all'
                      ? questions.length
                      : questions.filter((q) => q.source === src).length;
                  return (
                    <button
                      key={src}
                      onClick={() => {
                        setSourceFilter(src);
                        setDomainFilter('all');
                      }}
                      className={`w-full text-left px-3.5 py-2.5 min-h-[42px] text-xs rounded-lg border transition-colors flex items-center justify-between ${
                        sourceFilter === src
                          ? 'border-amber-600 bg-amber-50/60 dark:bg-amber-950/30 text-slate-900 dark:text-slate-100 font-medium'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="truncate pr-2">{SOURCE_LABELS[src]}</span>
                      <span className="font-mono tabular-nums shrink-0">{count} Qs</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Filter by Official Blueprint Domain (4 cols on lg) */}
            <div className="lg:col-span-4 space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                2. Filter by Official Blueprint Domain
              </label>
              <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
                <button
                  onClick={() => setDomainFilter('all')}
                  className={`w-full text-left px-3.5 py-2.5 min-h-[42px] text-xs rounded-lg border transition-colors flex items-center justify-between ${
                    domainFilter === 'all'
                      ? 'border-amber-600 bg-amber-50/60 dark:bg-amber-950/30 text-slate-900 dark:text-slate-100 font-medium'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>All Blueprint Domains</span>
                  <span className="font-mono tabular-nums">
                    {sourceFilteredQuestions.length} Qs
                  </span>
                </button>
                {track.domains.map((dom) => {
                  const count = sourceFilteredQuestions.filter(
                    (q) => q.domainId === dom.id
                  ).length;
                  return (
                    <button
                      key={dom.id}
                      onClick={() => setDomainFilter(dom.id)}
                      className={`w-full text-left px-3.5 py-2.5 min-h-[42px] text-xs rounded-lg border transition-colors flex items-center justify-between ${
                        domainFilter === dom.id
                          ? 'border-amber-600 bg-amber-50/60 dark:bg-amber-950/30 text-slate-900 dark:text-slate-100 font-medium'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="truncate pr-2">
                        {dom.title} ({dom.weightPercentage}%)
                      </span>
                      <span className="font-mono tabular-nums shrink-0">{count} Qs</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Delivery Mode & Launch (4 cols on lg, full width on md) */}
            <div className="md:col-span-2 lg:col-span-4 space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  3. Select Delivery Mode
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  <button
                    onClick={() => setMode('study')}
                    className={`p-3.5 rounded-lg border text-left transition-colors ${
                      mode === 'study'
                        ? 'border-amber-600 bg-amber-50/60 dark:bg-amber-950/30'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Interactive Study Mode
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Immediate answer verification with full rationale breakdown after each item.
                    </p>
                  </button>

                  <button
                    onClick={() => setMode('timed')}
                    className={`p-3.5 rounded-lg border text-left transition-colors ${
                      mode === 'timed'
                        ? 'border-amber-600 bg-amber-50/60 dark:bg-amber-950/30'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Timed Proctored Simulation
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Pearson VUE 2-min/item clock ({formatTime(timeLimitSeconds)}), flagging, and end-of-exam score sheet.
                    </p>
                  </button>
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg space-y-1.5 text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
                <div className="flex justify-between gap-2">
                  <span>Selected Paper:</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {SOURCE_LABELS[sourceFilter]}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Passing Score:</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {track.examFormat.scaledPassingScore} ({track.examFormat.passingScorePercent}%)
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Active Question Count:</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {activeQuestions.length} Items
                  </span>
                </div>
              </div>

              <button
                onClick={startSession}
                disabled={activeQuestions.length === 0}
                className="w-full py-3 px-4 min-h-[46px] text-sm font-semibold bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                Start {track.code} Session ({activeQuestions.length} Items)
              </button>
            </div>
          </div>
        </div>

        {/* Historical Attempt Log Table */}
        <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Recent {track.code} Assessment Attempts
            </h2>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {trackAttempts.length} logged
            </span>
          </div>

          {trackAttempts.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
              No completed attempts yet for {track.code}. Select Mock Exam 1, 2, 3 or the Practice Bank above to begin.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-mono">
                    <th className="py-2.5 pr-4">Date</th>
                    <th className="py-2.5 px-4">Exam Paper</th>
                    <th className="py-2.5 px-4">Mode</th>
                    <th className="py-2.5 px-4 text-right">Score</th>
                    <th className="py-2.5 px-4 text-right">Duration</th>
                    <th className="py-2.5 pl-4 text-right">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums">
                  {trackAttempts.slice(0, 10).map((att) => {
                    const passed =
                      att.percentage >= track.examFormat.passingScorePercent;
                    return (
                      <tr key={att.id}>
                        <td className="py-2.5 pr-4 text-slate-700 dark:text-slate-300">
                          {new Date(att.timestamp).toLocaleDateString()}
                        </td>
                        <td className="py-2.5 px-4 text-slate-700 dark:text-slate-300">
                          {att.sourceSet || 'Practice Session'}
                        </td>
                        <td className="py-2.5 px-4 text-slate-600 dark:text-slate-400">
                          {att.mode === 'timed' ? 'Timed Exam' : 'Study Drill'}
                        </td>
                        <td className="py-2.5 px-4 text-right font-semibold text-slate-900 dark:text-slate-100">
                          {att.scoreCount}/{att.totalQuestions} ({att.percentage}%)
                        </td>
                        <td className="py-2.5 px-4 text-right text-slate-500">
                          {formatTime(att.durationSeconds)}
                        </td>
                        <td className="py-2.5 pl-4 text-right">
                          {passed ? (
                            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                              ● PASS (≥720)
                            </span>
                          ) : (
                            <span className="text-rose-600 dark:text-rose-400 font-semibold">
                              ▲ REVIEW NEEDED
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Post-Submission Results & Rationale Review Screen
  if (sessionSubmitted) {
    const correctCount = activeQuestions.filter(
      (q) => selectedAnswers[q.id] === q.correctIndex
    ).length;
    const percentage = Math.round(
      (correctCount / (activeQuestions.length || 1)) * 100
    );
    const passed = percentage >= track.examFormat.passingScorePercent;

    const domainPerformance = track.domains
      .map((dom) => {
        const domainQs = activeQuestions.filter((q) => q.domainId === dom.id);
        const domainCorrect = domainQs.filter(
          (q) => selectedAnswers[q.id] === q.correctIndex
        ).length;
        const pct = domainQs.length
          ? Math.round((domainCorrect / domainQs.length) * 100)
          : 0;
        return {
          ...dom,
          total: domainQs.length,
          correct: domainCorrect,
          pct,
        };
      })
      .filter((d) => d.total > 0);

    const filteredReviewQuestions = activeQuestions.filter((q) => {
      if (reviewFilter === 'incorrect') {
        return selectedAnswers[q.id] !== q.correctIndex;
      }
      if (reviewFilter === 'flagged') {
        return Boolean(flaggedQuestions[q.id]);
      }
      return true;
    });

    return (
      <div className="space-y-6 md:space-y-8">
        <div className="p-5 sm:p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {track.code} · {SOURCE_LABELS[sourceFilter]} · Duration {formatTime(elapsedSeconds)}
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                Score: {correctCount} / {activeQuestions.length} ({percentage}%) ·{' '}
                {passed ? (
                  <span className="text-emerald-700 dark:text-emerald-400">
                    ● PASS THRESHOLD MET (≥720/1000)
                  </span>
                ) : (
                  <span className="text-rose-600 dark:text-rose-400">
                    ▲ BELOW {track.examFormat.passingScorePercent}% TARGET
                  </span>
                )}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setSessionActive(false)}
                className="px-4 py-2 min-h-[42px] text-xs font-medium border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                Choose Another Paper
              </button>
              <button
                onClick={startSession}
                className="px-4 py-2 min-h-[42px] text-xs font-medium bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake Paper
              </button>
            </div>
          </div>

          {/* Domain Score Breakdown Grid on Tablet & Monitor */}
          {domainPerformance.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              {domainPerformance.map((dom) => (
                <div
                  key={dom.id}
                  className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                      {dom.title}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      Blueprint Weight: {dom.weightPercentage}%
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums shrink-0">
                    <div
                      className={`text-sm font-bold ${
                        dom.pct >= track.examFormat.passingScorePercent
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {dom.pct}%
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {dom.correct}/{dom.total}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Review Filter Controls */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit">
            <button
              onClick={() => setReviewFilter('all')}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                reviewFilter === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              All Questions ({activeQuestions.length})
            </button>
            <button
              onClick={() => setReviewFilter('incorrect')}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                reviewFilter === 'incorrect'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Incorrect ({activeQuestions.length - correctCount})
            </button>
            <button
              onClick={() => setReviewFilter('flagged')}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                reviewFilter === 'flagged'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Flagged ({Object.values(flaggedQuestions).filter(Boolean).length})
            </button>
          </div>
        </div>

        {/* Detailed Question-by-Question Breakdown */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {filteredReviewQuestions.map((q, idx) => {
            const userChoice = selectedAnswers[q.id];
            const isCorrect = userChoice === q.correctIndex;
            const dom = track.domains.find((d) => d.id === q.domainId);
            return (
              <div
                key={q.id}
                className="p-5 sm:p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    <span className="truncate">
                      Item {idx + 1} · {q.domainName || dom?.title} · {q.source || 'practice'}
                    </span>
                    <span
                      className={`shrink-0 ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                          : 'text-rose-600 dark:text-rose-400 font-semibold'
                      }`}
                    >
                      {isCorrect ? '● CORRECT' : '▲ INCORRECT'}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">
                    {q.scenario}
                  </p>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isTarget = optIdx === q.correctIndex;
                      const isChosen = optIdx === userChoice;
                      return (
                        <div
                          key={optIdx}
                          className={`p-3.5 rounded-lg border text-xs space-y-1 ${
                            isTarget
                              ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/25 text-slate-900 dark:text-slate-100'
                              : isChosen
                              ? 'border-rose-600 bg-rose-50/50 dark:bg-rose-950/25 text-slate-900 dark:text-slate-100'
                              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          <div className="font-semibold">
                            {String.fromCharCode(65 + optIdx)}. {opt}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs text-slate-700 dark:text-slate-300 space-y-1">
                  <div className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                    OFFICIAL RATIONALE (Correct: {String.fromCharCode(65 + q.correctIndex)}):
                  </div>
                  <p className="leading-relaxed">{q.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Question Runner — Responsive Split Workbench (Mobile Stack / Tablet & Monitor 12-Col Split)
  const currentQuestion = activeQuestions[currentIndex] || activeQuestions[0];
  const currentDomain = track.domains.find(
    (d) => d.id === currentQuestion.domainId
  );
  const chosenOption = selectedAnswers[currentQuestion.id];
  const isRevealed =
    mode === 'study' && Boolean(revealedQuestions[currentQuestion.id]);
  const isFlagged = Boolean(flaggedQuestions[currentQuestion.id]);
  const answeredCount = Object.keys(selectedAnswers).length;
  const flaggedCount = Object.values(flaggedQuestions).filter(Boolean).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
      {/* Main Question & Option Selection Stage (8 cols on lg, 9 cols on xl) */}
      <div className="lg:col-span-8 xl:col-span-9 space-y-5">
        {/* Compact Header Strip */}
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              Question {currentIndex + 1} of {activeQuestions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{currentQuestion.domainName || currentDomain?.title}</span>
            {currentQuestion.source && (
              <>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.source}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() =>
                setFlaggedQuestions((prev) => ({
                  ...prev,
                  [currentQuestion.id]: !prev[currentQuestion.id],
                }))
              }
              className={`px-3 py-1.5 min-h-[38px] text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                isFlagged
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              {isFlagged ? 'Flagged' : 'Flag for Review'}
            </button>
          </div>
        </div>

        {/* Question Scenario & Touch-Friendly Answer Cards */}
        <div className="p-5 sm:p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-6">
          <p className="text-base md:text-lg font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">
            {currentQuestion.scenario}
          </p>

          <div className="space-y-3">
            {currentQuestion.options.map((optionText, idx) => {
              const isSelected = chosenOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let borderClass =
                'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50';
              if (isRevealed) {
                if (isCorrectOption) {
                  borderClass =
                    'border-emerald-600 bg-emerald-50/60 dark:bg-emerald-950/30';
                } else if (isSelected) {
                  borderClass =
                    'border-rose-600 bg-rose-50/60 dark:bg-rose-950/30';
                }
              } else if (isSelected) {
                borderClass =
                  'border-amber-600 bg-amber-50/60 dark:bg-amber-950/30';
              }

              return (
                <button
                  key={idx}
                  onClick={() =>
                    setSelectedAnswers((prev) => ({
                      ...prev,
                      [currentQuestion.id]: idx,
                    }))
                  }
                  className={`w-full text-left p-4 min-h-[54px] rounded-lg border transition-colors flex items-start gap-3.5 ${borderClass}`}
                >
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0 mt-0.5">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <div className="space-y-1.5 text-sm">
                    <div className="text-slate-900 dark:text-slate-100 font-medium leading-relaxed">
                      {optionText}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Study Mode Rationale Box */}
          {mode === 'study' && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {!isRevealed ? (
                <button
                  disabled={chosenOption === undefined}
                  onClick={() =>
                    setRevealedQuestions((prev) => ({
                      ...prev,
                      [currentQuestion.id]: true,
                    }))
                  }
                  className="px-4 py-2.5 min-h-[44px] text-xs font-semibold bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:opacity-40 transition-colors flex items-center gap-1.5 w-fit whitespace-nowrap shrink-0"
                >
                  <Check className="w-3.5 h-3.5" />
                  Check Answer & Show Rationale
                </button>
              ) : (
                <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs text-slate-700 dark:text-slate-300 space-y-1.5 w-full">
                  <div className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                    OFFICIAL RATIONALE (Correct Option: {String.fromCharCode(65 + currentQuestion.correctIndex)}):
                  </div>
                  <p className="leading-relaxed">{currentQuestion.explanation}</p>
                </div>
              )}
            </div>
          )}

          {/* Prev / Next Navigation Controls */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            <button
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2.5 min-h-[44px] text-xs font-medium border border-slate-200 dark:border-slate-800 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Previous Question
            </button>

            <span className="text-xs font-mono tabular-nums text-slate-500">
              {answeredCount} of {activeQuestions.length} Answered
            </span>

            {currentIndex < activeQuestions.length - 1 ? (
              <button
                onClick={() =>
                  setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))
                }
                className="px-4 py-2.5 min-h-[44px] text-xs font-medium bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={submitExam}
                className="px-4 py-2.5 min-h-[44px] text-xs font-semibold bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
              >
                Submit & View Report
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right Sticky Exam Control & Question Matrix Deck (4 cols on lg, 3 cols on xl) */}
      <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
        {/* Live Timer & Pacing */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-0.5">
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {mode === 'timed' ? 'REMAINING EXAM TIME' : 'ELAPSED SESSION TIME'}
            </div>
            <div className="flex items-center gap-2 text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
              <Timer className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                {mode === 'timed'
                  ? formatTime(Math.max(0, timeLimitSeconds - elapsedSeconds))
                  : formatTime(elapsedSeconds)}
              </span>
            </div>
          </div>

          <button
            onClick={submitExam}
            className="px-3.5 py-2 min-h-[40px] text-xs font-semibold bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Finish & Grade
          </button>
        </div>

        {/* Status Summary Strip */}
        <div className="grid grid-cols-3 gap-2 text-center font-mono tabular-nums text-xs">
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="font-bold text-slate-900 dark:text-slate-100">
              {answeredCount}
            </div>
            <div className="text-[11px] text-slate-500">Answered</div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="font-bold text-slate-900 dark:text-slate-100">
              {activeQuestions.length - answeredCount}
            </div>
            <div className="text-[11px] text-slate-500">Unanswered</div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="font-bold text-amber-700 dark:text-amber-400">
              {flaggedCount}
            </div>
            <div className="text-[11px] text-slate-500">Flagged</div>
          </div>
        </div>

        {/* Interactive Question Number Navigator Matrix */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Question Navigator</span>
            <span className="font-mono text-[11px] font-normal text-slate-500">
              Tap to jump
            </span>
          </div>
          <div className="grid grid-cols-6 sm:grid-cols-10 lg:grid-cols-5 gap-1.5 max-h-64 overflow-y-auto pr-1">
            {activeQuestions.map((q, idx) => {
              const answered = selectedAnswers[q.id] !== undefined;
              const flagged = Boolean(flaggedQuestions[q.id]);
              const current = idx === currentIndex;
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-9 rounded-md text-xs font-mono tabular-nums transition-colors flex items-center justify-center relative ${
                    current
                      ? 'bg-amber-600 text-white font-semibold'
                      : flagged
                      ? 'border border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-medium'
                      : answered
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                      : 'border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
};
