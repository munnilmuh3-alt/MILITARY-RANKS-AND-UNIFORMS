import React, { createContext, useContext, useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArenaMatchRecord, UserProgressState } from '../types/curriculum';
import { TOPIC_STEPS } from '../data/policeRanksData';

const STORAGE_KEY = 'emglish_academy_progress_v1';

const DEFAULT_PROGRESS: UserProgressState = {
  cadetGroupName: 'Group 101 · 1st Course',
  theme: 'light',
  projectorMode: false,
  steps: {},
  completedDiscussionIds: [],
  arenaHistory: [],
};

interface AppStateContextValue {
  progress: UserProgressState;
  totalXp: number;
  totalStars: number;
  maxPossibleStars: number;
  completedStepCount: number;
  toggleTheme: () => void;
  toggleProjectorMode: () => void;
  setCadetGroupName: (name: string) => void;
  markTabVisited: (
    stepId: string,
    tab: 'lesson' | 'practice' | 'game' | 'test',
  ) => void;
  recordStepResult: (
    stepId: string,
    scorePercent: number,
    xpEarned: number,
  ) => void;
  toggleDiscussionCompleted: (promptId: string) => void;
  recordArenaMatch: (match: Omit<ArenaMatchRecord, 'id' | 'date'>) => void;
  resetAllProgress: () => void;
  fireCelebration: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

function loadStoredProgress(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      steps: parsed.steps ?? {},
      completedDiscussionIds: parsed.completedDiscussionIds ?? [],
      arenaHistory: parsed.arenaHistory ?? [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [progress, setProgress] = useState<UserProgressState>(loadStoredProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.projectorMode) {
      root.classList.add('projector-mode');
    } else {
      root.classList.remove('projector-mode');
    }
  }, [progress.projectorMode]);

  const fireCelebration = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#0F2342', '#C58B2A', '#EAB308', '#38BDF8'],
    });
  };

  const toggleTheme = () => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  };

  const toggleProjectorMode = () => {
    setProgress((prev) => ({
      ...prev,
      projectorMode: !prev.projectorMode,
    }));
  };

  const setCadetGroupName = (name: string) => {
    setProgress((prev) => ({
      ...prev,
      cadetGroupName: name.trim() || DEFAULT_PROGRESS.cadetGroupName,
    }));
  };

  const markTabVisited = (
    stepId: string,
    tab: 'lesson' | 'practice' | 'game' | 'test',
  ) => {
    setProgress((prev) => {
      const existing = prev.steps[stepId] ?? {
        completed: false,
        stars: 0,
        bestScorePercent: 0,
        xpEarned: 0,
        completedTabs: [],
        lastVisitedAt: new Date().toISOString(),
      };
      const updatedTabs = existing.completedTabs.includes(tab)
        ? existing.completedTabs
        : [...existing.completedTabs, tab];
      const bonusXp =
        !existing.completedTabs.includes(tab) && tab === 'lesson' ? 25 : 0;

      return {
        ...prev,
        steps: {
          ...prev.steps,
          [stepId]: {
            ...existing,
            completedTabs: updatedTabs,
            xpEarned: existing.xpEarned + bonusXp,
            lastVisitedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const recordStepResult = (
    stepId: string,
    scorePercent: number,
    xpEarned: number,
  ) => {
    const stars =
      scorePercent >= 90 ? 3 : scorePercent >= 70 ? 2 : scorePercent >= 50 ? 1 : 0;

    setProgress((prev) => {
      const existing = prev.steps[stepId] ?? {
        completed: false,
        stars: 0,
        bestScorePercent: 0,
        xpEarned: 0,
        completedTabs: [],
        lastVisitedAt: new Date().toISOString(),
      };
      const updatedTabs = existing.completedTabs.includes('test')
        ? existing.completedTabs
        : [...existing.completedTabs, 'test' as const];

      return {
        ...prev,
        steps: {
          ...prev.steps,
          [stepId]: {
            completed: existing.completed || scorePercent >= 50,
            stars: Math.max(existing.stars, stars),
            bestScorePercent: Math.max(existing.bestScorePercent, scorePercent),
            xpEarned: Math.max(existing.xpEarned, xpEarned),
            completedTabs: updatedTabs,
            lastVisitedAt: new Date().toISOString(),
          },
        },
      };
    });

    if (scorePercent >= 70) {
      fireCelebration();
    }
  };

  const toggleDiscussionCompleted = (promptId: string) => {
    setProgress((prev) => {
      const exists = prev.completedDiscussionIds.includes(promptId);
      return {
        ...prev,
        completedDiscussionIds: exists
          ? prev.completedDiscussionIds.filter((id) => id !== promptId)
          : [...prev.completedDiscussionIds, promptId],
      };
    });
  };

  const recordArenaMatch = (match: Omit<ArenaMatchRecord, 'id' | 'date'>) => {
    setProgress((prev) => ({
      ...prev,
      arenaHistory: [
        {
          ...match,
          id: `match-${Date.now()}`,
          date: new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
        },
        ...prev.arenaHistory.slice(0, 14),
      ],
    }));
    fireCelebration();
  };

  const resetAllProgress = () => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      theme: prev.theme,
      projectorMode: prev.projectorMode,
    }));
  };

  const stepValues = Object.values(progress.steps);
  const discussionXp = progress.completedDiscussionIds.length * 30;
  const arenaXp = progress.arenaHistory.length * 40;
  const totalXp =
    stepValues.reduce((sum, s) => sum + s.xpEarned, 0) + discussionXp + arenaXp;
  const totalStars = stepValues.reduce((sum, s) => sum + s.stars, 0);
  const maxPossibleStars = TOPIC_STEPS.length * 3;
  const completedStepCount = stepValues.filter((s) => s.completed).length;

  return (
    <AppStateContext.Provider
      value={{
        progress,
        totalXp,
        totalStars,
        maxPossibleStars,
        completedStepCount,
        toggleTheme,
        toggleProjectorMode,
        setCadetGroupName,
        markTabVisited,
        recordStepResult,
        toggleDiscussionCompleted,
        recordArenaMatch,
        resetAllProgress,
        fireCelebration,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
