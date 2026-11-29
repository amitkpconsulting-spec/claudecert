import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Search, Shuffle } from 'lucide-react';
import {
  CertificationTrack,
  Flashcard,
  FlashcardConfidence,
} from '../types/curriculum';

interface FlashcardsViewProps {
  track: CertificationTrack;
  flashcards: Flashcard[];
  confidenceMap: Record<string, FlashcardConfidence>;
  onUpdateConfidence: (cardId: string, confidence: FlashcardConfidence) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  track,
  flashcards,
  confidenceMap,
  onUpdateConfidence,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'needs-review' | 'mastered'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShuffledIds(null);
  }, [track.id, statusFilter, searchQuery]);

  const filteredDeck = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = flashcards.filter((card) => {
      const conf = confidenceMap[card.id] || 'unseen';
      if (statusFilter === 'mastered' && conf !== 'mastered') return false;
      if (statusFilter === 'needs-review' && conf === 'mastered') return false;
      if (q) {
        return (
          card.frontPrompt.toLowerCase().includes(q) ||
          card.backAnswer.toLowerCase().includes(q) ||
          card.topic.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (!shuffledIds) return base;
    const map = new Map(base.map((c) => [c.id, c]));
    return shuffledIds.map((id) => map.get(id)).filter((c): c is Flashcard => Boolean(c));
  }, [flashcards, confidenceMap, statusFilter, searchQuery, shuffledIds]);

  const currentCard = filteredDeck[Math.min(currentIndex, Math.max(0, filteredDeck.length - 1))];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (!currentCard) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        setIsFlipped(false);
        setCurrentIndex((i) => (i + 1) % filteredDeck.length);
      } else if (e.code === 'ArrowLeft') {
        setIsFlipped(false);
        setCurrentIndex((i) => (i - 1 + filteredDeck.length) % filteredDeck.length);
      } else if (e.key === '1') {
        onUpdateConfidence(currentCard.id, 'review');
      } else if (e.key === '2') {
        onUpdateConfidence(currentCard.id, 'getting_there');
      } else if (e.key === '3') {
        onUpdateConfidence(currentCard.id, 'mastered');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentCard, filteredDeck.length, onUpdateConfidence]);

  const handleShuffle = () => {
    const ids = filteredDeck.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledIds(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleGrade = (confidence: FlashcardConfidence) => {
    if (!currentCard) return;
    onUpdateConfidence(currentCard.id, confidence);
    setIsFlipped(false);
    if (currentIndex < filteredDeck.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const masteredCount = flashcards.filter(
    (c) => confidenceMap[c.id] === 'mastered'
  ).length;

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="text-xs font-mono tabular-nums text-amber-700 dark:text-amber-400">
            {track.code} Active Recall Deck · {masteredCount}/{flashcards.length} Mastered
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            Spaced-Repetition Concept Flashcards
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-lg">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === 'all'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              All Cards ({flashcards.length})
            </button>
            <button
              onClick={() => setStatusFilter('needs-review')}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === 'needs-review'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              To Review ({flashcards.length - masteredCount})
            </button>
            <button
              onClick={() => setStatusFilter('mastered')}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === 'mastered'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Mastered ({masteredCount})
            </button>
          </div>

          <button
            onClick={handleShuffle}
            className="px-3.5 py-2 min-h-[40px] text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle Deck
          </button>
        </div>
      </div>

      {!currentCard ? (
        <div className="p-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No flashcards match this filter or search query.
          </p>
          <button
            onClick={() => {
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 min-h-[40px] text-xs font-medium bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 rounded-lg whitespace-nowrap shrink-0"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* Interactive Flip Card Stage (8 cols on lg) */}
          <div className="lg:col-span-8 space-y-5">
            <div
              onClick={() => setIsFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setIsFlipped((f) => !f);
              }}
              className="p-6 sm:p-8 md:p-10 min-h-[300px] sm:min-h-[340px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col justify-between cursor-pointer hover:border-amber-600/60 transition-colors select-none"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                <span>
                  Card {currentIndex + 1} of {filteredDeck.length} · {currentCard.topic}
                </span>
                <span>
                  {isFlipped ? 'ANSWER SIDE (Tap or Space to flip)' : 'PROMPT SIDE (Tap or Space to flip)'}
                </span>
              </div>

              <div className="my-6 sm:my-8 space-y-4">
                {!isFlipped ? (
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {currentCard.frontPrompt}
                  </h2>
                ) : (
                  <div className="space-y-4">
                    <div className="text-sm sm:text-base md:text-lg text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                      {currentCard.backAnswer}
                    </div>
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-amber-800 dark:text-amber-300">
                      EXAM RULE OF THUMB: {currentCard.keyRule}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800">
                <span className="font-mono">
                  Status:{' '}
                  {confidenceMap[currentCard.id] === 'mastered'
                    ? '● MASTERED'
                    : confidenceMap[currentCard.id] === 'getting_there'
                    ? '◐ GETTING THERE'
                    : confidenceMap[currentCard.id] === 'review'
                    ? '▲ REVIEW AGAIN'
                    : '○ UNSEEN'}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-amber-700 dark:text-amber-400">
                  <RotateCcw className="w-3.5 h-3.5" />
                  Tap to Flip Card
                </span>
              </div>
            </div>

            {/* Confidence Rating & Touch-Friendly Navigation Bar */}
            <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentIndex(
                      (i) => (i - 1 + filteredDeck.length) % filteredDeck.length
                    );
                  }}
                  className="px-3 py-2 min-h-[44px] border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs font-medium"
                  title="Previous Card (Left Arrow)"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="sm:hidden">Prev</span>
                </button>
                <span className="text-xs font-mono tabular-nums text-slate-500 sm:hidden">
                  {currentIndex + 1} / {filteredDeck.length}
                </span>
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentIndex((i) => (i + 1) % filteredDeck.length);
                  }}
                  className="px-3 py-2 min-h-[44px] border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs font-medium"
                  title="Next Card (Right Arrow)"
                >
                  <span className="sm:hidden">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full sm:w-auto">
                <button
                  onClick={() => handleGrade('review')}
                  className="px-3.5 py-2.5 min-h-[44px] text-xs font-medium border border-rose-300 dark:border-rose-900 text-rose-700 dark:text-rose-300 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors whitespace-nowrap shrink-0 text-center"
                >
                  [1] Review Again
                </button>
                <button
                  onClick={() => handleGrade('getting_there')}
                  className="px-3.5 py-2.5 min-h-[44px] text-xs font-medium border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors whitespace-nowrap shrink-0 text-center"
                >
                  [2] Getting There
                </button>
                <button
                  onClick={() => handleGrade('mastered')}
                  className="px-3.5 py-2.5 min-h-[44px] text-xs font-semibold bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 text-center"
                >
                  [3] Mastered
                </button>
              </div>
            </div>
          </div>

          {/* Deck Overview List with Search & Scrollable Container (4 cols on lg) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {track.code} Card Index ({filteredDeck.length})
                </h3>
                <span className="text-xs font-mono text-slate-500 hidden sm:inline">
                  Keys: Space · 1 · 2 · 3
                </span>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter cards by topic or concept..."
                  className="w-full pl-8 pr-3 py-2 min-h-[38px] text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-amber-600"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-[520px] overflow-y-auto">
              {filteredDeck.map((card, idx) => {
                const conf = confidenceMap[card.id] || 'unseen';
                const active = idx === currentIndex;
                return (
                  <button
                    key={card.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsFlipped(false);
                    }}
                    className={`w-full text-left p-4 transition-colors flex items-start justify-between gap-3 ${
                      active
                        ? 'bg-amber-50/70 dark:bg-amber-950/25'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {String(idx + 1).padStart(2, '0')} · {card.topic}
                      </div>
                      <p className="text-xs font-medium text-slate-900 dark:text-slate-100 line-clamp-2">
                        {card.frontPrompt}
                      </p>
                    </div>
                    <span className="text-xs font-mono shrink-0">
                      {conf === 'mastered'
                        ? '●'
                        : conf === 'getting_there'
                        ? '◐'
                        : conf === 'review'
                        ? '▲'
                        : '○'}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
