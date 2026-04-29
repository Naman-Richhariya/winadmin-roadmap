import { useCallback } from 'react';
import { useStorage } from './useStorage';
import { getAvailableModules } from '../data/modules';
import type { ConfidenceLevel } from '../data/types';

export interface LabProgress {
  completed: boolean;
  completedAt?: string;
}

export interface ModuleProgress {
  labsCompleted: Record<string, LabProgress>;
  objectivesChecked: Record<string, boolean>;
  quizScore?: number;
  quizPassed: boolean;
  miniProjectUrl?: string;
  miniProjectDone: boolean;
  notes: string;
  interviewConfidence: Record<string, ConfidenceLevel>;
  startedAt?: string;
}

export interface XpEvent {
  amount: number;
  reason: string;
  timestamp: string;
}

export interface ProgressState {
  completedModules: string[];
  earnedBadges: string[];
  moduleProgress: Record<string, ModuleProgress>;
  totalXp: number;
  xpHistory: XpEvent[];
  streak: number;
  lastActiveDate: string | null;
  completedCapstones: string[];
  masterBadgeEarned: boolean;
  theme: 'dark' | 'light';
  userName: string;
}

const DEFAULT_PROGRESS: ProgressState = {
  completedModules: [],
  earnedBadges: [],
  moduleProgress: {},
  totalXp: 0,
  xpHistory: [],
  streak: 0,
  lastActiveDate: null,
  completedCapstones: [],
  masterBadgeEarned: false,
  theme: 'dark',
  userName: 'Admin',
};

const DEFAULT_MODULE_PROGRESS: ModuleProgress = {
  labsCompleted: {},
  objectivesChecked: {},
  quizScore: undefined,
  quizPassed: false,
  miniProjectUrl: '',
  miniProjectDone: false,
  notes: '',
  interviewConfidence: {},
  startedAt: undefined,
};

