"use client";

import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { AVAILABLE_TARGETS } from "@/lib/courses";
import { ACHIEVEMENTS, levelProgress } from "@/lib/gamification";
import { getLanguage, LANGUAGES } from "@/lib/languages";
import { useStore } from "@/lib/store";

export default function ProfilePage() {
  const router = useRouter();
  const { player, setLearningLang, refillHearts, logout } = useStore();

  if (!player) return null;

  const lvl = levelProgress(player.xp);
  const lessonsDone = Object.keys(player.completed).length;

  const stats = [
    { icon: "🔥", label: "Ofensiva", value: player.streak },
    { icon: "⚡", label: "XP total", value: player.xp },
    { icon: "📘", label: "Lições", value: lessonsDone },
    { icon: "💎", label: "Gemas", value: player.gems },
  ];

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl space-y-8">
        {/* header card */}
        <div className="rounded-3xl border-2 border-wing p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-3xl font-extrabold text-white">
              {player.name.slice(0, 1).toUpperCase()}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-extrabold text-eel">{player.name}</h1>
              <p className="font-bold text-hare">Nível {lvl.level}</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="mb-1 flex justify-between text-xs font-bold text-hare">
              <span>Nível {lvl.level}</span>
              <span>
                {lvl.current}/{lvl.needed} XP
              </span>
            </div>
            <div className="h-4 overflow-hidden rounded-full bg-wing">
              <div
                className="h-full rounded-full bg-bee transition-all"
                style={{ width: `${lvl.ratio * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* stats */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border-2 border-wing px-4 py-4 text-center"
            >
              <div className="text-3xl">{s.icon}</div>
              <div className="text-xl font-extrabold text-eel">{s.value}</div>
              <div className="text-xs font-bold uppercase tracking-wide text-hare">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* hearts refill */}
        <div className="flex items-center justify-between rounded-2xl border-2 border-wing px-5 py-4">
          <div>
            <p className="font-extrabold text-eel">Corações ❤️ {player.hearts}/5</p>
            <p className="text-sm text-hare">Recarregue com 350 gemas</p>
          </div>
          <button
            onClick={refillHearts}
            disabled={player.gems < 350 || player.hearts >= 5}
            className="btn-3d border-feather-dark bg-feather px-5 py-2 text-sm text-white"
          >
            Recarregar
          </button>
        </div>

        {/* achievements */}
        <section>
          <h2 className="mb-3 text-lg font-extrabold text-eel">Conquistas</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {ACHIEVEMENTS.map((a) => {
              const ratio = a.progress(player);
              const done = ratio >= 1;
              return (
                <div
                  key={a.id}
                  className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 ${
                    done ? "border-bee bg-bee/10" : "border-wing"
                  }`}
                >
                  <span className={`text-3xl ${done ? "" : "grayscale opacity-50"}`}>
                    {a.emoji}
                  </span>
                  <div className="flex-1">
                    <p className="font-extrabold text-eel">{a.title}</p>
                    <p className="text-xs text-hare">{a.description}</p>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-wing">
                      <div
                        className="h-full rounded-full bg-bee"
                        style={{ width: `${ratio * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* language switcher */}
        <section>
          <h2 className="mb-3 text-lg font-extrabold text-eel">Idioma atual</h2>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.filter((l) => AVAILABLE_TARGETS.includes(l.code)).map((l) => {
              const active = player.learningLang === l.code;
              return (
                <button
                  key={l.code}
                  onClick={() => setLearningLang(l.code)}
                  className={`flex items-center gap-2 rounded-2xl border-2 px-4 py-2 font-bold ${
                    active
                      ? "border-brand bg-brand-soft text-brand-dark"
                      : "border-wing text-eel hover:bg-snow"
                  }`}
                >
                  <span className="text-xl">{l.flag}</span>
                  {getLanguage(l.code)?.name}
                </button>
              );
            })}
          </div>
        </section>

        <button
          onClick={() => {
            logout();
            router.push("/");
          }}
          className="btn-3d w-full border-cardinal-dark bg-cardinal px-6 py-3 text-white"
        >
          Sair
        </button>
      </div>
    </AppShell>
  );
}
