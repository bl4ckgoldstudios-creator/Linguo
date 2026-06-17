"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { getCourse, lessonOrder } from "@/lib/courses";
import { getLanguage } from "@/lib/languages";
import { useStore } from "@/lib/store";
import type { Lesson } from "@/lib/types";

type NodeState = "done" | "current" | "locked";

function LessonNode({
  lesson,
  state,
  color,
  offset,
}: {
  lesson: Lesson;
  state: NodeState;
  color: string;
  offset: number;
}) {
  const base =
    "relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] text-3xl font-extrabold transition-transform";

  const content =
    state === "done" ? "✓" : state === "current" ? "★" : "🔒";

  const style =
    state === "locked"
      ? { backgroundColor: "#e5e5e5", borderColor: "#cfcfcf", color: "#afafaf" }
      : { backgroundColor: color, borderColor: shade(color), color: "#fff" };

  const node = (
    <div className="flex flex-col items-center gap-1" style={{ marginLeft: offset }}>
      {state === "current" && (
        <div className="animate-bounce-in rounded-xl border-2 border-wing bg-white px-3 py-1 text-xs font-extrabold uppercase text-brand shadow-sm">
          Começar
        </div>
      )}
      <div
        className={`${base} ${state !== "locked" ? "hover:scale-105 active:translate-y-1" : "cursor-not-allowed"}`}
        style={style}
      >
        {content}
      </div>
      <span className="max-w-[7rem] text-center text-xs font-bold text-hare">
        {lesson.title}
      </span>
    </div>
  );

  if (state === "locked") return node;
  return (
    <Link href={`/lesson?id=${lesson.id}`} aria-label={lesson.title}>
      {node}
    </Link>
  );
}

/** Darken a hex color for the 3D bottom border. */
function shade(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, ((n >> 16) & 255) - 40);
  const g = Math.max(0, ((n >> 8) & 255) - 40);
  const b = Math.max(0, (n & 255) - 40);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

const WAVE = [0, 48, 72, 48, 0, -48, -72, -48];

export default function LearnPage() {
  const { player } = useStore();
  const router = useRouter();

  if (!player) return null;

  const course = getCourse(player.learningLang);
  const lang = getLanguage(player.learningLang);

  if (!course) {
    return (
      <AppShell>
        <div className="mx-auto max-w-md py-16 text-center">
          <p className="text-lg font-bold text-eel">
            O curso de {lang?.name} ainda está em construção.
          </p>
          <button
            onClick={() => router.push("/profile")}
            className="btn-3d mt-4 border-brand-dark bg-brand px-6 py-3 text-white"
          >
            Trocar de idioma
          </button>
        </div>
      </AppShell>
    );
  }

  const order = lessonOrder(course);
  const firstIncomplete = order.find((id) => !player.completed[id]);

  return (
    <AppShell>
      <div className="mx-auto max-w-xl space-y-10">
        {course.units.map((unit) => (
          <section key={unit.id}>
            <div
              className="mb-8 flex items-center justify-between rounded-2xl px-5 py-4 text-white"
              style={{ backgroundColor: unit.color }}
            >
              <div>
                <h2 className="text-lg font-extrabold">{unit.title}</h2>
                <p className="text-sm text-white/85">{unit.description}</p>
              </div>
              <span className="text-3xl">{lang?.flag}</span>
            </div>

            <div className="flex flex-col items-center gap-6">
              {unit.lessons.map((lesson) => {
                const nodeIndex = order.indexOf(lesson.id);
                const done = !!player.completed[lesson.id];
                const state: NodeState = done
                  ? "done"
                  : lesson.id === firstIncomplete
                    ? "current"
                    : "locked";
                return (
                  <LessonNode
                    key={lesson.id}
                    lesson={lesson}
                    state={state}
                    color={unit.color}
                    offset={WAVE[nodeIndex % WAVE.length]}
                  />
                );
              })}
            </div>
          </section>
        ))}

        <p className="py-6 text-center text-sm text-hare">
          🎉 Mais unidades chegando em breve!
        </p>
      </div>
    </AppShell>
  );
}
