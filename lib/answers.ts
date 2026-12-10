import type { Check, Exercise } from "@/types/learning";

/** Lowercase, unify apostrophes, drop punctuation and collapse whitespace. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[¿¡?!.,;:"«»“”()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** "café" -> "cafe". Used to tell a missing accent apart from a wrong word. */
export function stripAccents(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function checkAnswer(exercise: Exercise, response: string | string[]): Check {
  switch (exercise.type) {
    case "choice":
      return {
        result: response === exercise.answer ? "correct" : "incorrect",
        expected: exercise.answer,
      };

    case "arrange": {
      const words = Array.isArray(response) ? response : [response];
      const correct =
        words.length === exercise.answer.length && words.every((word, i) => word === exercise.answer[i]);
      return { result: correct ? "correct" : "incorrect", expected: exercise.answer.join(" ") };
    }

    case "translate": {
      const typed = normalize(Array.isArray(response) ? response.join(" ") : response);
      const expected = exercise.answers[0];
      if (!typed) return { result: "incorrect", expected };

      const exact = exercise.answers.find((answer) => normalize(answer) === typed);
      if (exact) return { result: "correct", expected: exact };

      const nearly = exercise.answers.find((answer) => stripAccents(normalize(answer)) === stripAccents(typed));
      if (nearly) return { result: "almost", expected: nearly };

      return { result: "incorrect", expected };
    }
  }
}
