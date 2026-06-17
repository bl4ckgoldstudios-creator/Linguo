"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { getLanguage } from "@/lib/languages";

const NAV = [
  { href: "/learn", label: "Aprender", icon: "🏠" },
  { href: "/leaderboard", label: "Ligas", icon: "🏆" },
  { href: "/profile", label: "Perfil", icon: "👤" },
];

function Stat({ icon, value, color }: { icon: string; value: number | string; color: string }) {
  return (
    <div className="flex items-center gap-1 font-extrabold" style={{ color }}>
      <span className="text-lg leading-none">{icon}</span>
      <span>{value}</span>
    </div>
  );
}

/**
 * App chrome for authenticated pages: a left rail on desktop, a bottom tab bar
 * on mobile, and a top stat strip. Redirects to the landing flow when no
 * player exists yet.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { player, hydrated } = useStore();

  useEffect(() => {
    if (hydrated && !player) router.replace("/");
  }, [hydrated, player, router]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center text-hare">
        Carregando…
      </div>
    );
  }
  if (!player) return null;

  const lang = getLanguage(player.learningLang);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-1 border-r-2 border-wing p-4 md:flex">
        <Link href="/learn" className="mb-6 px-2 text-2xl font-extrabold text-brand">
          LinguoVerse
        </Link>
        {NAV.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-base font-bold uppercase tracking-wide transition-colors ${
                active
                  ? "border-feather/40 bg-feather/10 text-feather"
                  : "border-transparent text-eel hover:bg-snow"
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top stat strip */}
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b-2 border-wing bg-white/90 px-4 py-3 backdrop-blur">
          <Link href="/learn" className="text-xl font-extrabold text-brand md:hidden">
            LinguoVerse
          </Link>
          <div className="flex items-center gap-4">
            {lang && (
              <span className="text-2xl" title={lang.name}>
                {lang.flag}
              </span>
            )}
            <Stat icon="🔥" value={player.streak} color="var(--fox)" />
            <Stat icon="💎" value={player.gems} color="var(--feather-blue)" />
            <Stat icon="❤️" value={player.hearts} color="var(--cardinal)" />
          </div>
        </header>

        <main className="flex-1 px-4 py-6 pb-24 md:pb-6">{children}</main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-20 flex border-t-2 border-wing bg-white md:hidden">
        {NAV.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-xs font-bold ${
                active ? "text-feather" : "text-hare"
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
