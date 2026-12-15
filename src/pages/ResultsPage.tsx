import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  RotateCcw,
  Star,
  Trophy,
} from 'lucide-react';
import { TOPIC_STEPS } from '../data/policeRanksData';
import { useAppState } from '../context/AppStateContext';
import { AnimatedCounter } from '../components/common/AnimatedCounter';

export const ResultsPage: React.FC = () => {
  const {
    progress,
    totalXp,
    totalStars,
    maxPossibleStars,
    completedStepCount,
    resetAllProgress,
  } = useAppState();
  const [confirmReset, setConfirmReset] = useState(false);

  const testedSteps = Object.values(progress.steps).filter(
    (s) => s.bestScorePercent > 0,
  );
  const averageScore =
    testedSteps.length > 0
      ? Math.round(
          testedSteps.reduce((acc, s) => acc + s.bestScorePercent, 0) /
            testedSteps.length,
        )
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-12 space-y-10"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
            Local Browser Academic Record · {progress.cadetGroupName}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F2342] dark:text-white mt-1">
            My Results
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            All XP, 3-star step achievements, seminar discussions, and projector match outcomes are saved locally.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 self-start cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset Local Progress
          </button>
        ) : (
          <div className="flex items-center gap-2 p-2 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/30">
            <span className="text-xs font-medium text-red-800 dark:text-red-200 px-1">
              Clear all saved scores?
            </span>
            <button
              type="button"
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
              }}
              className="px-3 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1 rounded bg-white dark:bg-[#0F1E36] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Summary KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0F1E36] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
        <div className="p-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Earned XP</p>
          <p className="mt-2 text-3xl font-bold text-amber-700 dark:text-amber-400">
            <AnimatedCounter value={totalXp} suffix=" XP" />
          </p>
        </div>

        <div className="p-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">Stars Collected</p>
          <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-[#0F2342] dark:text-white">
            {totalStars} / {maxPossibleStars}
          </p>
        </div>

        <div className="p-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">Steps Completed</p>
          <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-[#0F2342] dark:text-white">
            {completedStepCount} / {TOPIC_STEPS.length}
          </p>
        </div>

        <div className="p-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">Avg. Assessment Score</p>
          <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-[#0F2342] dark:text-white">
            {averageScore}%
          </p>
        </div>
      </section>

      {/* Step-by-Step Mastery Ledger */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0F2342] dark:text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          Step-by-Step Mastery Breakdown
        </h2>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] divide-y divide-slate-200 dark:divide-slate-800">
          {TOPIC_STEPS.map((step) => {
            const record = progress.steps[step.id];
            const stars = record?.stars ?? 0;
            return (
              <div
                key={step.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span>Step {String(step.order).padStart(2, '0')}</span>
                    <span aria-hidden="true">·</span>
                    <span>{step.bloomLevel}</span>
                    {record?.completed && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Mastered
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="font-bold text-[#0F2342] dark:text-white">
                    {step.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        className={`w-4 h-4 ${
                          n <= stars
                            ? 'fill-amber-500 text-amber-500'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                    ))}
                  </div>

                  <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 min-w-[78px]">
                    Best: {record?.bestScorePercent ?? 0}%
                  </span>

                  <span className="font-mono text-xs tabular-nums font-semibold text-amber-700 dark:text-amber-400 min-w-[68px]">
                    {record?.xpEarned ?? 0} XP
                  </span>

                  <Link
                    to={`/topic/${step.id}?tab=test`}
                    className="text-xs font-semibold text-[#0F2342] dark:text-amber-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    {record?.completed ? 'Review' : 'Take Test'} →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Classroom Arena Match Log */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0F2342] dark:text-white flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          Classroom Games Arena History
        </h2>

        {progress.arenaHistory.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-8 text-center space-y-3">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No classroom arena matches recorded yet.
            </p>
            <Link
              to="/arena"
              className="inline-block px-5 py-2.5 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 text-xs font-semibold"
            >
              Start a Split-Screen Duel
            </Link>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] divide-y divide-slate-200 dark:divide-slate-800">
            {progress.arenaHistory.map((match) => (
              <div
                key={match.id}
                className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
              >
                <div>
                  <p className="font-bold text-[#0F2342] dark:text-white">
                    {match.gameTitle}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {match.mode} · {match.date}
                  </p>
                </div>
                <div className="flex items-center gap-4 font-mono text-xs">
                  <span>
                    Winner:{' '}
                    <strong className="text-amber-700 dark:text-amber-400">
                      {match.winnerName}
                    </strong>
                  </span>
                  <span className="tabular-nums text-slate-600 dark:text-slate-300">
                    {match.teamAScore} – {match.teamBScore}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
};
