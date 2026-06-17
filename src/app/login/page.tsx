"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mascot } from "@/components/Mascot";
import { LANGUAGES } from "@/lib/languages";
import { AVAILABLE_TARGETS } from "@/lib/courses";
import { useStore } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useStore();
  const [name, setName] = useState("");
  const [target, setTarget] = useState(AVAILABLE_TARGETS[0]);

  function start(e: React.FormEvent) {
    e.preventDefault();
    login(name.trim() || "Estudante", "pt", target);
    router.push("/learn");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b-2 border-wing">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-3">
          <Link href="/" className="text-2xl font-extrabold text-brand">
            LinguoVerse
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center gap-6 px-4 py-10">
        <Mascot size={96} />
        <h1 className="text-center text-2xl font-extrabold text-eel">
          Vamos começar! O que você quer aprender?
        </h1>

        <form onSubmit={start} className="flex w-full flex-col gap-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {LANGUAGES.map((l) => {
              const ready = AVAILABLE_TARGETS.includes(l.code);
              const selected = target === l.code;
              return (
                <button
                  type="button"
                  key={l.code}
                  disabled={!ready}
                  onClick={() => setTarget(l.code)}
                  className={`flex flex-col items-center gap-1 rounded-2xl border-2 px-3 py-4 text-sm font-bold transition-colors ${
                    selected
                      ? "border-brand bg-brand-soft text-brand-dark"
                      : ready
                        ? "border-wing bg-white text-eel hover:border-brand/40"
                        : "cursor-not-allowed border-wing bg-snow text-hare"
                  }`}
                >
                  <span className="text-3xl">{l.flag}</span>
                  {l.nativeName}
                  {!ready && (
                    <span className="text-[10px] uppercase tracking-wide">
                      em breve
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <label className="flex flex-col gap-1 font-bold text-eel">
            Como podemos te chamar?
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome"
              className="rounded-2xl border-2 border-wing px-4 py-3 font-normal text-eel outline-none focus:border-feather"
            />
          </label>

          <button
            type="submit"
            className="btn-3d border-brand-dark bg-brand px-6 py-3 text-white hover:bg-brand-dark"
          >
            Começar a aprender
          </button>
        </form>

        <p className="text-center text-xs text-hare">
          Demonstração: seu progresso é salvo apenas neste navegador.
        </p>
      </main>
    </div>
  );
}
