import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Gamepad2,
  GraduationCap,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  ACADEMIC_SOURCES,
  POLICE_RANKS,
  TOPIC_STEPS,
} from '../data/policeRanksData';
import { RankInsigniaSvg } from '../components/svg/RankInsigniaSvg';
import { useAppState } from '../context/AppStateContext';
import { AnimatedCounter } from '../components/common/AnimatedCounter';

const HERO_SHOWCASE_IDS = [
  'private',
  'sergeant',
  'lieutenant',
  'captain',
  'major',
  'colonel',
  'major-general',
  'colonel-general',
];

export const HomePage: React.FC = () => {
  const { totalXp, completedStepCount, progress } = useAppState();
  const [previewRankId, setPreviewRankId] = useState<string>('lieutenant');

  const previewRank =
    POLICE_RANKS.find((r) => r.id === previewRankId) ?? POLICE_RANKS[5];

  const showcaseRanks = POLICE_RANKS.filter((r) =>
    HERO_SHOWCASE_IDS.includes(r.id),
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8 space-y-16"
    >
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between py-2">
          <div>
            <p className="text-xs sm:text-sm font-medium text-amber-700 dark:text-amber-400 tracking-wide">
              Topic 01 · Academy of the Ministry of Internal Affairs · CEFR B1
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F2342] dark:text-white leading-[1.12] [text-wrap:balance]">
              Police Personnel Ranks and Uniforms in Uzbekistan
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              An academic, projector-ready English course built for 1st-year cadets.
              Inspect authentic shoulder board insignia, practice uniform terminology,
              debate real protocol cases in pairs, and compete on one shared classroom screen.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/map"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0F2342] text-white font-semibold text-sm sm:text-base hover:bg-[#173664] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                Explore Topic Map
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/arena"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E36] text-[#0F2342] dark:text-slate-100 font-semibold text-sm sm:text-base hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <Gamepad2 className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                Classroom Games Arena
              </Link>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span>{progress.cadetGroupName}</span>
            <span aria-hidden="true">·</span>
            <span>Bloom’s Higher-Order Tasks</span>
            <span aria-hidden="true">·</span>
            <span>Local Progress Saved Automatically</span>
          </div>
        </div>

        {/* Interactive Visual Insignia Showcase */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-base font-bold text-[#0F2342] dark:text-white">
                Interactive Shoulder Board Inspector
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Select a rank below to inspect its official insignia
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
              {String(previewRank.order).padStart(2, '0')} / 13
            </span>
          </div>

          <div className="py-6 flex flex-col sm:flex-row items-center gap-6">
            <div className="shrink-0 p-4 rounded-xl bg-slate-50 dark:bg-[#091322] border border-slate-200/80 dark:border-slate-800 flex items-center justify-center">
              <RankInsigniaSvg rank={previewRank} size="md" />
            </div>

            <div className="space-y-2.5 text-center sm:text-left">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {previewRank.tierLabel} · {previewRank.phonetic}
              </p>
              <h3 className="text-2xl font-bold text-[#0F2342] dark:text-white leading-tight">
                {previewRank.englishTitle}
              </h3>
              <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">
                Uzbek Equivalent: {previewRank.uzbekTitle}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {previewRank.b1Sentence}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <div
              role="tablist"
              aria-label="Quick rank preview selector"
              className="flex flex-wrap gap-1.5"
            >
              {showcaseRanks.map((rank) => {
                const active = rank.id === previewRank.id;
                return (
                  <button
                    key={rank.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPreviewRankId(rank.id)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                      active
                        ? 'bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950'
                        : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {rank.uzbekTitle}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Quantitative Academic KPI Strip */}
      <section
        aria-label="Course Structure Overview"
        className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0F1E36] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800"
      >
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Official Ranks Covered
          </p>
          <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-[#0F2342] dark:text-white">
            13
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Private through Colonel General (O‘RQ-407)
          </p>
        </div>

        <div className="p-6">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Curriculum Learning Path
          </p>
          <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-[#0F2342] dark:text-white">
            {completedStepCount} / {TOPIC_STEPS.length}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Structured sequential steps completed
          </p>
        </div>

        <div className="p-6">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Projector Classroom Games
          </p>
          <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-[#0F2342] dark:text-white">
            4
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Split-screen & turn-based team modes
          </p>
        </div>

        <div className="p-6">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Cadet Academic Score
          </p>
          <p className="mt-2 text-3xl font-bold text-amber-700 dark:text-amber-400">
            <AnimatedCounter value={totalXp} suffix=" XP" />
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Stored locally in browser memory
          </p>
        </div>
      </section>

      {/* Methodology & Classroom Design */}
      <section className="space-y-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2342] dark:text-white [text-wrap:balance]">
            Built for Classroom Projectors and Active Cadet Seminars
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Every module integrates visual insignia decoding, B1 academic English drills,
            and non-traditional pair or small-group speaking tasks aligned with Bloom’s Taxonomy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 flex flex-col justify-between">
            <div>
              <ShieldCheck className="w-6 h-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-[#0F2342] dark:text-white">
                01. Visual SVG Insignia & 3D Cards
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Vector shoulder boards and an interactive uniform anatomy blueprint clarify
                transverse bars, longitudinal stripes, and star geometry from any seat in the hall.
              </p>
            </div>
            <Link
              to="/topic/step-1-enlisted-sergeants"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] dark:text-amber-400 hover:underline"
            >
              Open Step 01 Lesson
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 flex flex-col justify-between">
            <div>
              <Users className="w-6 h-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-[#0F2342] dark:text-white">
                02. Pair & Small-Group Cases
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Cadets analyze inspection dilemmas, debate uniform policy, and deliver 30-second
                English briefings using Bloom’s Analyze, Evaluate, and Create rubrics.
              </p>
            </div>
            <Link
              to="/topic/step-5-case-seminar"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] dark:text-amber-400 hover:underline"
            >
              Explore Case Seminar
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 flex flex-col justify-between">
            <div>
              <Gamepad2 className="w-6 h-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-[#0F2342] dark:text-white">
                03. Single-Screen Team Arena
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Designed specifically for classrooms with one central projector: split-screen
                team duels, rapid rank identification, and discussion challenges with live scoring.
              </p>
            </div>
            <Link
              to="/arena"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] dark:text-amber-400 hover:underline"
            >
              Enter Games Arena
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Navigation Directory Cards */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
              Course Workspaces
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Jump directly to any module in the EMGLISH platform
            </p>
          </div>
          <Link
            to="/map"
            className="text-sm font-semibold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0"
          >
            View All 6 Steps →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          <Link
            to="/map"
            className="group p-4 rounded-lg border border-slate-200/80 dark:border-slate-800 hover:border-amber-500/60 transition-colors"
          >
            <Compass className="w-5 h-5 text-[#0F2342] dark:text-amber-400" aria-hidden="true" />
            <h3 className="mt-3 font-bold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
              Topic Map
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              6-step learning path with XP milestones and 3-star mastery.
            </p>
          </Link>

          <Link
            to="/topic/step-4-uniform-anatomy"
            className="group p-4 rounded-lg border border-slate-200/80 dark:border-slate-800 hover:border-amber-500/60 transition-colors"
          >
            <Layers className="w-5 h-5 text-[#0F2342] dark:text-amber-400" aria-hidden="true" />
            <h3 className="mt-3 font-bold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
              Uniform Anatomy
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Interactive SVG inspection of peaked cap, tunic, chevron, and belt.
            </p>
          </Link>

          <Link
            to="/teacher"
            className="group p-4 rounded-lg border border-slate-200/80 dark:border-slate-800 hover:border-amber-500/60 transition-colors"
          >
            <GraduationCap className="w-5 h-5 text-[#0F2342] dark:text-amber-400" aria-hidden="true" />
            <h3 className="mt-3 font-bold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
              Teacher Room
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Lesson methodology, Bloom’s rubrics, discussion prompts, and answer keys.
            </p>
          </Link>

          <Link
            to="/results"
            className="group p-4 rounded-lg border border-slate-200/80 dark:border-slate-800 hover:border-amber-500/60 transition-colors"
          >
            <BookOpen className="w-5 h-5 text-[#0F2342] dark:text-amber-400" aria-hidden="true" />
            <h3 className="mt-3 font-bold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
              My Results
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Cadet XP ledger, step stars, arena match logs, and completion profile.
            </p>
          </Link>
        </div>
      </section>

      {/* Authentic Academic & Regulatory Sources */}
      <section aria-labelledby="sources-heading" className="space-y-4">
        <h2
          id="sources-heading"
          className="text-xl font-bold text-[#0F2342] dark:text-white"
        >
          Academic & Legal Reference List
        </h2>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] divide-y divide-slate-100 dark:divide-slate-800">
          {ACADEMIC_SOURCES.map((src, index) => (
            <div
              key={src.id}
              className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
            >
              <div>
                <p className="font-medium text-slate-900 dark:text-slate-100">
                  {String(index + 1).padStart(2, '0')}. {src.citation}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {src.publisher}
                </p>
              </div>
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                {src.category} · {src.year}
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
