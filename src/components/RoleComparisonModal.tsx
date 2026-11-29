import React from 'react';
import { X } from 'lucide-react';
import { TRACK_LIST } from '../data/tracks';
import { TrackId } from '../types/curriculum';

interface RoleComparisonModalProps {
  isOpen: boolean;
  activeTrackId: TrackId;
  onSelectTrack: (trackId: TrackId) => void;
  onClose: () => void;
}

export const RoleComparisonModal: React.FC<RoleComparisonModalProps> = ({
  isOpen,
  activeTrackId,
  onSelectTrack,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-5xl w-full max-h-[88vh] overflow-y-auto p-6 md:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
              preporato/claude-certification-guide Role Decision Framework
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              Compare All Four Claude Certification Tracks
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close comparison modal"
            className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-mono">
                <th className="py-3 pr-4">Track Code</th>
                <th className="py-3 px-4">Target Profile & Roles</th>
                <th className="py-3 px-4">Exam Specs</th>
                <th className="py-3 px-4">Primary Technical Focus</th>
                <th className="py-3 pl-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {TRACK_LIST.map((t) => {
                const isCurrent = t.id === activeTrackId;
                return (
                  <tr key={t.id} className="align-top">
                    <td className="py-4 pr-4 font-mono whitespace-nowrap">
                      <div className="font-bold text-slate-900 dark:text-slate-100">
                        {t.code}
                      </div>
                      <div className="text-slate-500">{t.shortTitle}</div>
                    </td>
                    <td className="py-4 px-4 text-slate-700 dark:text-slate-300 space-y-1">
                      <div>{t.targetAudience}</div>
                      <div className="text-slate-500 font-mono">
                        {t.idealRoles.join(' · ')}
                      </div>
                    </td>
                    <td className="py-4 px-4 font-mono tabular-nums whitespace-nowrap text-slate-700 dark:text-slate-300">
                      <div>{t.examFormat.questionCount} questions</div>
                      <div>{t.examFormat.durationMinutes} minutes</div>
                      <div>Pass: {t.examFormat.passingScorePercent}%</div>
                    </td>
                    <td className="py-4 px-4 text-slate-600 dark:text-slate-400 max-w-xs">
                      {t.overview}
                    </td>
                    <td className="py-4 pl-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => {
                          onSelectTrack(t.id);
                          onClose();
                        }}
                        className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                          isCurrent
                            ? 'bg-emerald-700 text-white'
                            : 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:opacity-90'
                        }`}
                      >
                        {isCurrent ? 'Active Track' : `Select ${t.code}`}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
