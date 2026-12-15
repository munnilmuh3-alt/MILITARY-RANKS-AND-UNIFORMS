import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { PoliceRank } from '../../types/curriculum';
import { RankInsigniaSvg } from '../svg/RankInsigniaSvg';

interface FlipRankCardProps {
  rank: PoliceRank;
  showUzbekHint?: boolean;
}

export const FlipRankCard: React.FC<FlipRankCardProps> = ({
  rank,
  showUzbekHint = true,
}) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective-1200 h-[360px] w-full">
      <button
        type="button"
        onClick={() => setFlipped((prev) => !prev)}
        aria-pressed={flipped}
        aria-label={`${rank.englishTitle} flashcard. Press to flip.`}
        className={`relative w-full h-full text-left preserve-3d transition-transform duration-500 ease-out rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Face */}
        <div className="absolute inset-0 backface-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span>Rank {String(rank.order).padStart(2, '0')}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{rank.tierLabel}</span>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center py-2">
            <RankInsigniaSvg rank={rank} size="md" />
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-end justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 leading-tight">
                {rank.englishTitle}
              </h3>
              {showUzbekHint && (
                <p className="text-sm text-amber-700 dark:text-amber-400 font-medium mt-0.5">
                  {rank.uzbekTitle}
                </p>
              )}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              Flip
            </span>
          </div>
        </div>

        {/* Back Face */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl border border-amber-500/40 dark:border-amber-500/30 bg-[#0F2342] text-slate-100 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between text-xs text-amber-300 font-mono">
              <span>{rank.uzbekTitle}</span>
              <span>{rank.phonetic}</span>
            </div>
            <h3 className="text-xl font-bold text-white mt-1.5">
              {rank.englishTitle}
            </h3>

            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <p className="text-xs font-semibold text-amber-300/90 mb-0.5">
                  Command & Duties
                </p>
                <p className="text-slate-200 text-xs sm:text-sm">
                  {rank.commandScope}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-amber-300/90 mb-0.5">
                  B1 Academic Usage
                </p>
                <p className="text-slate-100 italic text-xs sm:text-sm">
                  “{rank.b1Sentence}”
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
            <span className="truncate pr-2">{rank.uniformNote}</span>
            <span className="inline-flex items-center gap-1 text-amber-300 whitespace-nowrap shrink-0">
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              Front
            </span>
          </div>
        </div>
      </button>
    </div>
  );
};
