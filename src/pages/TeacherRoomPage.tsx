import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  Monitor,
  SlidersHorizontal,
} from 'lucide-react';
import { TOPIC_STEPS } from '../data/policeRanksData';
import { useAppState } from '../context/AppStateContext';

const LESSON_TIMELINE = [
  {
    phase: '00–12 min',
    stage: 'Visual Lead-In & Rank Decoding',
    activity: 'Project Home Inspector & Step 01–03 3D Flip Cards; drill pronunciation (/lefˈtenənt/, /ˈkɜːnl/).',
    grouping: 'Whole Class · Projector',
  },
  {
    phase: '12–28 min',
    stage: 'Uniform Anatomy & Vocabulary',
    activity: 'Explore Step 04 SVG Uniform Blueprint hotspots; cadets note placement standards in B1 English.',
    grouping: 'Pairs · Guided Observation',
  },
  {
    phase: '28–48 min',
    stage: 'Non-Traditional Pair & Group Cases',
    activity: 'Run Step 05 Case Seminar or Games Arena Mode 3 (45s Briefing Spin) with Bloom Analyze/Evaluate tasks.',
    grouping: 'Pairs & Triads',
  },
  {
    phase: '48–68 min',
    stage: 'Split-Screen Epaulet Duel',
    activity: 'Divide classroom into Squad Alpha vs. Squad Bravo on the central projector using Games Arena Mode 1 & 2.',
    grouping: 'Two Teams · Single Screen',
  },
  {
    phase: '68–80 min',
    stage: 'Assessment & Reflection',
    activity: 'Complete Step 06 Mastery Assessment and review My Results XP ledger.',
    grouping: 'Whole Class / Individual',
  },
];

export const TeacherRoomPage: React.FC = () => {
  const { progress, toggleProjectorMode, toggleTheme, setCadetGroupName } =
    useAppState();
  const [groupInput, setGroupInput] = useState(progress.cadetGroupName);
  const [groupSaved, setGroupSaved] = useState(false);
  const [openKeyStepId, setOpenKeyStepId] = useState<string | null>(
    TOPIC_STEPS[0].id,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-12 space-y-10"
    >
      <div>
        <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
          Instructor Methodology & Classroom Control
        </p>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F2342] dark:text-white mt-1">
          Teacher Room
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
          80-minute lesson architecture, classroom projector calibration, Bloom’s speaking rubrics,
          and complete answer keys for Topic 01.
        </p>
      </div>

      {/* Classroom & Projector Calibration */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 space-y-5">
        <h2 className="text-lg font-bold text-[#0F2342] dark:text-white flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          Classroom Projector & Group Settings
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
          <div>
            <label
              htmlFor="cadet-group-input"
              className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
            >
              Active Cadet Group Label
            </label>
            <div className="flex gap-2">
              <input
                id="cadet-group-input"
                type="text"
                value={groupInput}
                onChange={(e) => {
                  setGroupInput(e.target.value);
                  setGroupSaved(false);
                }}
                className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#091322] text-sm text-[#0F2342] dark:text-white"
              />
              <button
                type="button"
                onClick={() => {
                  setCadetGroupName(groupInput);
                  setGroupSaved(true);
                }}
                className="px-4 py-2 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 text-xs font-semibold cursor-pointer"
              >
                {groupSaved ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091322]">
            <div>
              <p className="text-sm font-semibold text-[#0F2342] dark:text-white">
                Projector Font Scale
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Enlarges typography for lecture halls
              </p>
            </div>
            <button
              type="button"
              onClick={toggleProjectorMode}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                progress.projectorMode
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
              }`}
            >
              {progress.projectorMode ? 'Large ON' : 'Standard'}
            </button>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091322]">
            <div>
              <p className="text-sm font-semibold text-[#0F2342] dark:text-white">
                Room Lighting Theme
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Light for bright rooms, Dark for dim halls
              </p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-200 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              {progress.theme === 'light' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </section>

      {/* 80-Minute Pair Lesson Plan */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
          80-Minute Academy Seminar Plan (CEFR B1)
        </h2>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] divide-y divide-slate-200 dark:divide-slate-800">
          {LESSON_TIMELINE.map((item) => (
            <div
              key={item.phase}
              className="p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-2 font-mono text-sm font-bold text-amber-700 dark:text-amber-400 tabular-nums">
                {item.phase}
              </div>
              <div className="md:col-span-3 font-bold text-[#0F2342] dark:text-white">
                {item.stage}
              </div>
              <div className="md:col-span-5 text-sm text-slate-600 dark:text-slate-300">
                {item.activity}
              </div>
              <div className="md:col-span-2 text-xs font-medium text-slate-500 dark:text-slate-400 md:text-right">
                {item.grouping}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expandable Answer Keys & Case Study Rubrics */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#0F2342] dark:text-white flex items-center gap-2">
            <BookOpenCheck className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            Test Answer Key & Bloom’s Case Solutions
          </h2>
          <Link
            to="/arena"
            className="text-sm font-semibold text-amber-700 dark:text-amber-400 hover:underline"
          >
            Open Projector Games Arena →
          </Link>
        </div>

        <div className="space-y-3">
          {TOPIC_STEPS.map((step) => {
            const isOpen = openKeyStepId === step.id;
            return (
              <div
                key={step.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenKeyStepId(isOpen ? null : step.id)
                  }
                  className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                >
                  <div>
                    <span className="font-mono text-xs text-amber-700 dark:text-amber-400">
                      Step {String(step.order).padStart(2, '0')} · {step.bloomLevel}
                    </span>
                    <h3 className="text-base font-bold text-[#0F2342] dark:text-white">
                      {step.title}
                    </h3>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-5 text-sm">
                    <div>
                      <p className="font-semibold text-[#0F2342] dark:text-amber-300 mb-2">
                        Graded Assessment Key
                      </p>
                      <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                        {step.testQuestions.map((q, idx) => (
                          <li key={q.id}>
                            <span className="font-mono text-xs text-slate-500 mr-2">
                              Q0{idx + 1}:
                            </span>
                            <strong>{q.options[q.correctIndex]}</strong> — {q.explanation}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-semibold text-[#0F2342] dark:text-amber-300 mb-2">
                        {step.caseStudy.title} — Expected Key Points
                      </p>
                      <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                        {step.caseStudy.bloomTasks[0]?.modelKeyPoints.map((pt, i) => (
                          <li key={i}>• {pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
};
