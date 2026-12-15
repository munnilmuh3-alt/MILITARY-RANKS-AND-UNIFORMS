import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Play,
  RotateCcw,
  Timer,
  Trophy,
  Users,
} from 'lucide-react';
import { POLICE_RANKS, TOPIC_STEPS } from '../data/policeRanksData';
import { RankInsigniaSvg } from '../components/svg/RankInsigniaSvg';
import { useAppState } from '../context/AppStateContext';
import { AnimatedCounter } from '../components/common/AnimatedCounter';

type ArenaGameKey = 'split-duel' | 'hierarchy-ladder' | 'speaking-roulette';

interface DuelRound {
  targetRankId: string;
  options: string[];
}

function buildDuelRounds(): DuelRound[] {
  const pool = [...POLICE_RANKS];
  const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, 8);
  return shuffled.map((target) => {
    const distractors = POLICE_RANKS.filter((r) => r.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((r) => r.id);
    const options = [target.id, ...distractors].sort(() => Math.random() - 0.5);
    return { targetRankId: target.id, options };
  });
}

function pickFourRanks() {
  return [...POLICE_RANKS].sort(() => Math.random() - 0.5).slice(0, 4);
}

const ALL_SPEAKING_PROMPTS = TOPIC_STEPS.flatMap((s) => s.pairPrompts);
const LADDER_TOTAL_TURNS = 6;

