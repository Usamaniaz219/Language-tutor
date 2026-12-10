import { languages, lessonsFor, getLesson, getLanguage } from "@/data/content";
import { checkAnswer } from "@/lib/answers";
import type { Exercise } from "@/types/learning";

const allLessons = languages.flatMap((l) => lessonsFor(l.code));
const allExercises = allLessons.flatMap((l) => l.exercises);

function correctResponse(e: Exercise): string | string[] {
  if (e.type === "choice") return e.answer;
  if (e.type === "translate") return e.answers[0];
  return e.answer;
}

it("offers Spanish, French and German", () => {
  expect(languages.map((l) => l.code)).toEqual(["es", "fr", "de"]);
});

it.each(languages.map((l) => l.code))("has at least three lessons for %s", (code) => {
  expect(lessonsFor(code).length).toBeGreaterThanOrEqual(3);
  expect(lessonsFor(code).every((l) => l.language === code)).toBe(true);
});

it("uses unique lesson and exercise ids", () => {
  const lessonIds = allLessons.map((l) => l.id);
  const exerciseIds = allExercises.map((e) => e.id);
  expect(new Set(lessonIds).size).toBe(lessonIds.length);
  expect(new Set(exerciseIds).size).toBe(exerciseIds.length);
});

it("gives every lesson 4 to 8 exercises and some XP", () => {
  for (const lesson of allLessons) {
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(4);
    expect(lesson.exercises.length).toBeLessThanOrEqual(8);
    expect(lesson.xp).toBeGreaterThan(0);
  }
});

it("mixes all three exercise types in every lesson", () => {
  for (const lesson of allLessons) {
    expect(new Set(lesson.exercises.map((e) => e.type))).toEqual(new Set(["choice", "translate", "arrange"]));
  }
});

it.each(allExercises.map((e) => [e.id, e] as const))("%s is answerable with its own answer key", (_, e) => {
  expect(checkAnswer(e, correctResponse(e)).result).toBe("correct");
});

it("lists each choice answer exactly once among the options", () => {
  for (const e of allExercises) {
    if (e.type === "choice") expect(e.options.filter((o) => o === e.answer)).toHaveLength(1);
  }
});

it("can build every arrange answer from its tokens, with at least one distractor", () => {
  for (const e of allExercises) {
    if (e.type !== "arrange") continue;
    const pool = [...e.tokens];
    for (const word of e.answer) {
      const i = pool.indexOf(word);
      expect(i).toBeGreaterThan(-1);
      pool.splice(i, 1);
    }
    expect(pool.length).toBeGreaterThan(0);
  }
});

it("looks lessons and languages up by id", () => {
  expect(getLesson("es-1")?.language).toBe("es");
  expect(getLesson("nope")).toBeUndefined();
  expect(getLanguage("fr")?.name).toBe("French");
});
