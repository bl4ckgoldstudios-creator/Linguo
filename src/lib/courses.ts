import type { Course, Lesson, Unit } from "./types";

/**
 * Authored course content. Each course is plain data, so new languages and
 * units slot in without code changes. Two fully playable courses ship today
 * (English and Spanish for Portuguese speakers); the catalog UI surfaces every
 * language in `languages.ts` and marks the rest as "coming soon".
 */

const englishCourse: Course = {
  id: "pt-en",
  from: "pt",
  to: "en",
  units: [
    {
      id: "pt-en-u1",
      title: "Unidade 1 — Primeiras palavras",
      description: "Cumprimentos e palavras básicas",
      color: "#58cc02",
      lessons: [
        {
          id: "pt-en-u1-l1",
          title: "Saudações",
          xp: 10,
          exercises: [
            {
              id: "pt-en-u1-l1-e1",
              type: "select",
              prompt: "Selecione a tradução correta",
              question: "Hello",
              emoji: "👋",
              options: ["Olá", "Tchau", "Obrigado", "Por favor"],
              answer: "Olá",
            },
            {
              id: "pt-en-u1-l1-e2",
              type: "select",
              prompt: "Selecione a tradução correta",
              question: "Thank you",
              emoji: "🙏",
              options: ["Desculpe", "Obrigado", "Olá", "Sim"],
              answer: "Obrigado",
            },
            {
              id: "pt-en-u1-l1-e3",
              type: "listen",
              prompt: "O que você ouviu?",
              say: "Goodbye",
              locale: "en-US",
              options: ["Goodbye", "Good morning", "Good night", "Good"],
              answer: "Goodbye",
            },
            {
              id: "pt-en-u1-l1-e4",
              type: "assemble",
              prompt: "Monte a frase em inglês",
              source: "Olá, tudo bem?",
              tokens: ["Hello", "how", "are", "you"],
              distractors: ["am", "the", "good"],
            },
            {
              id: "pt-en-u1-l1-e5",
              type: "translate",
              prompt: "Escreva em inglês",
              source: "Bom dia",
              accept: ["good morning"],
            },
          ],
        },
        {
          id: "pt-en-u1-l2",
          title: "Pessoas",
          xp: 10,
          exercises: [
            {
              id: "pt-en-u1-l2-e1",
              type: "select",
              prompt: "Selecione a tradução correta",
              question: "Woman",
              emoji: "👩",
              options: ["Mulher", "Homem", "Menino", "Menina"],
              answer: "Mulher",
            },
            {
              id: "pt-en-u1-l2-e2",
              type: "select",
              prompt: "Selecione a tradução correta",
              question: "Man",
              emoji: "👨",
              options: ["Mulher", "Homem", "Criança", "Amigo"],
              answer: "Homem",
            },
            {
              id: "pt-en-u1-l2-e3",
              type: "match",
              prompt: "Combine os pares",
              pairs: [
                { source: "Boy", target: "Menino" },
                { source: "Girl", target: "Menina" },
                { source: "Friend", target: "Amigo" },
                { source: "Child", target: "Criança" },
              ],
            },
            {
              id: "pt-en-u1-l2-e4",
              type: "assemble",
              prompt: "Monte a frase em inglês",
              source: "A mulher e o homem",
              tokens: ["The", "woman", "and", "the", "man"],
              distractors: ["boy", "are"],
            },
            {
              id: "pt-en-u1-l2-e5",
              type: "translate",
              prompt: "Escreva em inglês",
              source: "Eu sou um menino",
              accept: ["i am a boy", "i'm a boy"],
            },
          ],
        },
      ],
    },
    {
      id: "pt-en-u2",
      title: "Unidade 2 — Comida e bebida",
      description: "Peça no restaurante",
      color: "#1cb0f6",
      lessons: [
        {
          id: "pt-en-u2-l1",
          title: "No café",
          xp: 15,
          exercises: [
            {
              id: "pt-en-u2-l1-e1",
              type: "select",
              prompt: "Selecione a tradução correta",
              question: "Water",
              emoji: "💧",
              options: ["Água", "Pão", "Leite", "Suco"],
              answer: "Água",
            },
            {
              id: "pt-en-u2-l1-e2",
              type: "select",
              prompt: "Selecione a tradução correta",
              question: "Bread",
              emoji: "🍞",
              options: ["Queijo", "Pão", "Maçã", "Café"],
              answer: "Pão",
            },
            {
              id: "pt-en-u2-l1-e3",
              type: "listen",
              prompt: "O que você ouviu?",
              say: "Coffee",
              locale: "en-US",
              options: ["Coffee", "Tea", "Cake", "Apple"],
              answer: "Coffee",
            },
            {
              id: "pt-en-u2-l1-e4",
              type: "assemble",
              prompt: "Monte a frase em inglês",
              source: "Eu quero água, por favor",
              tokens: ["I", "want", "water", "please"],
              distractors: ["the", "bread", "you"],
            },
            {
              id: "pt-en-u2-l1-e5",
              type: "translate",
              prompt: "Escreva em inglês",
              source: "Eu como pão",
              accept: ["i eat bread"],
            },
          ],
        },
      ],
    },
  ],
};

