export type LanguageCode = "es" | "fr" | "de";

export type Language = {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  /** "Hello" in the language, used to greet the learner. */
  greeting: string;
};

/** Pick the correct option. */
export type ChoiceExercise = {
  id: string;
  type: "choice";
  prompt: string;
  options: string[];
  answer: string;
};

/** Type a translation. Any of `answers` is accepted. */
export type TranslateExercise = {
  id: string;
  type: "translate";
  prompt: string;
  answers: string[];
};

/** Build the sentence by tapping words in order. `tokens` includes distractors. */
export type ArrangeExercise = {
  id: string;
  type: "arrange";
  prompt: string;
  tokens: string[];
  answer: string[];
};

export type Exercise = ChoiceExercise | TranslateExercise | ArrangeExercise;

export type Lesson = {
  id: string;
  language: LanguageCode;
  title: string;
  description: string;
  icon: string;
  xp: number;
  exercises: Exercise[];
};

export type AnswerResult = "correct" | "almost" | "incorrect";

export type Check = {
  result: AnswerResult;
  /** The answer to show the learner after checking. */
  expected: string;
};
