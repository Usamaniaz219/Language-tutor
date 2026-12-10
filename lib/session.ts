import { checkAnswer } from "@/lib/answers";
import type { Check, Exercise } from "@/types/learning";

export type Session = {
  exercises: Exercise[];
  /** Indexes still to answer; missed exercises go back on the end. */
  queue: number[];
  status: "answering" | "feedback" | "finished";
  lastCheck: Check | null;
  mistakes: number;
  /** Exercises answered right at least once. */
  solved: number[];
  /** First-attempt result for each exercise index. */
  firstTry: Record<number, boolean>;
  progress: number;
  accuracy: number;
};

function derive(s: Omit<Session, "progress" | "accuracy">): Session {
  const total = s.exercises.length;
  const attempts = Object.values(s.firstTry);
  return {
    ...s,
    progress: total === 0 ? 1 : s.solved.length / total,
    accuracy: attempts.length === 0 ? 1 : attempts.filter(Boolean).length / attempts.length,
  };
}

export function createSession(exercises: Exercise[]): Session {
  return derive({
    exercises,
    queue: exercises.map((_, i) => i),
    status: exercises.length === 0 ? "finished" : "answering",
    lastCheck: null,
    mistakes: 0,
    solved: [],
    firstTry: {},
  });
}

export function currentExercise(s: Session): Exercise | undefined {
  return s.status === "finished" ? undefined : s.exercises[s.queue[0]];
}

export function submit(s: Session, response: string | string[]): Session {
  const exercise = currentExercise(s);
  if (s.status !== "answering" || !exercise) return s;

  const index = s.queue[0];
  const check = checkAnswer(exercise, response);
  const passed = check.result !== "incorrect";

  return derive({
    ...s,
    status: "feedback",
    lastCheck: check,
    mistakes: passed ? s.mistakes : s.mistakes + 1,
    solved: passed && !s.solved.includes(index) ? [...s.solved, index] : s.solved,
    firstTry: index in s.firstTry ? s.firstTry : { ...s.firstTry, [index]: passed },
  });
}

export function next(s: Session): Session {
  if (s.status !== "feedback") return s;
  const [index, ...rest] = s.queue;
  const queue = s.lastCheck?.result === "incorrect" ? [...rest, index] : rest;
  return derive({ ...s, queue, status: queue.length === 0 ? "finished" : "answering", lastCheck: null });
}
