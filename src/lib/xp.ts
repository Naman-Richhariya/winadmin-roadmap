export interface Level {
  name: string;
  minXp: number;
  maxXp: number;
  color: string;
  icon: string;
}

export const LEVELS: Level[] = [
  { name: 'Novice',       minXp: 0,     maxXp: 999,   color: '#6B7280', icon: '🌱' },
  { name: 'Apprentice',   minXp: 1000,  maxXp: 2999,  color: '#3B82F6', icon: '⚙️' },
  { name: 'Practitioner', minXp: 3000,  maxXp: 5999,  color: '#10B981', icon: '🔧' },
  { name: 'Engineer',     minXp: 6000,  maxXp: 9999,  color: '#F59E0B', icon: '🖥️' },
  { name: 'Architect',    minXp: 10000, maxXp: 14999, color: '#8B5CF6', icon: '🏗️' },
  { name: 'Master',       minXp: 15000, maxXp: Infinity, color: '#EF4444', icon: '👑' },
];

export const XP_VALUES = {
  lab: 50,
  quiz: 100,
  miniProject: 200,
  module: 500,
  capstone: 1500,
  dailyStreak: 25,
  interviewQuestion: 10,
} as const;

export function getLevelForXp(xp: number): Level {
  return LEVELS.slice().reverse().find((l) => xp >= l.minXp) ?? LEVELS[0];
}

export function getXpProgressInLevel(xp: number): { current: number; total: number; percent: number } {
  const level = getLevelForXp(xp);
  if (level.maxXp === Infinity) {
    return { current: xp - level.minXp, total: 5000, percent: 100 };
  }
  const total = level.maxXp - level.minXp + 1;
  const current = xp - level.minXp;
  return { current, total, percent: Math.min(100, Math.round((current / total) * 100)) };
}

export function formatXp(xp: number): string {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}k`;
  return xp.toString();
}
