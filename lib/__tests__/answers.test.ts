import { checkAnswer, normalize, stripAccents } from "@/lib/answers";
import type { ArrangeExercise, ChoiceExercise, TranslateExercise } from "@/types/learning";

const choice: ChoiceExercise = {
  id: "c1", type: "choice", prompt: "Pick 'thank you'", options: ["Hola", "Gracias", "Adiós"], answer: "Gracias",
};
const translate: TranslateExercise = {
  id: "t1", type: "translate", prompt: "I would like a coffee", answers: ["Quiero un café", "Me gustaría un café"],
};
const arrange: ArrangeExercise = {
  id: "a1", type: "arrange", prompt: "Where is the station?",
  tokens: ["¿Dónde", "está", "la", "estación?", "el"], answer: ["¿Dónde", "está", "la", "estación?"],
};

describe("normalize", () => {
  it("lowercases, trims, collapses spaces and drops punctuation", () => {
    expect(normalize("  ¿Dónde   ESTÁ la estación?! ")).toBe("dónde está la estación");
  });

  it("treats curly and straight apostrophes the same", () => {
    expect(normalize("J’aime")).toBe(normalize("j'aime"));
  });
});

describe("stripAccents", () => {
  it("removes diacritics but keeps the letters", () => {
    expect(stripAccents("café crème über niño")).toBe("cafe creme uber nino");
  });
});

describe("checkAnswer: choice", () => {
  it("accepts the right option", () => {
    expect(checkAnswer(choice, "Gracias")).toEqual({ result: "correct", expected: "Gracias" });
  });

  it("rejects a wrong option and reports the right one", () => {
    expect(checkAnswer(choice, "Hola")).toEqual({ result: "incorrect", expected: "Gracias" });
  });
});

describe("checkAnswer: translate", () => {
  it("accepts any listed answer regardless of case and punctuation", () => {
    expect(checkAnswer(translate, "me gustaría un café.").result).toBe("correct");
  });

  it("marks missing accents as almost right and shows the accented form", () => {
    expect(checkAnswer(translate, "quiero un cafe")).toEqual({ result: "almost", expected: "Quiero un café" });
  });

  it("rejects a different sentence and shows the first accepted answer", () => {
    expect(checkAnswer(translate, "quiero un té")).toEqual({ result: "incorrect", expected: "Quiero un café" });
  });

  it("rejects an empty answer", () => {
    expect(checkAnswer(translate, "   ").result).toBe("incorrect");
  });
});

describe("checkAnswer: arrange", () => {
  it("accepts the words in the right order", () => {
    expect(checkAnswer(arrange, ["¿Dónde", "está", "la", "estación?"]).result).toBe("correct");
  });

  it("rejects the wrong order or a distractor", () => {
    expect(checkAnswer(arrange, ["está", "¿Dónde", "la", "estación?"]).result).toBe("incorrect");
    expect(checkAnswer(arrange, ["¿Dónde", "está", "el", "estación?"]).result).toBe("incorrect");
  });

  it("shows the full sentence as the expected answer", () => {
    expect(checkAnswer(arrange, []).expected).toBe("¿Dónde está la estación?");
  });
});