const spanishCourse: Course = {
  id: "pt-es",
  from: "pt",
  to: "es",
  units: [
    {
      id: "pt-es-u1",
      title: "Unidad 1 — Lo básico",
      description: "Saludos y primeras palabras",
      color: "#ff9600",
      lessons: [
        {
          id: "pt-es-u1-l1",
          title: "Saludos",
          xp: 10,
          exercises: [
            {
              id: "pt-es-u1-l1-e1",
              type: "select",
              prompt: "Selecione a tradução correta",
              question: "Hola",
              emoji: "👋",
              options: ["Olá", "Tchau", "Obrigado", "Bom"],
              answer: "Olá",
            },
            {
              id: "pt-es-u1-l1-e2",
              type: "select",
              prompt: "Selecione a tradução correta",
              question: "Gracias",
              emoji: "🙏",
              options: ["Obrigado", "Desculpe", "Olá", "Adeus"],
              answer: "Obrigado",
            },
            {
              id: "pt-es-u1-l1-e3",
              type: "listen",
              prompt: "O que você ouviu?",
              say: "Buenos días",
              locale: "es-ES",
              options: ["Buenos días", "Buenas noches", "Hola", "Adiós"],
              answer: "Buenos días",
            },
            {
              id: "pt-es-u1-l1-e4",
              type: "assemble",
              prompt: "Monte a frase em espanhol",
              source: "Olá, como vai?",
              tokens: ["Hola", "¿cómo", "estás?"],
              distractors: ["soy", "gracias", "bien"],
            },
            {
              id: "pt-es-u1-l1-e5",
              type: "translate",
              prompt: "Escreva em espanhol",
              source: "Obrigado",
              accept: ["gracias"],
            },
          ],
        },
        {
          id: "pt-es-u1-l2",
          title: "Comida",
          xp: 10,
          exercises: [
            {
              id: "pt-es-u1-l2-e1",
              type: "select",
              prompt: "Selecione a tradução correta",
              question: "Agua",
              emoji: "💧",
              options: ["Água", "Pão", "Leite", "Vinho"],
              answer: "Água",
            },
            {
              id: "pt-es-u1-l2-e2",
              type: "match",
              prompt: "Combine os pares",
              pairs: [
                { source: "Pan", target: "Pão" },
                { source: "Leche", target: "Leite" },
                { source: "Manzana", target: "Maçã" },
                { source: "Café", target: "Café" },
              ],
            },
            {
              id: "pt-es-u1-l2-e3",
              type: "translate",
              prompt: "Escreva em espanhol",
              source: "Eu quero água",
              accept: ["quiero agua", "yo quiero agua"],
            },
          ],
        },
      ],
    },
  ],
};

export const COURSES: Course[] = [englishCourse, spanishCourse];

const COURSE_BY_ID: Record<string, Course> = Object.fromEntries(
  COURSES.map((c) => [c.id, c]),
);

/** Target-language codes that have authored content. */
export const AVAILABLE_TARGETS: string[] = COURSES.map((c) => c.to);

export function getCourse(to: string, from = "pt"): Course | undefined {
  return COURSES.find((c) => c.to === to && c.from === from);
}

export function getCourseById(id: string): Course | undefined {
  return COURSE_BY_ID[id];
}

export interface LessonLocation {
  course: Course;
  unit: Unit;
  lesson: Lesson;
}

export function findLesson(lessonId: string): LessonLocation | undefined {
  for (const course of COURSES) {
    for (const unit of course.units) {
      const lesson = unit.lessons.find((l) => l.id === lessonId);
      if (lesson) return { course, unit, lesson };
    }
  }
  return undefined;
}

/** Ordered flat list of lesson ids for a course (for "next lesson" logic). */
export function lessonOrder(course: Course): string[] {
  return course.units.flatMap((u) => u.lessons.map((l) => l.id));
}
