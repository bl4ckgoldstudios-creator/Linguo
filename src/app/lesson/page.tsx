"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { Mascot } from "@/components/Mascot";
import { findLesson, type LessonLocation } from "@/lib/courses";
import { ACHIEVEMENTS } from "@/lib/gamification";
import { speak } from "@/lib/speech";
import { useStore } from "@/lib/store";
import type { Exercise, PlayerState } from "@/lib/types";
import { normalize, shuffle } from "@/lib/util";

export default function LessonPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-hare">Carregando…</div>}>
      <LessonGate />
    </Suspense>
  );
}

function LessonGate() {
  const params = useSearchParams();
  const router = useRouter();
  const { player, hydrated, completeLesson } = useStore();
  const lessonId = params.get("id") ?? "";
  const location = useMemo(() => findLesson(lessonId), [lessonId]);

  useEffect(() => {
    if (hydrated && !player) router.replace("/");
  }, [hydrated, player, router]);

  if (!hydrated || !player) {
    return <div className="p-10 text-center text-hare">Carregando…</div>;
  }
  if (!location) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-lg font-bold text-eel">Lição não encontrada.</p>
        <Link href="/learn" className="btn-3d border-brand-dark bg-brand px-6 py-3 text-white">
          Voltar
        </Link>
      </div>
    );
  }

  return (
    <LessonPlayer player={player} location={location} completeLesson={completeLesson} />
  );
}

