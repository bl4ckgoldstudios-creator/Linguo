import type { Achievement, PlayerState } from "./types";

/** XP thresholds grow quadratically; level 1 starts at 0 XP. */
export function levelFromXp(xp: number): number {
  return Math.floor(Math.sqrt(xp / 50)) + 1;
}

export function xpForLevel(level: number): number {
  return 50 * (level - 1) ** 2;
}

export interface LevelProgress {
  level: number;
  current: number;
  needed: number;
  ratio: number;
}

export function levelProgress(xp: number): LevelProgress {
  const level = levelFromXp(xp);
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const current = xp - base;
  const needed = next - base;
  return { level, current, needed, ratio: needed === 0 ? 0 : current / needed };
}

export const MAX_HEARTS = 5;

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-steps",
    title: "Primeiros passos",
    description: "Complete sua primeira lição",
    emoji: "🐣",
    progress: (p) => Math.min(1, Object.keys(p.completed).length / 1),
  },
  {
    id: "wildfire",
    title: "Em chamas",
    description: "Mantenha uma ofensiva de 3 dias",
    emoji: "🔥",
    progress: (p) => Math.min(1, p.streak / 3),
  },
  {
    id: "scholar",
    title: "Estudioso",
    description: "Acumule 100 XP",
    emoji: "📚",
    progress: (p) => Math.min(1, p.xp / 100),
  },
  {
    id: "champion",
    title: "Campeão",
    description: "Complete 5 lições",
    emoji: "🏆",
    progress: (p) => Math.min(1, Object.keys(p.completed).length / 5),
  },
  {
    id: "sage",
    title: "Sábio",
    description: "Alcance o nível 5",
    emoji: "🦉",
    progress: (p) => Math.min(1, levelFromXp(p.xp) / 5),
  },
];

export function unlockedAchievements(p: PlayerState): string[] {
  return ACHIEVEMENTS.filter((a) => a.progress(p) >= 1).map((a) => a.id);
}

/** yyyy-mm-dd in the user's local timezone. */
export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + "T00:00:00");
  const db = new Date(b + "T00:00:00");
  return Math.round((db.getTime() - da.getTime()) / 86_400_000);
}

/**
 * Returns the new streak after activity today, given the previous streak and
 * the last active date. Same-day activity keeps the streak; a one-day gap
 * extends it; any larger gap resets to 1.
 */
export function nextStreak(
  prevStreak: number,
  lastActive: string | null,
): number {
  const t = today();
  if (!lastActive) return 1;
  const gap = daysBetween(lastActive, t);
  if (gap <= 0) return Math.max(prevStreak, 1);
  if (gap === 1) return prevStreak + 1;
  return 1;
}
