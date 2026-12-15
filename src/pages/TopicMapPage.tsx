import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Star,
} from 'lucide-react';
import { POLICE_RANKS, TOPIC_STEPS } from '../data/policeRanksData';
import { useAppState } from '../context/AppStateContext';
import { RankInsigniaSvg } from '../components/svg/RankInsigniaSvg';
import { AnimatedCounter } from '../components/common/AnimatedCounter';
import { RankTier } from '../types/curriculum';

const TIER_FILTERS: { key: 'all' | RankTier; label: string }[] = [
  { key: 'all', label: 'All 13 Ranks' },
  { key: 'enlisted', label: 'Enlisted' },
  { key: 'sergeant', label: 'Sergeants' },
  { key: 'junior_officer', label: 'Junior Officers' },
  { key: 'senior_officer', label: 'Senior Officers' },
  { key: 'general', label: 'Generals' },
];

export const TopicMapPage: React.FC = () => {
  const {
    progress,
    totalXp,
    totalStars,
    maxPossibleStars,
    completedStepCount,
  } = useAppState();
  const [tierFilter, setTierFilter] = useState<'all' | RankTier>('all');

  const overallPercent = Math.round(
    (completedStepCount / TOPIC_STEPS.length) * 100,
  );

  const filteredRanks =
    tierFilter === 'all'
      ? POLICE_RANKS
      : POLICE_RANKS.filter((r) => r.tier === tierFilter);

  const nextUnfinishedStep =
    TOPIC_STEPS.find((step) => !progress.steps[step.id]?.completed) ??
    TOPIC_STEPS[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 space-y-12"
    >
      {/* Topic Map Header & Progress Summary */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Topic 01 Learning Path · 6 Sequential Steps · CEFR B1
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F2342] dark:text-white tracking-tight [text-wrap:balance]">
              Police Personnel Ranks and Uniforms in Uzbekistan
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Progress through visual rank recognition, uniform inspection, pair debates,
              and the final command assessment. Each step offers Lesson, Practice, Game, and Test modes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 shrink-0">
            <div className="flex items-center gap-6 text-sm">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Earned XP</p>
                <p className="text-2xl font-bold text-[#0F2342] dark:text-white">
                  <AnimatedCounter value={totalXp} suffix=" XP" />
                </p>
              </div>
              <div className="h-9 w-px bg-slate-200 dark:bg-slate-700" />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Stars</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-amber-600 dark:text-amber-400">
                  {totalStars} / {maxPossibleStars}
                </p>
              </div>
            </div>

            <Link
              to={`/topic/${nextUnfinishedStep.id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 font-semibold text-sm hover:bg-[#173664] dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              Continue Step {String(nextUnfinishedStep.order).padStart(2, '0')}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Clean Linear Completion Bar */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 mb-2">
            <span>Course Completion Progress</span>
            <span className="font-mono tabular-nums font-semibold">
              {completedStepCount} of {TOPIC_STEPS.length} steps mastered ({overallPercent}%)
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-amber-500 transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* 6-Step Visual Roadmap */}
      <section aria-label="Curriculum Steps Roadmap" className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
            Curriculum Roadmap (Steps 01 – 06)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            All steps are open for classroom projector navigation
          </p>
        </div>

        <div className="relative space-y-5">
          {/* Vertical Spine on Desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-8 top-8 bottom-8 w-px bg-slate-200 dark:bg-slate-800"
          />

          {TOPIC_STEPS.map((step) => {
            const record = progress.steps[step.id];
            const stars = record?.stars ?? 0;
            const isCompleted = record?.completed ?? false;
            const leadRank =
              POLICE_RANKS.find((r) => r.id === step.focusRankIds[0]) ??
              POLICE_RANKS[0];

            return (
              <div
                key={step.id}
                className="relative md:pl-20"
              >
                {/* Step Number Node on Spine */}
                <div
                  className={`hidden md:flex absolute left-3 top-7 w-10 h-10 rounded-full items-center justify-center font-mono text-sm font-bold border transition-colors ${
                    isCompleted
                      ? 'bg-amber-500 text-slate-950 border-amber-500'
                      : 'bg-white dark:bg-[#0F1E36] text-[#0F2342] dark:text-slate-200 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5" aria-label="Completed" />
                  ) : (
                    String(step.order).padStart(2, '0')
                  )}
                </div>

                {/* Step Card */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-5 sm:p-6 hover:border-amber-500/60 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex items-start gap-5">
                      {/* Mini SVG Insignia Visual Anchor */}
                      <div className="hidden sm:flex shrink-0 p-2.5 rounded-lg bg-slate-50 dark:bg-[#091322] border border-slate-200/70 dark:border-slate-800">
                        <RankInsigniaSvg rank={leadRank} size="sm" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono font-semibold text-[#0F2342] dark:text-amber-400">
                            Step {String(step.order).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Bloom Level: {step.bloomLevel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            {step.estimatedMinutes} min
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            Up to {step.maxXp} XP
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-[#0F2342] dark:text-white">
                          {step.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                          {step.subtitle}
                        </p>

                        <ul className="pt-1 space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          {step.objectives.slice(0, 2).map((obj, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-amber-600 dark:text-amber-400 font-bold">
                                –
                              </span>
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right Side: Stars & Mode Launchers */}
                    <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800 shrink-0">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex items-center gap-1"
                          aria-label={`${stars} out of 3 stars earned`}
                        >
                          {[1, 2, 3].map((n) => (
                            <Star
                              key={n}
                              className={`w-5 h-5 ${
                                n <= stars
                                  ? 'fill-amber-500 text-amber-500'
                                  : 'text-slate-300 dark:text-slate-700'
                              }`}
                            />
                          ))}
                        </div>
                        {record?.bestScorePercent ? (
                          <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                            Best: {record.bestScorePercent}%
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">Not tested</span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/topic/${step.id}?tab=lesson`}
                          className="px-3.5 py-2 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 text-xs font-semibold hover:bg-[#173664] dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
                        >
                          Open Lesson
                        </Link>
                        <Link
                          to={`/topic/${step.id}?tab=practice`}
                          className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                        >
                          Practice
                        </Link>
                        <Link
                          to={`/topic/${step.id}?tab=game`}
                          className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                        >
                          Game
                        </Link>
                        <Link
                          to={`/topic/${step.id}?tab=test`}
                          className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                        >
                          Test
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Complete 12-Rank Visual Reference Matrix */}
      <section className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
              Uzbekistan Police Rank Reference Chart
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Filter by personnel tier to inspect all 13 shoulder boards under Law O‘RQ-407
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter ranks by personnel tier"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800/80 rounded-lg"
          >
            {TIER_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={tierFilter === f.key}
                onClick={() => setTierFilter(f.key)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tierFilter === f.key
                    ? 'bg-white dark:bg-[#0F1E36] text-[#0F2342] dark:text-amber-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {filteredRanks.map((rank) => (
            <div
              key={rank.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-4 flex flex-col items-center text-center justify-between"
            >
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-3">
                {String(rank.order).padStart(2, '0')} · {rank.uzbekTitle}
              </p>
              <RankInsigniaSvg rank={rank} size="sm" />
              <div className="mt-3">
                <p className="text-sm font-bold text-[#0F2342] dark:text-white leading-snug">
                  {rank.englishTitle}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {rank.tierLabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
