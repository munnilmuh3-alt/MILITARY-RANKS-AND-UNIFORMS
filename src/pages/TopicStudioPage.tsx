import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  Gamepad2,
  HelpCircle,
  MessageSquare,
  RotateCcw,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  POLICE_RANKS,
  TOPIC_STEPS,
  UNIFORM_ITEMS,
} from '../data/policeRanksData';
import { useAppState } from '../context/AppStateContext';
import { FlipRankCard } from '../components/common/FlipRankCard';
import { RankInsigniaSvg } from '../components/svg/RankInsigniaSvg';
import { UniformAnatomySvg } from '../components/svg/UniformAnatomySvg';

type StudioTab = 'lesson' | 'practice' | 'game' | 'test';

const TABS: { key: StudioTab; label: string }[] = [
  { key: 'lesson', label: 'Lesson' },
  { key: 'practice', label: 'Practice' },
  { key: 'game', label: 'Game' },
  { key: 'test', label: 'Test' },
];

const MINI_GAME_TOTAL_ROUNDS = 6;

export const TopicStudioPage: React.FC = () => {
  const { stepId } = useParams<{ stepId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    progress,
    markTabVisited,
    recordStepResult,
    toggleDiscussionCompleted,
    fireCelebration,
  } = useAppState();

  const currentStep =
    TOPIC_STEPS.find((s) => s.id === stepId) ?? TOPIC_STEPS[0];

  const initialTab = (searchParams.get('tab') as StudioTab) || 'lesson';
  const [activeTab, setActiveTab] = useState<StudioTab>(
    TABS.some((t) => t.key === initialTab) ? initialTab : 'lesson',
  );

  useEffect(() => {
    const paramTab = searchParams.get('tab') as StudioTab | null;
    if (paramTab && TABS.some((t) => t.key === paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  useEffect(() => {
    markTabVisited(currentStep.id, activeTab);
  }, [currentStep.id, activeTab]);

  // Lesson state
  const [revealedCasePoints, setRevealedCasePoints] = useState(false);
  const [selectedUniformId, setSelectedUniformId] = useState(UNIFORM_ITEMS[0].id);

  // Practice state
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});

  // Step mini-game state (6-round Epaulet Blitz)
  const focusRanks = useMemo(
    () => POLICE_RANKS.filter((r) => currentStep.focusRankIds.includes(r.id)),
    [currentStep.focusRankIds],
  );

  const [gameQueue, setGameQueue] = useState<string[]>([]);
  const [gameRound, setGameRound] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [gameStreak, setGameStreak] = useState(0);
  const [gameFeedback, setGameFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [gameFinished, setGameFinished] = useState(false);
  const [gameLocked, setGameLocked] = useState(false);
  const timerRef = useRef<number | null>(null);

  const buildMiniGameQueue = (ranks: typeof focusRanks) => {
    const out: string[] = [];
    for (let i = 0; i < MINI_GAME_TOTAL_ROUNDS; i++) {
      const pool = ranks.filter((r) => r.id !== out[out.length - 1]);
      const pickPool = pool.length > 0 ? pool : ranks;
      out.push(pickPool[Math.floor(Math.random() * pickPool.length)].id);
    }
    return out;
  };

  const resetMiniGame = (ranks = focusRanks) => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setGameQueue(buildMiniGameQueue(ranks));
    setGameRound(0);
    setGameScore(0);
    setGameStreak(0);
    setGameFeedback(null);
    setGameFinished(false);
    setGameLocked(false);
  };

  // Test state
  const [testAnswers, setTestAnswers] = useState<Record<string, number>>({});
  const [testSubmitted, setTestSubmitted] = useState(false);

  // Reset local interactive state when switching step
  useEffect(() => {
    setRevealedCasePoints(false);
    setPracticeAnswers({});
    setTestAnswers({});
    setTestSubmitted(false);
    resetMiniGame(focusRanks);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [currentStep.id]);

  const selectedUniformItem =
    UNIFORM_ITEMS.find((u) => u.id === selectedUniformId) ?? UNIFORM_ITEMS[0];

  const handleTabChange = (tab: StudioTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const stepIndex = TOPIC_STEPS.findIndex((s) => s.id === currentStep.id);
  const prevStep = stepIndex > 0 ? TOPIC_STEPS[stepIndex - 1] : null;
  const nextStep =
    stepIndex < TOPIC_STEPS.length - 1 ? TOPIC_STEPS[stepIndex + 1] : null;

  const currentGameRankId = gameQueue[gameRound] ?? focusRanks[0]?.id;
  const gameTargetRank =
    focusRanks.find((r) => r.id === currentGameRankId) ?? focusRanks[0];

  const handleMiniGameChoice = (chosenRankId: string) => {
    if (gameLocked || gameFinished || !gameTargetRank) return;
    setGameLocked(true);

    const isCorrect = chosenRankId === gameTargetRank.id;
    if (isCorrect) {
      const nextStreak = gameStreak + 1;
      setGameScore((s) => s + 20 + nextStreak * 5);
      setGameStreak(nextStreak);
      setGameFeedback({
        ok: true,
        text: `Correct: ${gameTargetRank.englishTitle} (${gameTargetRank.uzbekTitle})`,
      });
    } else {
      setGameStreak(0);
      setGameFeedback({
        ok: false,
        text: `Missed — that shoulder board is ${gameTargetRank.englishTitle} (${gameTargetRank.uzbekTitle}).`,
      });
    }

    timerRef.current = window.setTimeout(() => {
      if (gameRound + 1 >= MINI_GAME_TOTAL_ROUNDS) {
        setGameFinished(true);
        fireCelebration();
      } else {
        setGameRound((r) => r + 1);
      }
      setGameFeedback(null);
      setGameLocked(false);
    }, 950);
  };

  // Practice metrics
  const practiceAnsweredCount = currentStep.practiceItems.filter(
    (item) => practiceAnswers[item.id] !== undefined,
  ).length;
  const practiceCorrectCount = currentStep.practiceItems.filter(
    (item) => practiceAnswers[item.id] === item.correctIndex,
  ).length;

  // Test grading
  const allTestAnswered = currentStep.testQuestions.every(
    (q) => testAnswers[q.id] !== undefined,
  );
  const testCorrectCount = currentStep.testQuestions.filter(
    (q) => testAnswers[q.id] === q.correctIndex,
  ).length;
  const testScorePercent = Math.round(
    (testCorrectCount / currentStep.testQuestions.length) * 100,
  );

  const handleTestSubmit = () => {
    if (!allTestAnswered) return;
    setTestSubmitted(true);
    const earnedXp = Math.round((testScorePercent / 100) * currentStep.maxXp);
    recordStepResult(currentStep.id, testScorePercent, earnedXp);
  };

  const resetTest = () => {
    setTestAnswers({});
    setTestSubmitted(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-12 space-y-8"
    >
      {/* Breadcrumb & Step Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Link
              to="/map"
              className="hover:text-[#0F2342] dark:hover:text-white inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Topic Map
            </Link>
            <span aria-hidden="true">/</span>
            <span>
              Step {String(currentStep.order).padStart(2, '0')} of {TOPIC_STEPS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>Bloom: {currentStep.bloomLevel}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] dark:text-white">
            {currentStep.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {currentStep.subtitle}
          </p>
        </div>

        {/* Step Quick Jump Segmented Buttons */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800/80 rounded-lg self-start">
          {TOPIC_STEPS.map((s) => {
            const active = s.id === currentStep.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => navigate(`/topic/${s.id}?tab=${activeTab}`)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#0F1E36] text-[#0F2342] dark:text-amber-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {String(s.order).padStart(2, '0')}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Tab Workspace Navigation: Lesson | Practice | Game | Test */}
      <div className="border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 overflow-x-auto">
        <div role="tablist" aria-label="Module Modes" className="flex items-center gap-2">
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTabChange(tab.key)}
                className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  active
                    ? 'border-amber-600 dark:border-amber-400 text-[#0F2342] dark:text-white'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0F2342] dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <Link
          to="/arena"
          className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0 pb-1"
        >
          <Gamepad2 className="w-4 h-4" aria-hidden="true" />
          Open Full Projector Arena
        </Link>
      </div>

      {/* TAB 1: LESSON */}
      {activeTab === 'lesson' && (
        <div className="space-y-10">
          {/* Learning Objectives */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6">
            <h2 className="text-base font-bold text-[#0F2342] dark:text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              Cadet Learning Objectives
            </h2>
            <ul className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700 dark:text-slate-300">
              {currentStep.objectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#091322] border border-slate-200/70 dark:border-slate-800"
                >
                  <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 block mb-1">
                    Objective 0{idx + 1}
                  </span>
                  {obj}
                </li>
              ))}
            </ul>
          </section>

          {/* Uniform Anatomy Interactive Diagram (featured on Step 4) */}
          {currentStep.id === 'step-4-uniform-anatomy' && (
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 sm:p-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
                  Interactive Service Uniform Blueprint
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Click any numbered marker (1–6) on the uniform diagram to inspect Academy placement rules and B1 English collocations.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 bg-slate-50 dark:bg-[#091322] rounded-xl border border-slate-200/80 dark:border-slate-800 p-6">
                  <UniformAnatomySvg
                    items={UNIFORM_ITEMS}
                    selectedId={selectedUniformId}
                    onSelect={setSelectedUniformId}
                  />
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap gap-1.5">
                    {UNIFORM_ITEMS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedUniformId(item.id)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          item.id === selectedUniformId
                            ? 'bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {idx + 1}. {item.name}
                      </button>
                    ))}
                  </div>

                  <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091322] space-y-4">
                    <div>
                      <p className="text-xs font-mono text-amber-700 dark:text-amber-400">
                        {selectedUniformItem.category} · {selectedUniformItem.uzbekTerm}
                      </p>
                      <h3 className="text-xl font-bold text-[#0F2342] dark:text-white mt-1">
                        {selectedUniformItem.name}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {selectedUniformItem.description}
                    </p>
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-sm">
                      <p className="text-slate-800 dark:text-slate-200">
                        <span className="font-semibold">Inspection Standard:</span>{' '}
                        {selectedUniformItem.inspectionRule}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400">
                        <span className="font-semibold">Key B1 Collocations:</span>{' '}
                        <span className="font-mono text-xs">{selectedUniformItem.b1Collocation}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 3D Flip Rank Cards */}
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
                Visual Rank Flashcards (Click to Flip 3D)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Examine the shoulder board on the front, then flip for phonetic guide, duties, and B1 sentence usage.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {focusRanks.map((rank) => (
                <FlipRankCard key={rank.id} rank={rank} />
              ))}
            </div>
          </section>

          {/* B1 Terminology Table */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
              Core Academic Vocabulary (B1 CEFR)
            </h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] overflow-hidden">
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {currentStep.vocabulary.map((vocab) => (
                  <div
                    key={vocab.term}
                    className="p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                  >
                    <div className="md:col-span-4">
                      <h3 className="font-bold text-[#0F2342] dark:text-white">
                        {vocab.term}
                      </h3>
                      <p className="text-xs text-amber-700 dark:text-amber-400 font-medium mt-0.5">
                        {vocab.uzbek} · {vocab.partOfSpeech}
                      </p>
                    </div>
                    <div className="md:col-span-4 text-sm text-slate-700 dark:text-slate-300">
                      {vocab.definition}
                    </div>
                    <div className="md:col-span-4 text-sm italic text-slate-600 dark:text-slate-400">
                      “{vocab.example}”
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Academic Case Study & Pair/Group Seminar Prompts */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-[#0F2342] dark:text-white">
                  {currentStep.caseStudy.title}
                </h2>
                <span className="text-xs font-mono text-amber-700 dark:text-amber-400">
                  Bloom: {currentStep.caseStudy.bloomTasks[0]?.level}
                </span>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="font-semibold text-slate-900 dark:text-white">Context: </span>
                {currentStep.caseStudy.context}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="font-semibold text-slate-900 dark:text-white">Scenario Dilemma: </span>
                {currentStep.caseStudy.dilemma}
              </p>

              {currentStep.caseStudy.bloomTasks.map((task, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg bg-slate-50 dark:bg-[#091322] border border-slate-200/80 dark:border-slate-800 space-y-3"
                >
                  <p className="text-sm font-semibold text-[#0F2342] dark:text-amber-300">
                    Analytical Task ({task.level}): {task.question}
                  </p>

                  <button
                    type="button"
                    onClick={() => setRevealedCasePoints((p) => !p)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E36] text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    {revealedCasePoints ? 'Hide Model Key Points' : 'Reveal Model Key Points'}
                  </button>

                  {revealedCasePoints && (
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-1">
                      {task.modelKeyPoints.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Pair / Small-Group Discussion Prompts */}
            <div className="lg:col-span-5 space-y-4">
              {currentStep.pairPrompts.map((prompt) => {
                const done = progress.completedDiscussionIds.includes(prompt.id);
                return (
                  <div
                    key={prompt.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-amber-700 dark:text-amber-400">
                        {prompt.mode}
                      </span>
                      <span>Bloom: {prompt.bloomLevel}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0F2342] dark:text-white flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                      {prompt.title}
                    </h3>

                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {prompt.scenario}
                    </p>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {prompt.guidingQuestions.map((q, i) => (
                        <li key={i}>• {q}</li>
                      ))}
                    </ul>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        Use: {prompt.targetVocabulary.join(', ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleDiscussionCompleted(prompt.id)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          done
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950'
                        }`}
                      >
                        {done ? 'Discussed (+30 XP)' : 'Mark Discussed'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: PRACTICE */}
      {activeTab === 'practice' && (
        <div className="space-y-6 max-w-3xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
                Guided Practice Drills
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Answer each question for immediate feedback ({practiceAnsweredCount}/{currentStep.practiceItems.length} answered · {practiceCorrectCount} correct).
              </p>
            </div>
            {practiceAnsweredCount > 0 && (
              <button
                type="button"
                onClick={() => setPracticeAnswers({})}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E36] text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 self-start cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset Practice
              </button>
            )}
          </div>

          {currentStep.practiceItems.map((item, qIdx) => {
            const selected = practiceAnswers[item.id];
            const isAnswered = selected !== undefined;
            const visualRank = item.rankIdForVisual
              ? POLICE_RANKS.find((r) => r.id === item.rankIdForVisual)
              : null;

            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 space-y-5"
              >
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  {visualRank && (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#091322] border border-slate-200 dark:border-slate-800 shrink-0 mx-auto sm:mx-0">
                      <RankInsigniaSvg rank={visualRank} size="md" />
                    </div>
                  )}

                  <div className="flex-1 space-y-4 w-full">
                    <div>
                      <span className="text-xs font-mono text-amber-700 dark:text-amber-400">
                        Drill 0{qIdx + 1}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#0F2342] dark:text-white mt-1">
                        {item.prompt}
                      </h3>
                    </div>

                    <div className="space-y-2">
                      {item.options.map((opt, optIdx) => {
                        const isThisSelected = selected === optIdx;
                        const isRight = optIdx === item.correctIndex;
                        let btnStyle =
                          'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#091322] text-slate-800 dark:text-slate-200 hover:border-amber-500';
                        if (isAnswered) {
                          if (isRight) {
                            btnStyle =
                              'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                          } else if (isThisSelected && !isRight) {
                            btnStyle =
                              'border-red-600 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() =>
                              setPracticeAnswers((prev) => ({
                                ...prev,
                                [item.id]: optIdx,
                              }))
                            }
                            className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {isAnswered && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {isAnswered && isThisSelected && !isRight && (
                              <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <span className="font-semibold text-[#0F2342] dark:text-amber-400">
                          Explanation:{' '}
                        </span>
                        {item.explanation}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: STEP MINI-GAME (6-Round Epaulet Blitz) */}
      {activeTab === 'game' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
                Step {String(currentStep.order).padStart(2, '0')} Epaulet Blitz (6 Rounds)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Match the displayed shoulder board accurately to build your streak.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 font-mono text-sm">
              <span>
                Round: <strong>{Math.min(gameRound + 1, MINI_GAME_TOTAL_ROUNDS)}/{MINI_GAME_TOTAL_ROUNDS}</strong>
              </span>
              <span>
                Score: <strong className="text-amber-600 dark:text-amber-400">{gameScore}</strong>
              </span>
              <span>
                Streak: <strong>{gameStreak}x</strong>
              </span>
              <button
                type="button"
                onClick={() => resetMiniGame()}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-sans font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Restart
              </button>
            </div>
          </div>

          {gameFinished ? (
            <div className="py-10 text-center space-y-4">
              <Trophy className="w-12 h-12 mx-auto text-amber-500" aria-hidden="true" />
              <h3 className="text-2xl font-extrabold text-[#0F2342] dark:text-white">
                Blitz Complete! Final Score: {gameScore} pts
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Ready for classroom competition or graded assessment? Continue to the Step Test or launch the 2-team Games Arena.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => resetMiniGame()}
                  className="px-5 py-2.5 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 text-sm font-semibold cursor-pointer"
                >
                  Play Again
                </button>
                <button
                  type="button"
                  onClick={() => handleTabChange('test')}
                  className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Go to Step Test
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-4">
              <div className="md:col-span-5 flex flex-col items-center justify-center p-8 rounded-xl bg-slate-50 dark:bg-[#091322] border border-slate-200 dark:border-slate-800">
                {gameTargetRank && <RankInsigniaSvg rank={gameTargetRank} size="lg" />}
                <p className="mt-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                  Inspect bars, stripes, and stars
                </p>
              </div>

              <div className="md:col-span-7 space-y-4">
                <h3 className="text-lg font-bold text-[#0F2342] dark:text-white">
                  Which rank matches this shoulder board?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {focusRanks.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={gameLocked}
                      onClick={() => handleMiniGameChoice(opt.id)}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091322] hover:border-amber-500 text-left transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <p className="font-bold text-[#0F2342] dark:text-white">
                        {opt.englishTitle}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {opt.uzbekTitle}
                      </p>
                    </button>
                  ))}
                </div>

                {gameFeedback && (
                  <p
                    className={`text-sm font-semibold pt-2 ${
                      gameFeedback.ok
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-red-700 dark:text-red-400'
                    }`}
                  >
                    {gameFeedback.text}
                  </p>
                )}

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    to="/arena"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2342] dark:text-amber-400 hover:underline"
                  >
                    Launch Full Split-Screen Classroom Arena
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: TEST */}
      {activeTab === 'test' && (
        <div className="space-y-6 max-w-3xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
                Step {String(currentStep.order).padStart(2, '0')} Assessment
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Complete all questions to earn up to 3 stars and {currentStep.maxXp} XP in local results.
              </p>
            </div>
            {testSubmitted && (
              <button
                type="button"
                onClick={resetTest}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E36] text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Retake Test
              </button>
            )}
          </div>

          {testSubmitted && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/20 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Award className="w-10 h-10 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold text-[#0F2342] dark:text-white">
                    Score: {testCorrectCount} / {currentStep.testQuestions.length} ({testScorePercent}%)
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    {testScorePercent >= 70
                      ? 'Excellent mastery! Progress and stars saved.'
                      : 'Review the explanations below and retake to unlock 2–3 stars.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((n) => {
                  const earned =
                    (testScorePercent >= 90 && n <= 3) ||
                    (testScorePercent >= 70 && n <= 2) ||
                    (testScorePercent >= 50 && n <= 1);
                  return (
                    <Star
                      key={n}
                      className={`w-6 h-6 ${
                        earned
                          ? 'fill-amber-500 text-amber-500'
                          : 'text-slate-300 dark:text-slate-700'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {currentStep.testQuestions.map((q, qIdx) => {
            const selected = testAnswers[q.id];
            const visualRank = q.rankIdForVisual
              ? POLICE_RANKS.find((r) => r.id === q.rankIdForVisual)
              : null;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  {visualRank && (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#091322] border border-slate-200 dark:border-slate-800 shrink-0 mx-auto sm:mx-0">
                      <RankInsigniaSvg rank={visualRank} size="md" />
                    </div>
                  )}

                  <div className="flex-1 w-full space-y-3">
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Question 0{qIdx + 1}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F2342] dark:text-white">
                      {q.prompt}
                    </h3>

                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = selected === optIdx;
                        const isRight = optIdx === q.correctIndex;
                        let style =
                          'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#091322] text-slate-800 dark:text-slate-200 hover:border-amber-500';
                        if (!testSubmitted && isPicked) {
                          style =
                            'border-[#0F2342] dark:border-amber-400 bg-slate-100 dark:bg-slate-800 text-[#0F2342] dark:text-white font-semibold';
                        } else if (testSubmitted) {
                          if (isRight) {
                            style =
                              'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                          } else if (isPicked && !isRight) {
                            style =
                              'border-red-600 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={testSubmitted}
                            onClick={() =>
                              setTestAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
                            }
                            className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer disabled:cursor-default ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {testSubmitted && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 pt-2">
                        <HelpCircle className="w-3.5 h-3.5 inline mr-1 text-amber-600" />
                        {q.explanation}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {!testSubmitted && (
            <button
              type="button"
              disabled={!allTestAnswered}
              onClick={handleTestSubmit}
              className="px-6 py-3 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 font-semibold text-sm disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed transition-opacity"
            >
              Submit Assessment
            </button>
          )}
        </div>
      )}

      {/* Bottom Step Navigation Footer */}
      <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        {prevStep ? (
          <Link
            to={`/topic/${prevStep.id}?tab=lesson`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-[#0F2342] dark:hover:text-amber-400"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Step {String(prevStep.order).padStart(2, '0')}: {prevStep.shortTitle}
          </Link>
        ) : (
          <span />
        )}

        {nextStep ? (
          <Link
            to={`/topic/${nextStep.id}?tab=lesson`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2342] dark:text-amber-400 hover:underline"
          >
            Next — Step {String(nextStep.order).padStart(2, '0')}: {nextStep.shortTitle}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        ) : (
          <Link
            to="/results"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2342] dark:text-amber-400 hover:underline"
          >
            View My Final Results
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </motion.div>
  );
};
