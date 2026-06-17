"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Mascot } from "@/components/Mascot";
import { LANGUAGES } from "@/lib/languages";
import { AVAILABLE_TARGETS } from "@/lib/courses";
import { useStore } from "@/lib/store";

const FEATURES = [
  {
    emoji: "🎮",
    title: "Aprenda jogando",
    text: "Lições rápidas com XP, níveis, ofensivas e conquistas que viciam (do jeito bom).",
  },
  {
    emoji: "🤖",
    title: "IA que te corrige",
    text: "Correção de gramática e pronúncia, exercícios personalizados e planos de estudo adaptativos.",
  },
  {
    emoji: "🗣️",
    title: "Fale de verdade",
    text: "Reconhecimento de fala e conversação por voz para você praticar sem medo.",
  },
  {
    emoji: "🌍",
    title: "Todos os idiomas",
    text: "De inglês a japonês, a plataforma cresce sem limites — novos idiomas a qualquer momento.",
  },
  {
    emoji: "🏆",
    title: "Ranking mundial",
    text: "Suba nas ligas, dispute com amigos e fique no topo do mundo.",
  },
  {
    emoji: "📱",
    title: "Em qualquer tela",
    text: "Celular, tablet, desktop e navegador. Seu progresso te acompanha em todo lugar.",
  },
];

export default function LandingPage() {
  const router = useRouter();
  const { player, hydrated } = useStore();

  useEffect(() => {
    if (hydrated && player) router.replace("/learn");
  }, [hydrated, player, router]);

  return (
    <div className="flex flex-col">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b-2 border-wing bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <span className="text-2xl font-extrabold text-brand">LinguoVerse</span>
          <Link
            href="/login"
            className="btn-3d border-wing bg-white px-5 py-2 text-sm text-feather"
          >
            Entrar
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-4 py-16 md:flex-row md:py-24">
        <div className="flex flex-1 justify-center">
          <div className="animate-bounce-in rounded-full bg-brand-soft p-10">
            <Mascot size={200} />
          </div>
        </div>
        <div className="flex flex-1 flex-col items-center gap-6 text-center md:items-start md:text-left">
          <h1 className="text-3xl font-extrabold leading-tight text-eel md:text-5xl">
            O jeito gratuito, divertido e eficaz de aprender um idioma!
          </h1>
          <p className="max-w-md text-lg text-hare">
            Lições gamificadas, inteligência artificial e mais de 20 idiomas.
            Comece hoje e mantenha sua ofensiva em chamas. 🔥
          </p>
          <div className="flex w-full max-w-xs flex-col gap-3">
            <Link
              href="/login"
              className="btn-3d border-brand-dark bg-brand px-6 py-3 text-white hover:bg-brand-dark"
            >
              Começar agora
            </Link>
            <Link
              href="/login"
              className="btn-3d border-wing bg-white px-6 py-3 text-feather"
            >
              Já tenho conta
            </Link>
          </div>
        </div>
      </section>

      {/* Language strip */}
      <section className="border-y-2 border-wing bg-snow py-8">
        <div className="mx-auto w-full max-w-6xl px-4">
          <p className="mb-4 text-center text-sm font-bold uppercase tracking-widest text-hare">
            Mais de 20 idiomas para aprender
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {LANGUAGES.map((l) => {
              const ready = AVAILABLE_TARGETS.includes(l.code);
              return (
                <span
                  key={l.code}
                  className={`flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold ${
                    ready
                      ? "border-brand/30 bg-white text-eel"
                      : "border-wing bg-white text-hare"
                  }`}
                  title={ready ? "Disponível" : "Em breve"}
                >
                  <span className="text-xl">{l.flag}</span>
                  {l.nativeName}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <h2 className="mb-10 text-center text-2xl font-extrabold text-eel md:text-3xl">
          Tudo o que você precisa para dominar um idioma
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-3xl border-2 border-wing p-6 transition-transform hover:-translate-y-1"
            >
              <div className="mb-3 text-4xl">{f.emoji}</div>
              <h3 className="mb-1 text-lg font-extrabold text-eel">{f.title}</h3>
              <p className="text-hare">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand py-16">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-4 text-center text-white">
          <h2 className="text-2xl font-extrabold md:text-4xl">
            Pronto para começar sua jornada?
          </h2>
          <p className="text-lg text-white/90">
            É grátis. Escolha um idioma e comece a aprender em segundos.
          </p>
          <Link
            href="/login"
            className="btn-3d border-brand-soft bg-white px-8 py-3 text-brand-dark"
          >
            Criar conta grátis
          </Link>
        </div>
      </section>

      <footer className="border-t-2 border-wing py-8 text-center text-sm text-hare">
        LinguoVerse · Aprenda qualquer idioma, em qualquer lugar.
      </footer>
    </div>
  );
}