export const GamesArenaPage: React.FC = () => {
  const { recordArenaMatch } = useAppState();
  const [activeGame, setActiveGame] = useState<ArenaGameKey>('split-duel');

  // Shared Team Names
  const [teamAName, setTeamAName] = useState('Squad Alpha');
  const [teamBName, setTeamBName] = useState('Squad Bravo');

  // Game 1: Split-Screen Duel State
  const [duelRounds, setDuelRounds] = useState<DuelRound[]>(() => buildDuelRounds());
  const [roundIdx, setRoundIdx] = useState(0);
  const [teamAScore, setTeamAScore] = useState(0);
  const [teamBScore, setTeamBScore] = useState(0);
  const [roundLockedBy, setRoundLockedBy] = useState<string | null>(null);
  const [duelFinished, setDuelFinished] = useState(false);
  const duelTimerRef = useRef<number | null>(null);

  // Game 2: Turn-Based Hierarchy Ladder State (6-turn full match)
  const [ladderTurnNumber, setLadderTurnNumber] = useState(1);
  const [ladderTurn, setLadderTurn] = useState<'A' | 'B'>('A');
  const [ladderRanks, setLadderRanks] = useState(pickFourRanks);
  const [ladderOrderPick, setLadderOrderPick] = useState<string[]>([]);
  const [ladderResultMsg, setLadderResultMsg] = useState<string | null>(null);
  const [ladderScoreA, setLadderScoreA] = useState(0);
  const [ladderScoreB, setLadderScoreB] = useState(0);
  const [ladderFinished, setLadderFinished] = useState(false);

  // Game 3: Non-Traditional Speaking Roulette State
  const [promptIdx, setPromptIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [timerRunning, setTimerRunning] = useState(false);
  const [speakingScoreA, setSpeakingScoreA] = useState(0);
  const [speakingScoreB, setSpeakingScoreB] = useState(0);
  const [speakingSavedMsg, setSpeakingSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (duelTimerRef.current) window.clearTimeout(duelTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerRunning, secondsLeft]);

  // Game 1 Handlers
  const currentRound = duelRounds[roundIdx];
  const targetRank =
    POLICE_RANKS.find((r) => r.id === currentRound?.targetRankId) ?? POLICE_RANKS[0];

  const handleSplitAnswer = (team: 'A' | 'B', pickedId: string) => {
    if (roundLockedBy || duelFinished) return;

    const isCorrect = pickedId === currentRound.targetRankId;
    const delta = isCorrect ? 25 : -5;
    if (team === 'A') {
      setTeamAScore((s) => Math.max(0, s + delta));
    } else {
      setTeamBScore((s) => Math.max(0, s + delta));
    }

    if (isCorrect) {
      setRoundLockedBy(
        `${team === 'A' ? teamAName : teamBName} answered correctly (+25 pts)`,
      );
    } else {
      setRoundLockedBy(
        `${team === 'A' ? teamAName : teamBName} missed (-5 pts). Correct: ${targetRank.englishTitle}`,
      );
    }

    duelTimerRef.current = window.setTimeout(() => {
      if (roundIdx + 1 >= duelRounds.length) {
        setDuelFinished(true);
        const finalA = team === 'A' ? Math.max(0, teamAScore + delta) : teamAScore;
        const finalB = team === 'B' ? Math.max(0, teamBScore + delta) : teamBScore;
        recordArenaMatch({
          gameTitle: 'Split-Screen Epaulet Duel',
          mode: 'Split-Screen Duel',
          winnerName:
            finalA > finalB ? teamAName : finalB > finalA ? teamBName : 'Draw',
          teamAScore: finalA,
          teamBScore: finalB,
        });
      } else {
        setRoundIdx((i) => i + 1);
      }
      setRoundLockedBy(null);
    }, 1150);
  };

  const resetDuel = () => {
    if (duelTimerRef.current) window.clearTimeout(duelTimerRef.current);
    setDuelRounds(buildDuelRounds());
    setRoundIdx(0);
    setTeamAScore(0);
    setTeamBScore(0);
    setRoundLockedBy(null);
    setDuelFinished(false);
  };

  // Game 2 Handlers
  const toggleLadderPick = (rankId: string) => {
    if (ladderResultMsg || ladderFinished) return;
    if (ladderOrderPick.includes(rankId)) {
      setLadderOrderPick((prev) => prev.filter((id) => id !== rankId));
    } else if (ladderOrderPick.length < 4) {
      setLadderOrderPick((prev) => [...prev, rankId]);
    }
  };

  const checkLadderOrder = () => {
    if (ladderOrderPick.length !== 4 || ladderResultMsg) return;
    const expected = [...ladderRanks]
      .sort((a, b) => a.order - b.order)
      .map((r) => r.id);
    const allCorrect = expected.every((id, idx) => ladderOrderPick[idx] === id);

    if (allCorrect) {
      if (ladderTurn === 'A') setLadderScoreA((s) => s + 30);
      else setLadderScoreB((s) => s + 30);
      setLadderResultMsg(
        `Perfect ascending order! +30 points to ${ladderTurn === 'A' ? teamAName : teamBName}.`,
      );
    } else {
      const names = [...ladderRanks]
        .sort((a, b) => a.order - b.order)
        .map((r) => r.englishTitle)
        .join(' → ');
      setLadderResultMsg(`Incorrect sequence. Correct order: ${names}`);
    }
  };

  const nextLadderTurn = () => {
    if (ladderTurnNumber >= LADDER_TOTAL_TURNS) {
      setLadderFinished(true);
      recordArenaMatch({
        gameTitle: 'Turn-Based Command Ladder',
        mode: 'Turn-Based Teams',
        winnerName:
          ladderScoreA > ladderScoreB
            ? teamAName
            : ladderScoreB > ladderScoreA
              ? teamBName
              : 'Draw',
        teamAScore: ladderScoreA,
        teamBScore: ladderScoreB,
      });
      return;
    }
    setLadderTurnNumber((n) => n + 1);
    setLadderRanks(pickFourRanks());
    setLadderOrderPick([]);
    setLadderResultMsg(null);
    setLadderTurn((t) => (t === 'A' ? 'B' : 'A'));
  };

  const resetLadderMatch = () => {
    setLadderTurnNumber(1);
    setLadderTurn('A');
    setLadderRanks(pickFourRanks());
    setLadderOrderPick([]);
    setLadderResultMsg(null);
    setLadderScoreA(0);
    setLadderScoreB(0);
    setLadderFinished(false);
  };

  // Game 3 Handlers
  const activeSpeakingPrompt =
    ALL_SPEAKING_PROMPTS[promptIdx % ALL_SPEAKING_PROMPTS.length];

  const spinNewPrompt = () => {
    setPromptIdx((i) => (i + 1) % ALL_SPEAKING_PROMPTS.length);
    setSecondsLeft(45);
    setTimerRunning(false);
    setSpeakingSavedMsg(null);
  };

  const handleSaveSpeakingSession = () => {
    if (speakingScoreA === 0 && speakingScoreB === 0) return;
    recordArenaMatch({
      gameTitle: 'Pair Debate & Briefing Spin',
      mode: 'Turn-Based Teams',
      winnerName:
        speakingScoreA > speakingScoreB
          ? teamAName
          : speakingScoreB > speakingScoreA
            ? teamBName
            : 'Draw',
      teamAScore: speakingScoreA,
      teamBScore: speakingScoreB,
    });
    setSpeakingSavedMsg('Session scores saved to My Results.');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-8 pb-12 space-y-8"
    >
      {/* Arena Header & Team Naming */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
            Single-Projector Classroom Mode · Large-Type High Contrast
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F2342] dark:text-white mt-1">
            Classroom Games Arena
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Designed for one central screen: compete on split-screen duels, take squad turns, or run timed pair debates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
            Left Team
            <input
              type="text"
              value={teamAName}
              onChange={(e) => setTeamAName(e.target.value)}
              className="mt-1 block w-36 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E36] text-sm font-semibold text-[#0F2342] dark:text-white"
            />
          </label>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
            Right Team
            <input
              type="text"
              value={teamBName}
              onChange={(e) => setTeamBName(e.target.value)}
              className="mt-1 block w-36 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E36] text-sm font-semibold text-[#0F2342] dark:text-white"
            />
          </label>
        </div>
      </div>

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Projector Game Modes"
        className="flex flex-wrap gap-2 p-1.5 bg-slate-200/75 dark:bg-slate-800/80 rounded-xl w-fit"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeGame === 'split-duel'}
          onClick={() => setActiveGame('split-duel')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeGame === 'split-duel'
              ? 'bg-white dark:bg-[#0F1E36] text-[#0F2342] dark:text-amber-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          1. Split-Screen Epaulet Duel
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeGame === 'hierarchy-ladder'}
          onClick={() => setActiveGame('hierarchy-ladder')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeGame === 'hierarchy-ladder'
              ? 'bg-white dark:bg-[#0F1E36] text-[#0F2342] dark:text-amber-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          2. Turn-Based Command Ladder
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeGame === 'speaking-roulette'}
          onClick={() => setActiveGame('speaking-roulette')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeGame === 'speaking-roulette'
              ? 'bg-white dark:bg-[#0F1E36] text-[#0F2342] dark:text-amber-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          3. Pair Debate & Briefing Spin
        </button>
      </div>

      {/* GAME 1: SPLIT-SCREEN DUEL */}
      {activeGame === 'split-duel' && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{teamAName}</p>
                <p className="text-3xl font-extrabold text-[#0F2342] dark:text-sky-400">
                  <AnimatedCounter value={teamAScore} />
                </p>
              </div>
              <span className="font-mono text-sm text-slate-400">VS</span>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{teamBName}</p>
                <p className="text-3xl font-extrabold text-amber-700 dark:text-amber-400">
                  <AnimatedCounter value={teamBScore} />
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-sm text-slate-600 dark:text-slate-300">
                Round {Math.min(roundIdx + 1, duelRounds.length)} / {duelRounds.length}
              </span>
              <button
                type="button"
                onClick={resetDuel}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091322] text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                New Match
              </button>
            </div>
          </div>

          {duelFinished ? (
            <div className="py-10 text-center space-y-4">
              <Trophy className="w-12 h-12 mx-auto text-amber-500" aria-hidden="true" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] dark:text-white">
                {teamAScore > teamBScore
                  ? `${teamAName} Wins the Duel!`
                  : teamBScore > teamAScore
                    ? `${teamBName} Wins the Duel!`
                    : 'Match Drawn!'}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 font-mono">
                Final Score: {teamAScore} — {teamBScore} (Saved to Results)
              </p>
              <button
                type="button"
                onClick={resetDuel}
                className="px-6 py-3 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 font-semibold text-sm cursor-pointer"
              >
                Play Another Match
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Split: Team A Controls */}
              <div className="lg:col-span-4 space-y-3 p-5 rounded-xl bg-slate-50 dark:bg-[#091322] border border-slate-200 dark:border-slate-800">
                <p className="text-sm font-bold text-[#0F2342] dark:text-sky-400">
                  {teamAName} Answer Panel
                </p>
                <div className="space-y-2.5">
                  {currentRound.options.map((optId) => {
                    const optRank = POLICE_RANKS.find((r) => r.id === optId)!;
                    return (
                      <button
                        key={`a-${optId}`}
                        type="button"
                        disabled={Boolean(roundLockedBy)}
                        onClick={() => handleSplitAnswer('A', optId)}
                        className="w-full text-left px-4 py-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1E36] hover:border-sky-500 text-base font-bold text-[#0F2342] dark:text-white transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {optRank.englishTitle}
                        <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                          {optRank.uzbekTitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Center Projector Target Board (ordered first on mobile so board is visible immediately) */}
              <div className="order-first lg:order-none lg:col-span-4 flex flex-col items-center justify-center py-6 space-y-4">
                <RankInsigniaSvg rank={targetRank} size="lg" />
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 text-center min-h-[2.5rem]">
                  {roundLockedBy ?? 'First squad to tap the matching rank earns +25 pts!'}
                </p>
              </div>

              {/* Right Split: Team B Controls */}
              <div className="lg:col-span-4 space-y-3 p-5 rounded-xl bg-slate-50 dark:bg-[#091322] border border-slate-200 dark:border-slate-800">
                <p className="text-sm font-bold text-amber-700 dark:text-amber-400">
                  {teamBName} Answer Panel
                </p>
                <div className="space-y-2.5">
                  {currentRound.options.map((optId) => {
                    const optRank = POLICE_RANKS.find((r) => r.id === optId)!;
                    return (
                      <button
                        key={`b-${optId}`}
                        type="button"
                        disabled={Boolean(roundLockedBy)}
                        onClick={() => handleSplitAnswer('B', optId)}
                        className="w-full text-left px-4 py-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1E36] hover:border-amber-500 text-base font-bold text-[#0F2342] dark:text-white transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {optRank.englishTitle}
                        <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                          {optRank.uzbekTitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* GAME 2: TURN-BASED COMMAND LADDER (6-Turn Complete Match) */}
      {activeGame === 'hierarchy-ladder' && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <p className="text-xs font-mono text-amber-700 dark:text-amber-400">
                Turn {ladderTurnNumber} of {LADDER_TOTAL_TURNS} · Active Squad:{' '}
                {ladderTurn === 'A' ? teamAName : teamBName}
              </p>
              <h2 className="text-xl font-bold text-[#0F2342] dark:text-white">
                Click 4 Ranks from Lowest to Highest Authority
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5 font-mono text-sm">
              <span>{teamAName}: <strong>{ladderScoreA}</strong></span>
              <span>{teamBName}: <strong>{ladderScoreB}</strong></span>
              <button
                type="button"
                onClick={resetLadderMatch}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 font-sans text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Restart
              </button>
            </div>
          </div>

          {ladderFinished ? (
            <div className="py-10 text-center space-y-4">
              <Trophy className="w-12 h-12 mx-auto text-amber-500" aria-hidden="true" />
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] dark:text-white">
                {ladderScoreA > ladderScoreB
                  ? `${teamAName} Wins the Command Ladder!`
                  : ladderScoreB > ladderScoreA
                    ? `${teamBName} Wins the Command Ladder!`
                    : 'Ladder Match Drawn!'}
              </h3>
              <p className="text-base text-slate-600 dark:text-slate-300 font-mono">
                Final Score: {ladderScoreA} — {ladderScoreB} (Saved to Results)
              </p>
              <button
                type="button"
                onClick={resetLadderMatch}
                className="px-6 py-3 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 font-semibold text-sm cursor-pointer"
              >
                Play New 6-Turn Match
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {ladderRanks.map((rank) => {
                  const pickOrder = ladderOrderPick.indexOf(rank.id);
                  const isPicked = pickOrder !== -1;
                  return (
                    <button
                      key={rank.id}
                      type="button"
                      onClick={() => toggleLadderPick(rank.id)}
                      className={`p-5 rounded-xl border text-center flex flex-col items-center gap-4 transition-colors cursor-pointer ${
                        isPicked
                          ? 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/25'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091322] hover:border-slate-400'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full font-mono text-sm font-bold flex items-center justify-center bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950">
                        {isPicked ? pickOrder + 1 : '?'}
                      </div>
                      <RankInsigniaSvg rank={rank} size="md" />
                      <div>
                        <p className="font-bold text-base text-[#0F2342] dark:text-white">
                          {rank.englishTitle}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {rank.uzbekTitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {ladderResultMsg ??
                    `Selected ${ladderOrderPick.length} of 4 ranks in ascending order.`}
                </p>
                <div className="flex items-center gap-3">
                  {!ladderResultMsg ? (
                    <button
                      type="button"
                      disabled={ladderOrderPick.length !== 4}
                      onClick={checkLadderOrder}
                      className="px-5 py-2.5 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 font-semibold text-sm disabled:opacity-45 cursor-pointer"
                    >
                      Verify Hierarchy
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={nextLadderTurn}
                      className="px-5 py-2.5 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 font-semibold text-sm cursor-pointer"
                    >
                      {ladderTurnNumber >= LADDER_TOTAL_TURNS
                        ? 'Finish Match'
                        : 'Next Squad Turn'}
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </section>
      )}

      {/* GAME 3: NON-TRADITIONAL PAIR & GROUP SPEAKING ROULETTE */}
      {activeGame === 'speaking-roulette' && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E36] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <p className="text-xs font-mono text-amber-700 dark:text-amber-400">
                Prompt {(promptIdx % ALL_SPEAKING_PROMPTS.length) + 1} /{' '}
                {ALL_SPEAKING_PROMPTS.length} · {activeSpeakingPrompt.mode} · Bloom:{' '}
                {activeSpeakingPrompt.bloomLevel}
              </p>
              <h2 className="text-2xl font-bold text-[#0F2342] dark:text-white mt-0.5">
                {activeSpeakingPrompt.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className={`flex items-center gap-2 font-mono text-2xl font-bold tabular-nums ${
                  secondsLeft === 0
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-[#0F2342] dark:text-amber-400'
                }`}
              >
                <Timer className="w-6 h-6" aria-hidden="true" />
                00:{String(secondsLeft).padStart(2, '0')}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (secondsLeft === 0) setSecondsLeft(45);
                  setTimerRunning((r) => !r);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950 text-sm font-semibold cursor-pointer"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                {timerRunning ? 'Pause Timer' : secondsLeft === 0 ? 'Restart 45s' : 'Start 45s Briefing'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSecondsLeft(45);
                  setTimerRunning(false);
                }}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Reset Timer
              </button>
              <button
                type="button"
                onClick={spinNewPrompt}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Next Prompt
              </button>
            </div>
          </div>

          {secondsLeft === 0 && (
            <div className="px-4 py-3 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/30 text-sm font-semibold text-red-800 dark:text-red-200">
              Time is up! Switch speakers or award Bloom’s oral rubric points below.
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4 p-6 rounded-xl bg-slate-50 dark:bg-[#091322] border border-slate-200 dark:border-slate-800">
              <p className="text-lg font-medium text-[#0F2342] dark:text-white leading-relaxed">
                {activeSpeakingPrompt.scenario}
              </p>
              <div className="space-y-2 pt-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Guiding Questions for Pair / Group Response
                </p>
                {activeSpeakingPrompt.guidingQuestions.map((q, idx) => (
                  <p key={idx} className="text-base text-slate-700 dark:text-slate-200">
                    • {q}
                  </p>
                ))}
              </div>
              <p className="text-sm text-amber-700 dark:text-amber-400 pt-2 font-medium">
                Required Vocabulary: {activeSpeakingPrompt.targetVocabulary.join(' · ')}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-4 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-[#0F2342] dark:text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-600" aria-hidden="true" />
                Teacher Oral Rubric Points
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Award +20 points for clear B1 English delivery and accurate rank terminology.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm">
                    {teamAName}: {speakingScoreA} pts
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSpeakingScoreA((s) => s + 20);
                      setSpeakingSavedMsg(null);
                    }}
                    className="px-3 py-1.5 rounded-md bg-[#0F2342] text-white dark:bg-sky-500 dark:text-slate-950 text-xs font-semibold cursor-pointer"
                  >
                    +20 {teamAName}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm">
                    {teamBName}: {speakingScoreB} pts
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSpeakingScoreB((s) => s + 20);
                      setSpeakingSavedMsg(null);
                    }}
                    className="px-3 py-1.5 rounded-md bg-amber-600 text-white dark:bg-amber-500 dark:text-slate-950 text-xs font-semibold cursor-pointer"
                  >
                    +20 {teamBName}
                  </button>
                </div>
              </div>
              <button
                type="button"
                disabled={speakingScoreA === 0 && speakingScoreB === 0}
                onClick={handleSaveSpeakingSession}
                className="w-full mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Save Session Score
              </button>
              {speakingSavedMsg && (
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 text-center">
                  {speakingSavedMsg}
                </p>
              )}
            </div>
          </div>
        </section>
      )}
    </motion.div>
  );
};