function LessonPlayer({
  player,
  location,
  completeLesson,
}: {
  player: PlayerState;
  location: LessonLocation;
  completeLesson: (lessonId: string, xp: number, heartsLost: number) => string[];
}) {
  const startHearts = useMemo(() => Math.max(1, Math.min(5, player.hearts)), [player.hearts]);
  const [index, setIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [hearts, setHearts] = useState(startHearts);
  const [finished, setFinished] = useState(false);
  const [failed, setFailed] = useState(false);
  const [unlocked, setUnlocked] = useState<string[]>([]);

  const exercises = location.lesson.exercises;
  const total = exercises.length;
  const exercise = exercises[index];

  function handleWrong() {
    setMistakes((m) => m + 1);
    setHearts((h) => h - 1);
  }

  function handleDone(correct: boolean) {
    if (!correct && hearts <= 0) {
      setFailed(true);
      return;
    }
    if (index + 1 >= total) {
      const heartsLost = Math.max(0, startHearts - hearts);
      setUnlocked(completeLesson(location.lesson.id, location.lesson.xp, heartsLost));
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
  }

  if (failed) return <FailScreen />;
  if (finished)
    return (
      <ResultScreen
        xp={location.lesson.xp}
        mistakes={mistakes}
        total={total}
        unlocked={unlocked}
      />
    );

  const progress = index / total;

  return (
    <div className="flex min-h-screen flex-col">
      <div className="mx-auto flex w-full max-w-2xl items-center gap-4 px-4 py-4">
        <Link
          href="/learn"
          aria-label="Sair"
          className="text-2xl font-extrabold text-hare hover:text-eel"
        >
          ✕
        </Link>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-wing">
          <div
            className="h-full rounded-full bg-brand transition-all"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <span className="flex items-center gap-1 font-extrabold text-cardinal">
          ❤️ {Math.max(0, hearts)}
        </span>
      </div>

      <ExerciseCard
        key={exercise.id}
        exercise={exercise}
        onWrong={handleWrong}
        onDone={handleDone}
      />
    </div>
  );
}

function ExerciseCard({
  exercise,
  onWrong,
  onDone,
}: {
  exercise: Exercise;
  onWrong: () => void;
  onDone: (correct: boolean) => void;
}) {
  const [phase, setPhase] = useState<"answering" | "checked">("answering");
  const [correct, setCorrect] = useState(false);

  const [selected, setSelected] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [assembled, setAssembled] = useState<string[]>([]);
  const [bank, setBank] = useState<string[]>(() =>
    exercise.type === "assemble"
      ? shuffle([...exercise.tokens, ...exercise.distractors])
      : [],
  );
  const [matched, setMatched] = useState<string[]>([]);
  const [pickSource, setPickSource] = useState<string | null>(null);
  const [wrongTarget, setWrongTarget] = useState<string | null>(null);
  const [matchTargets] = useState<string[]>(() =>
    exercise.type === "match" ? shuffle(exercise.pairs.map((p) => p.target)) : [],
  );

  useEffect(() => {
    if (exercise.type === "listen") {
      const t = setTimeout(() => speak(exercise.say, exercise.locale), 350);
      return () => clearTimeout(t);
    }
  }, [exercise]);

  function check() {
    const ok = isCorrect(exercise, { selected, text, assembled });
    setCorrect(ok);
    if (!ok) onWrong();
    setPhase("checked");
  }

  function tryMatch(target: string) {
    if (exercise.type !== "match" || !pickSource) return;
    const pair = exercise.pairs.find((p) => p.source === pickSource);
    if (pair && pair.target === target) {
      const nextMatched = [...matched, pickSource];
      setMatched(nextMatched);
      setPickSource(null);
      if (nextMatched.length === exercise.pairs.length) {
        setCorrect(true);
        setPhase("checked");
      }
    } else {
      onWrong();
      setWrongTarget(target);
      setTimeout(() => setWrongTarget(null), 500);
      setPickSource(null);
    }
  }

  const canCheck =
    exercise.type === "select" || exercise.type === "listen"
      ? selected !== null
      : exercise.type === "translate"
        ? text.trim().length > 0
        : exercise.type === "assemble"
          ? assembled.length === exercise.tokens.length
          : false;

  return (
    <>
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4">
        <h2 className="mb-6 text-xl font-extrabold text-eel">{exercise.prompt}</h2>

        {(exercise.type === "select" || exercise.type === "listen") && (
          <div className="flex flex-col gap-6">
            {exercise.type === "select" ? (
              <div className="flex items-center gap-4">
                {exercise.emoji && <span className="text-6xl">{exercise.emoji}</span>}
                <span className="text-3xl font-extrabold text-eel">
                  {exercise.question}
                </span>
              </div>
            ) : (
              <button
                onClick={() => speak(exercise.say, exercise.locale)}
                className="btn-3d w-fit border-feather-dark bg-feather px-6 py-4 text-white"
              >
                🔊 Ouvir de novo
              </button>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              {exercise.options.map((opt) => (
                <button
                  key={opt}
                  disabled={phase === "checked"}
                  onClick={() => setSelected(opt)}
                  className={`rounded-2xl border-2 border-b-4 px-4 py-4 text-left text-lg font-bold transition-colors ${
                    selected === opt
                      ? "border-feather bg-feather/10 text-feather"
                      : "border-wing bg-white text-eel hover:bg-snow"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {exercise.type === "translate" && (
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border-2 border-wing bg-snow px-4 py-4 text-xl font-bold text-eel">
              {exercise.source}
            </div>
            <textarea
              value={text}
              disabled={phase === "checked"}
              onChange={(e) => setText(e.target.value)}
              placeholder="Digite sua tradução"
              rows={3}
              className="rounded-2xl border-2 border-wing px-4 py-3 text-lg outline-none focus:border-feather"
            />
          </div>
        )}

        {exercise.type === "assemble" && (
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border-2 border-wing bg-snow px-4 py-3 text-lg font-bold text-eel">
              {exercise.source}
            </div>
            <div className="flex min-h-16 flex-wrap content-start gap-2 border-b-2 border-wing pb-3">
              {assembled.map((tok, i) => (
                <button
                  key={`${tok}-${i}`}
                  disabled={phase === "checked"}
                  onClick={() => {
                    setAssembled((a) => a.filter((_, idx) => idx !== i));
                    setBank((b) => [...b, tok]);
                  }}
                  className="rounded-xl border-2 border-b-4 border-wing bg-white px-3 py-2 font-bold text-eel"
                >
                  {tok}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {bank.map((tok, i) => (
                <button
                  key={`${tok}-${i}`}
                  disabled={phase === "checked"}
                  onClick={() => {
                    setAssembled((a) => [...a, tok]);
                    setBank((b) => b.filter((_, idx) => idx !== i));
                  }}
                  className="rounded-xl border-2 border-b-4 border-wing bg-white px-3 py-2 font-bold text-eel hover:bg-snow"
                >
                  {tok}
                </button>
              ))}
            </div>
          </div>
        )}

        {exercise.type === "match" && (
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-3">
              {exercise.pairs.map((p) => {
                const done = matched.includes(p.source);
                const active = pickSource === p.source;
                return (
                  <button
                    key={p.source}
                    disabled={done}
                    onClick={() => setPickSource(p.source)}
                    className={`rounded-2xl border-2 border-b-4 px-4 py-3 font-bold transition-colors ${
                      done
                        ? "border-brand bg-brand-soft text-brand-dark opacity-60"
                        : active
                          ? "border-feather bg-feather/10 text-feather"
                          : "border-wing bg-white text-eel hover:bg-snow"
                    }`}
                  >
                    {p.source}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-col gap-3">
              {matchTargets.map((target) => {
                const done = matched.some(
                  (s) => exercise.pairs.find((p) => p.source === s)?.target === target,
                );
                const wrong = wrongTarget === target;
                return (
                  <button
                    key={target}
                    disabled={done}
                    onClick={() => tryMatch(target)}
                    className={`rounded-2xl border-2 border-b-4 px-4 py-3 font-bold transition-colors ${
                      done
                        ? "border-brand bg-brand-soft text-brand-dark opacity-60"
                        : wrong
                          ? "border-cardinal bg-cardinal/10 text-cardinal"
                          : "border-wing bg-white text-eel hover:bg-snow"
                    }`}
                  >
                    {target}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <Footer
        phase={phase}
        correct={correct}
        canCheck={canCheck}
        showCheck={exercise.type !== "match"}
        solution={solutionText(exercise)}
        onCheck={check}
        onNext={() => onDone(correct)}
      />
    </>
  );
}

function Footer({
  phase,
  correct,
  canCheck,
  showCheck,
  solution,
  onCheck,
  onNext,
}: {
  phase: "answering" | "checked";
  correct: boolean;
  canCheck: boolean;
  showCheck: boolean;
  solution: string;
  onCheck: () => void;
  onNext: () => void;
}) {
  const bg =
    phase === "checked" ? (correct ? "bg-brand-soft" : "bg-cardinal/10") : "bg-white";
  return (
    <div className={`mt-6 border-t-2 border-wing ${bg}`}>
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 px-4 py-4">
        {phase === "checked" && (
          <div
            className={`flex items-center gap-2 text-lg font-extrabold ${
              correct ? "text-brand-dark" : "text-cardinal-dark"
            }`}
          >
            <span className="text-2xl">{correct ? "✓" : "✕"}</span>
            {correct ? "Muito bem!" : `Resposta: ${solution}`}
          </div>
        )}
        {phase === "answering" ? (
          showCheck ? (
            <button
              disabled={!canCheck}
              onClick={onCheck}
              className="btn-3d border-brand-dark bg-brand px-6 py-3 text-white hover:bg-brand-dark"
            >
              Verificar
            </button>
          ) : (
            <p className="text-center text-sm font-bold text-hare">
              Toque para combinar os pares
            </p>
          )
        ) : (
          <button
            onClick={onNext}
            className={`btn-3d px-6 py-3 text-white ${
              correct
                ? "border-brand-dark bg-brand hover:bg-brand-dark"
                : "border-cardinal-dark bg-cardinal hover:bg-cardinal-dark"
            }`}
          >
            Continuar
          </button>
        )}
      </div>
    </div>
  );
}

function isCorrect(
  exercise: Exercise,
  state: { selected: string | null; text: string; assembled: string[] },
): boolean {
  switch (exercise.type) {
    case "select":
    case "listen":
      return state.selected === exercise.answer;
    case "translate":
      return exercise.accept.map(normalize).includes(normalize(state.text));
    case "assemble":
      return state.assembled.join(" ").trim() === exercise.tokens.join(" ").trim();
    case "match":
      return true;
  }
}

function solutionText(exercise: Exercise): string {
  switch (exercise.type) {
    case "select":
    case "listen":
      return exercise.answer;
    case "translate":
      return exercise.accept[0];
    case "assemble":
      return exercise.tokens.join(" ");
    case "match":
      return "";
  }
}

function FailScreen() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <span className="text-6xl">💔</span>
      <h1 className="text-2xl font-extrabold text-eel">Você ficou sem corações!</h1>
      <p className="max-w-sm text-hare">
        Não desista — revise a lição e tente novamente. Você consegue!
      </p>
      <Link href="/learn" className="btn-3d border-brand-dark bg-brand px-8 py-3 text-white">
        Voltar à trilha
      </Link>
    </div>
  );
}

function ResultScreen({
  xp,
  mistakes,
  total,
  unlocked,
}: {
  xp: number;
  mistakes: number;
  total: number;
  unlocked: string[];
}) {
  const accuracy = Math.round(((total - mistakes) / total) * 100);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <Mascot size={120} />
      <h1 className="text-3xl font-extrabold text-brand">Lição concluída! 🎉</h1>
      <div className="flex flex-wrap justify-center gap-4">
        <Stat label="XP" value={`+${xp}`} color="var(--bee-dark)" />
        <Stat label="Precisão" value={`${accuracy}%`} color="var(--feather-blue)" />
        <Stat label="Erros" value={String(mistakes)} color="var(--cardinal)" />
      </div>
      {unlocked.length > 0 && (
        <div className="rounded-2xl border-2 border-bee bg-bee/10 px-5 py-4">
          <p className="mb-2 font-extrabold text-bee-dark">Nova conquista!</p>
          <div className="flex flex-col gap-1">
            {unlocked.map((id) => {
              const a = ACHIEVEMENTS.find((x) => x.id === id);
              return (
                <span key={id} className="font-bold text-eel">
                  {a?.emoji} {a?.title}
                </span>
              );
            })}
          </div>
        </div>
      )}
      <Link href="/learn" className="btn-3d border-brand-dark bg-brand px-10 py-3 text-white">
        Continuar
      </Link>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="min-w-24 rounded-2xl border-2 px-5 py-3" style={{ borderColor: color }}>
      <div className="text-2xl font-extrabold" style={{ color }}>
        {value}
      </div>
      <div className="text-xs font-bold uppercase tracking-wide text-hare">{label}</div>
    </div>
  );
}
