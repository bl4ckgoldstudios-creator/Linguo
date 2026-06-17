"use client";

import { AppShell } from "@/components/AppShell";
import { getLanguage } from "@/lib/languages";
import { buildLeaderboard } from "@/lib/leaderboard";
import { useStore } from "@/lib/store";

const MEDALS = ["🥇", "🥈", "🥉"];

export default function LeaderboardPage() {
  const { player } = useStore();
  if (!player) return null;

  const flag = getLanguage(player.fromLang)?.flag ?? "🌎";
  const entries = buildLeaderboard({ name: player.name, xp: player.xp, flag });

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 rounded-3xl bg-bee/15 p-6 text-center">
          <div className="text-5xl">🏆</div>
          <h1 className="mt-2 text-2xl font-extrabold text-eel">Liga Esmeralda</h1>
          <p className="text-hare">
            Ganhe XP completando lições e suba no ranking desta semana.
          </p>
        </div>

        <ul className="overflow-hidden rounded-3xl border-2 border-wing">
          {entries.map((e, i) => (
            <li
              key={`${e.name}-${i}`}
              className={`flex items-center gap-4 border-b-2 border-wing px-4 py-3 last:border-b-0 ${
                e.isYou ? "bg-brand-soft" : "bg-white"
              }`}
            >
              <span className="w-8 text-center text-lg font-extrabold text-hare">
                {MEDALS[i] ?? i + 1}
              </span>
              <span className="text-2xl">{e.flag}</span>
              <span
                className={`flex-1 font-extrabold ${
                  e.isYou ? "text-brand-dark" : "text-eel"
                }`}
              >
                {e.name}
                {e.isYou && " (você)"}
              </span>
              <span className="font-extrabold text-bee-dark">{e.xp} XP</span>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
