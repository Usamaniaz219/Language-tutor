import { createSession, currentExercise, next, submit } from "@/lib/session";
import type { Exercise } from "@/types/learning";

const exercises: Exercise[] = [
  { id: "e1", type: "choice", prompt: "Hello?", options: ["Hola", "Adiós"], answer: "Hola" },
  { id: "e2", type: "choice", prompt: "Bye?", options: ["Hola", "Adiós"], answer: "Adiós" },
];

it("starts on the first exercise, answering", () => {
  const s = createSession(exercises);
  expect(currentExercise(s)?.id).toBe("e1");
  expect(s.status).toBe("answering");
  expect(s.progress).toBe(0);
});

it("shows feedback after an answer, then moves on", () => {
  let s = submit(createSession(exercises), "Hola");
  expect(s.status).toBe("feedback");
  expect(s.lastCheck?.result).toBe("correct");

  s = next(s);
  expect(currentExercise(s)?.id).toBe("e2");
  expect(s.status).toBe("answering");
  expect(s.progress).toBe(0.5);
});

it("finishes after the last exercise with no mistakes", () => {
  let s = next(submit(createSession(exercises), "Hola"));
  s = next(submit(s, "Adiós"));
  expect(s.status).toBe("finished");
  expect(s.mistakes).toBe(0);
  expect(s.progress).toBe(1);
});

it("counts a mistake and repeats the missed exercise at the end", () => {
  let s = next(submit(createSession(exercises), "Adiós")); // wrong
  expect(s.mistakes).toBe(1);
  s = next(submit(s, "Adiós")); // e2 right
  expect(currentExercise(s)?.id).toBe("e1"); // retry
  s = next(submit(s, "Hola"));
  expect(s.status).toBe("finished");
  expect(s.mistakes).toBe(1);
});

it("counts an almost-right answer as correct, not a mistake", () => {
  const typed: Exercise[] = [{ id: "t", type: "translate", prompt: "coffee", answers: ["café"] }];
  const s = submit(createSession(typed), "cafe");
  expect(s.lastCheck?.result).toBe("almost");
  expect(next(s).status).toBe("finished");
  expect(s.mistakes).toBe(0);
});

it("ignores submit outside answering and next outside feedback", () => {
  const s = createSession(exercises);
  expect(next(s)).toBe(s);
  const answered = submit(s, "Hola");
  expect(submit(answered, "Adiós")).toBe(answered);
});

it("reports accuracy over first attempts", () => {
  let s = next(submit(createSession(exercises), "Adiós"));
  s = next(submit(s, "Adiós"));
  s = next(submit(s, "Hola"));
  expect(s.accuracy).toBe(0.5);
});