export function useProgress() {
  const [progress, setProgress, resetProgress] = useStorage<ProgressState>('progress', DEFAULT_PROGRESS);

  const getModuleProgress = useCallback(
    (moduleId: string): ModuleProgress =>
      progress.moduleProgress[moduleId] ?? { ...DEFAULT_MODULE_PROGRESS },
    [progress.moduleProgress]
  );

  const updateModuleProgress = useCallback(
    (moduleId: string, update: Partial<ModuleProgress>) => {
      setProgress((prev) => {
        const existing = prev.moduleProgress[moduleId] ?? { ...DEFAULT_MODULE_PROGRESS };
        return {
          ...prev,
          moduleProgress: {
            ...prev.moduleProgress,
            [moduleId]: { ...existing, ...update },
          },
        };
      });
    },
    [setProgress]
  );

  const addXp = useCallback(
    (amount: number, reason: string) => {
      setProgress((prev) => {
        const today = new Date().toDateString();
        const lastActive = prev.lastActiveDate;
        const isNewDay = lastActive !== today;
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        const newStreak = isNewDay
          ? lastActive === yesterday
            ? prev.streak + 1
            : 1
          : prev.streak;

        return {
          ...prev,
          totalXp: prev.totalXp + amount,
          xpHistory: [
            ...prev.xpHistory,
            { amount, reason, timestamp: new Date().toISOString() },
          ],
          streak: newStreak,
          lastActiveDate: today,
        };
      });
    },
    [setProgress]
  );

  const completeModule = useCallback(
    (moduleId: string, badgeId: string, xpReward: number) => {
      setProgress((prev) => {
        if (prev.completedModules.includes(moduleId)) return prev;
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        const newStreak =
          prev.lastActiveDate !== today
            ? prev.lastActiveDate === yesterday
              ? prev.streak + 1
              : 1
            : prev.streak;

        const newCompleted = [...prev.completedModules, moduleId];
        const allModuleIds = Array.from({ length: 18 }, (_, i) => `mod-${String(i + 1).padStart(2, '0')}`);
        const masterEarned = allModuleIds.every((id) => newCompleted.includes(id));

        return {
          ...prev,
          completedModules: newCompleted,
          earnedBadges: prev.earnedBadges.includes(badgeId)
            ? prev.earnedBadges
            : [...prev.earnedBadges, badgeId],
          totalXp: prev.totalXp + xpReward,
          xpHistory: [
            ...prev.xpHistory,
            { amount: xpReward, reason: `Completed module: ${moduleId}`, timestamp: new Date().toISOString() },
          ],
          streak: newStreak,
          lastActiveDate: today,
          masterBadgeEarned: masterEarned,
        };
      });
    },
    [setProgress]
  );

  const setLabCompleted = useCallback(
    (moduleId: string, labId: string, completed: boolean) => {
      setProgress((prev) => {
        const mp = prev.moduleProgress[moduleId] ?? { ...DEFAULT_MODULE_PROGRESS };
        const wasCompleted = mp.labsCompleted[labId]?.completed;
        const xpDelta = !wasCompleted && completed ? 50 : wasCompleted && !completed ? -50 : 0;
        return {
          ...prev,
          totalXp: Math.max(0, prev.totalXp + xpDelta),
          moduleProgress: {
            ...prev.moduleProgress,
            [moduleId]: {
              ...mp,
              labsCompleted: {
                ...mp.labsCompleted,
                [labId]: { completed, completedAt: completed ? new Date().toISOString() : undefined },
              },
            },
          },
        };
      });
    },
    [setProgress]
  );

  const setQuizResult = useCallback(
    (moduleId: string, score: number, passed: boolean) => {
      setProgress((prev) => {
        const mp = prev.moduleProgress[moduleId] ?? { ...DEFAULT_MODULE_PROGRESS };
        const wasAlreadyPassed = mp.quizPassed;
        return {
          ...prev,
          totalXp: !wasAlreadyPassed && passed ? prev.totalXp + 100 : prev.totalXp,
          xpHistory: !wasAlreadyPassed && passed
            ? [...prev.xpHistory, { amount: 100, reason: `Quiz passed: ${moduleId}`, timestamp: new Date().toISOString() }]
            : prev.xpHistory,
          moduleProgress: {
            ...prev.moduleProgress,
            [moduleId]: { ...mp, quizScore: score, quizPassed: passed },
          },
        };
      });
    },
    [setProgress]
  );

  const setInterviewConfidence = useCallback(
    (moduleId: string, questionId: string, confidence: ConfidenceLevel) => {
      updateModuleProgress(moduleId, {
        interviewConfidence: {
          ...(progress.moduleProgress[moduleId]?.interviewConfidence ?? {}),
          [questionId]: confidence,
        },
      });
    },
    [updateModuleProgress, progress.moduleProgress]
  );

  const getModuleStatus = useCallback(
    (moduleId: string) => {
      if (progress.completedModules.includes(moduleId)) return 'completed' as const;
      const mp = progress.moduleProgress[moduleId];
      if (mp?.startedAt) return 'in-progress' as const;
      const available = getAvailableModules(progress.completedModules);
      if (available.includes(moduleId)) return 'available' as const;
      return 'locked' as const;
    },
    [progress.completedModules, progress.moduleProgress]
  );

  const setTheme = useCallback(
    (theme: 'dark' | 'light') => {
      setProgress((prev) => ({ ...prev, theme }));
    },
    [setProgress]
  );

  const setUserName = useCallback(
    (name: string) => {
      setProgress((prev) => ({ ...prev, userName: name }));
    },
    [setProgress]
  );

  const importProgress = useCallback(
    (data: ProgressState) => {
      setProgress(data);
    },
    [setProgress]
  );

  return {
    progress,
    getModuleProgress,
    updateModuleProgress,
    addXp,
    completeModule,
    setLabCompleted,
    setQuizResult,
    setInterviewConfidence,
    getModuleStatus,
    setTheme,
    setUserName,
    importProgress,
    resetProgress,
  };
}
