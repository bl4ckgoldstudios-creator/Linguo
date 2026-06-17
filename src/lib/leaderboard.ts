export interface LeaderboardEntry {
  name: string;
  xp: number;
  flag: string;
  isYou?: boolean;
}

/** Static rivals used to populate the weekly league alongside the real user. */
export const BOT_RIVALS: LeaderboardEntry[] = [
  { name: "Mariana", xp: 920, flag: "🇧🇷" },
  { name: "Liam", xp: 870, flag: "🇮🇪" },
  { name: "Sofía", xp: 810, flag: "🇲🇽" },
  { name: "Kenji", xp: 760, flag: "🇯🇵" },
  { name: "Anna", xp: 690, flag: "🇩🇪" },
  { name: "Lucas", xp: 540, flag: "🇧🇷" },
  { name: "Chloé", xp: 430, flag: "🇫🇷" },
  { name: "Mateo", xp: 310, flag: "🇦🇷" },
  { name: "Yuki", xp: 220, flag: "🇯🇵" },
  { name: "Olga", xp: 140, flag: "🇷🇺" },
];

export function buildLeaderboard(
  you: { name: string; xp: number; flag: string } | null,
): LeaderboardEntry[] {
  const entries = [...BOT_RIVALS];
  if (you) entries.push({ ...you, isYou: true });
  return entries.sort((a, b) => b.xp - a.xp);
}
