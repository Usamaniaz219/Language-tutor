import AsyncStorage from "@react-native-async-storage/async-storage";

import { renderHook, waitFor } from "@testing-library/react-native";

import { DAILY_GOAL, useHydrated, useProgress } from "@/store/progress";

beforeEach(() => {
  useProgress.getState().reset();
  jest.clearAllMocks();
});

it("starts with no language, no XP and no streak", () => {
  const s = useProgress.getState();
  expect(s.language).toBeNull();
  expect(s.totalXp).toBe(0);
  expect(s.streak).toBe(0);
  expect(s.completed).toEqual([]);
  expect(DAILY_GOAL).toBe(20);
});

it("remembers the chosen language", () => {
  useProgress.getState().selectLanguage("fr");
  expect(useProgress.getState().language).toBe("fr");
});

it("records a completed lesson with XP, today's log and the streak", () => {
  useProgress.getState().completeLesson("es-1", 15, "2026-12-09");
  const s = useProgress.getState();
  expect(s.completed).toEqual(["es-1"]);
  expect(s.totalXp).toBe(15);
  expect(s.xpByDay).toEqual({ "2026-12-09": 15 });
  expect(s.streak).toBe(1);
  expect(s.lastActiveDay).toBe("2026-12-09");
});

it("adds XP for a replay without listing the lesson twice", () => {
  const { completeLesson } = useProgress.getState();
  completeLesson("es-1", 15, "2026-12-09");
  completeLesson("es-1", 10, "2026-12-09");
  const s = useProgress.getState();
  expect(s.completed).toEqual(["es-1"]);
  expect(s.totalXp).toBe(25);
  expect(s.xpByDay["2026-12-09"]).toBe(25);
  expect(s.streak).toBe(1);
});

it("extends the streak on the next day", () => {
  const { completeLesson } = useProgress.getState();
  completeLesson("es-1", 10, "2026-12-09");
  completeLesson("es-2", 10, "2026-12-10");
  expect(useProgress.getState().streak).toBe(2);
});

it("saves progress to AsyncStorage", async () => {
  useProgress.getState().completeLesson("de-1", 10, "2026-12-09");
  await new Promise((r) => setTimeout(r, 0));
  const saved = JSON.parse((await AsyncStorage.getItem("parlo-progress")) ?? "{}");
  expect(saved.state.completed).toEqual(["de-1"]);
  expect(saved.state.totalXp).toBe(10);
});

it("reports when saved progress has been loaded", async () => {
  const { result } = renderHook(() => useHydrated());
  await waitFor(() => expect(result.current).toBe(true));
});

it("reads progress saved in an earlier session back from storage", async () => {
  await AsyncStorage.setItem(
    "parlo-progress",
    JSON.stringify({ state: { language: "de", completed: ["de-1"], totalXp: 30, xpByDay: {}, streak: 2, lastActiveDay: null }, version: 0 }),
  );
  await useProgress.persist.rehydrate();
  const s = useProgress.getState();
  expect(s.language).toBe("de");
  expect(s.completed).toEqual(["de-1"]);
  expect(s.totalXp).toBe(30);
});
