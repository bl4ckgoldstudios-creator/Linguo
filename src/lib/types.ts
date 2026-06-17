/**
 * Core domain types for LinguoVerse.
 *
 * The model is intentionally language-agnostic: a `Course` connects a source
 * language to a target language and contains the full learning tree. New
 * languages and courses can be added purely as data, without touching the
 * application logic.
 */

export interface Language {
  /** ISO 639-1 (or best-effort) code, e.g. "en", "pt", "zh". */
  code: string;
  /** English name, e.g. "English". */
  name: string;
  /** Endonym, e.g. "Português". */
  nativeName: string;
  /** Flag emoji used across the UI. */
  flag: string;
}

export type ExerciseType =
  | "select" // multiple choice (with optional image/emoji)
  | "translate" // free-text translation
  | "assemble" // build a sentence from word tiles
  | "listen" // hear the word, pick the meaning
  | "match"; // match pairs between languages

interface BaseExercise {
  id: string;
  type: ExerciseType;
}

export interface SelectExercise extends BaseExercise {
  type: "select";
  /** Instruction, e.g. "Select the correct translation". */
  prompt: string;
  /** Word/phrase being asked about. */
  question: string;
  /** Optional emoji shown as an illustration. */
  emoji?: string;
  options: string[];
  answer: string;
}

export interface TranslateExercise extends BaseExercise {
  type: "translate";
  prompt: string;
  /** Source sentence to translate. */
  source: string;
  /** Accepted answers (case/punctuation-insensitive comparison). */
  accept: string[];
}

export interface AssembleExercise extends BaseExercise {
  type: "assemble";
  prompt: string;
  source: string;
  /** Correct ordered tokens. */
  tokens: string[];
  /** Extra distractor tokens mixed into the word bank. */
  distractors: string[];
}

export interface ListenExercise extends BaseExercise {
  type: "listen";
  prompt: string;
  /** Text that is spoken aloud via the Web Speech API. */
  say: string;
  /** BCP-47 voice locale, e.g. "en-US". */
  locale: string;
  options: string[];
  answer: string;
}

export interface MatchExercise extends BaseExercise {
  type: "match";
  prompt: string;
  pairs: { source: string; target: string }[];
}

export type Exercise =
  | SelectExercise
  | TranslateExercise
  | AssembleExercise
  | ListenExercise
  | MatchExercise;

export interface Lesson {
  id: string;
  title: string;
  /** Short XP reward hint; actual XP is computed at runtime. */
  xp: number;
  exercises: Exercise[];
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  /** Tailwind-friendly hex used to theme the unit header and nodes. */
  color: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  /** Language the learner already speaks. */
  from: string;
  /** Language being learned. */
  to: string;
  units: Unit[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  emoji: string;
  /** Returns progress in [0,1] given the player state. */
  progress: (p: PlayerState) => number;
}

export interface PlayerState {
  name: string;
  /** Code of the language the user speaks. */
  fromLang: string;
  /** Code of the active course's target language. */
  learningLang: string;
  xp: number;
  /** Consecutive-day streak. */
  streak: number;
  /** ISO date (yyyy-mm-dd) of last activity, for streak math. */
  lastActiveDate: string | null;
  gems: number;
  hearts: number;
  /** Lessons fully completed, keyed by lesson id. */
  completed: Record<string, boolean>;
  /** Unlocked achievement ids. */
  achievements: string[];
}
