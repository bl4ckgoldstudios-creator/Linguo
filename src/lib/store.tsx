"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { PlayerState } from "./types";
import {
  MAX_HEARTS,
  nextStreak,
  today,
  unlockedAchievements,
} from "./gamification";

const STORAGE_KEY = "linguoverse:player:v1";

function defaultPlayer(
  name: string,
  fromLang: string,
  learningLang: string,
): PlayerState {
  return {
    name,
    fromLang,
    learningLang,
    xp: 0,
    streak: 0,
    lastActiveDate: null,
    gems: 50,
    hearts: MAX_HEARTS,
    completed: {},
    achievements: [],
  };
}

interface StoreValue {
  player: PlayerState | null;
  hydrated: boolean;
  login: (name: string, fromLang: string, learningLang: string) => void;
  logout: () => void;
  setLearningLang: (code: string) => void;
  /** Records a finished lesson and returns the freshly unlocked achievement ids. */
  completeLesson: (
    lessonId: string,
    xpEarned: number,
    heartsLost: number,
  ) => string[];
  loseHeart: () => void;
  refillHearts: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [player, setPlayer] = useState<PlayerState | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // SSR-safe hydration: localStorage is only available on the client, so we
      // read persisted state once after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setPlayer(JSON.parse(raw) as PlayerState);
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (player) localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // storage may be unavailable (private mode); fail silently
    }
  }, [player, hydrated]);

  const login = useCallback(
    (name: string, fromLang: string, learningLang: string) => {
      setPlayer(defaultPlayer(name || "Estudante", fromLang, learningLang));
    },
    [],
  );

  const logout = useCallback(() => setPlayer(null), []);

  const setLearningLang = useCallback((code: string) => {
    setPlayer((p) => (p ? { ...p, learningLang: code } : p));
  }, []);

  const completeLesson = useCallback(
    (lessonId: string, xpEarned: number, heartsLost: number): string[] => {
      let unlocked: string[] = [];
      setPlayer((p) => {
        if (!p) return p;
        const streak = nextStreak(p.streak, p.lastActiveDate);
        const next: PlayerState = {
          ...p,
          xp: p.xp + xpEarned,
          streak,
          lastActiveDate: today(),
          hearts: Math.max(0, p.hearts - heartsLost),
          gems: p.gems + 5,
          completed: { ...p.completed, [lessonId]: true },
        };
        const all = unlockedAchievements(next);
        unlocked = all.filter((id) => !p.achievements.includes(id));
        next.achievements = all;
        return next;
      });
      return unlocked;
    },
    [],
  );

  const loseHeart = useCallback(() => {
    setPlayer((p) => (p ? { ...p, hearts: Math.max(0, p.hearts - 1) } : p));
  }, []);

  const refillHearts = useCallback(() => {
    setPlayer((p) => {
      if (!p) return p;
      if (p.gems < 350 || p.hearts >= MAX_HEARTS) return p;
      return { ...p, hearts: MAX_HEARTS, gems: p.gems - 350 };
    });
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      player,
      hydrated,
      login,
      logout,
      setLearningLang,
      completeLesson,
      loseHeart,
      refillHearts,
    }),
    [
      player,
      hydrated,
      login,
      logout,
      setLearningLang,
      completeLesson,
      loseHeart,
      refillHearts,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
}
