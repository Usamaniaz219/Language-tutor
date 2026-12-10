import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { nextStreak } from "@/lib/progress";
import type { LanguageCode } from "@/types/learning";

export const DAILY_GOAL = 20;

type ProgressState = {
  language: LanguageCode | null;
  completed: string[];
  totalXp: number;
  xpByDay: Record<string, number>;
  streak: number;
  lastActiveDay: string | null;
};

type ProgressActions = {
  selectLanguage: (code: LanguageCode) => void;
  completeLesson: (lessonId: string, xp: number, today: string) => void;
  reset: () => void;
};

const initialState: ProgressState = {
  language: null,
  completed: [],
  totalXp: 0,
  xpByDay: {},
  streak: 0,
  lastActiveDay: null,
};

export const useProgress = create<ProgressState & ProgressActions>()(
  persist(
    (set) => ({
      ...initialState,
      selectLanguage: (language) => set({ language }),
      completeLesson: (lessonId, xp, today) =>
        set((s) => ({
          completed: s.completed.includes(lessonId) ? s.completed : [...s.completed, lessonId],
          totalXp: s.totalXp + xp,
          xpByDay: { ...s.xpByDay, [today]: (s.xpByDay[today] ?? 0) + xp },
          ...nextStreak({ streak: s.streak, lastActiveDay: s.lastActiveDay }, today),
        })),
      reset: () => set(initialState),
    }),
    {
      name: "parlo-progress",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ language, completed, totalXp, xpByDay, streak, lastActiveDay }) => ({
        language, completed, totalXp, xpByDay, streak, lastActiveDay,
      }),
    },
  ),
);

/** True once saved progress has been read back from storage. */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(() => useProgress.persist.hasHydrated());
  useEffect(() => {
    const unsubscribe = useProgress.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(useProgress.persist.hasHydrated());
    return unsubscribe;
  }, []);
  return hydrated;
}
