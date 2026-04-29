import { track1Modules } from './modules-track1';
import { track2Modules } from './modules-track2';
import { track3Modules } from './modules-track3';
import { track4Modules } from './modules-track4';
import { track5Modules } from './modules-track5';
import type { Module } from './types';

export const ALL_MODULES: Module[] = [
  ...track1Modules,
  ...track2Modules,
  ...track3Modules,
  ...track4Modules,
  ...track5Modules,
];

export const getModuleById = (id: string): Module | undefined =>
  ALL_MODULES.find((m) => m.id === id);

export const getAvailableModules = (completedIds: string[]): string[] =>
  ALL_MODULES.filter((m) =>
    m.prerequisites.every((prereq) => completedIds.includes(prereq))
  ).map((m) => m.id);
