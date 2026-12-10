import { fireEvent, render, screen } from "@testing-library/react-native";

import Home from "@/app/home";
import Index from "@/app/index";
import Languages from "@/app/languages";
import LessonScreen from "@/app/lesson/[id]";
import Onboarding from "@/app/onboarding";
import Results from "@/app/results";
import { dateKey } from "@/lib/progress";
import { useProgress } from "@/store/progress";
import { router, setParams } from "@/test-utils/router";

beforeEach(() => {
  useProgress.getState().reset();
  jest.clearAllMocks();
  setParams({});
});

describe("start", () => {
  it("sends a new learner to onboarding", () => {
    render(<Index />);
    expect(screen.getByText("redirect:/onboarding")).toBeOnTheScreen();
  });

  it("sends a returning learner home", () => {
    useProgress.getState().selectLanguage("es");
    render(<Index />);
    expect(screen.getByText("redirect:/home")).toBeOnTheScreen();
  });
});

describe("onboarding", () => {
  it("shows the mascot and moves on to choosing a language", () => {
    render(<Onboarding />);
    expect(screen.getByLabelText("Parlo mascot")).toBeOnTheScreen();
    fireEvent.press(screen.getByRole("button", { name: "Get started" }));
    expect(router.push).toHaveBeenCalledWith("/languages");
  });
});

describe("languages", () => {
  it("offers three languages and saves the choice", () => {
    render(<Languages />);
    expect(screen.getByRole("button", { name: /Spanish/ })).toBeOnTheScreen();
    expect(screen.getByRole("button", { name: /German/ })).toBeOnTheScreen();

    fireEvent.press(screen.getByRole("button", { name: /French/ }));
    expect(useProgress.getState().language).toBe("fr");
    expect(router.replace).toHaveBeenCalledWith("/home");
  });
});

describe("home", () => {
  it("asks for a language first if none is chosen", () => {
    render(<Home />);
    expect(screen.getByText("redirect:/languages")).toBeOnTheScreen();
  });

  it("greets in the chosen language and shows the daily goal", () => {
    useProgress.getState().selectLanguage("fr");
    render(<Home />);
    expect(screen.getByText("Bonjour!")).toBeOnTheScreen();
    expect(screen.getByText("0 / 20 XP today")).toBeOnTheScreen();
    expect(screen.getByLabelText("0 day streak")).toBeOnTheScreen();
  });

  it("opens the first lesson and keeps the next one locked", () => {
    useProgress.getState().selectLanguage("fr");
    render(<Home />);
    expect(screen.getByRole("button", { name: /Getting around/ })).toBeDisabled();
    fireEvent.press(screen.getByRole("button", { name: /First words/ }));
    expect(router.push).toHaveBeenCalledWith("/lesson/fr-1");
  });

  it("unlocks the next lesson and counts today's XP after a lesson", () => {
    const today = dateKey(new Date());
    useProgress.getState().selectLanguage("fr");
    useProgress.getState().completeLesson("fr-1", 15, today);
    render(<Home />);
    expect(screen.getByRole("button", { name: /At the café/ })).toBeEnabled();
    expect(screen.getByText("15 / 20 XP today")).toBeOnTheScreen();
    expect(screen.getByLabelText("1 day streak")).toBeOnTheScreen();
  });

  it("lets the learner switch language", () => {
    useProgress.getState().selectLanguage("de");
    render(<Home />);
    fireEvent.press(screen.getByRole("button", { name: "Change language" }));
    expect(router.push).toHaveBeenCalledWith("/languages");
  });
});

describe("lesson", () => {
  const check = () => fireEvent.press(screen.getByRole("button", { name: "Check" }));
  const proceed = () => fireEvent.press(screen.getByRole("button", { name: "Continue" }));
  const tap = (name: string) => fireEvent.press(screen.getByRole("button", { name }));

  beforeEach(() => {
    useProgress.getState().selectLanguage("es");
    setParams({ id: "es-1" });
  });

  it("says so when the lesson does not exist", () => {
    setParams({ id: "nope" });
    render(<LessonScreen />);
    expect(screen.getByText("Lesson not found")).toBeOnTheScreen();
  });

  it("disables Check until there is an answer", () => {
    render(<LessonScreen />);
    expect(screen.getByRole("button", { name: "Check" })).toBeDisabled();
    tap("Hola");
    expect(screen.getByRole("button", { name: "Check" })).toBeEnabled();
  });

  it("runs a perfect lesson end to end and saves the result", () => {
    render(<LessonScreen />);

    tap("Hola");
    check();
    expect(screen.getByText("Nice work!")).toBeOnTheScreen();
    proceed();

    tap("Thank you");
    check();
    proceed();

    fireEvent.changeText(screen.getByPlaceholderText("Type in Spanish"), "buenos dias");
    check();
    expect(screen.getByText("Almost: watch the accents")).toBeOnTheScreen();
    proceed();

    tap("Me");
    tap("llamo");
    tap("Ana");
    check();
    proceed();

    fireEvent.changeText(screen.getByPlaceholderText("Type in Spanish"), "Hasta mañana");
    check();
    proceed();

    expect(router.replace).toHaveBeenCalledWith({
      pathname: "/results",
      params: { xp: "15", accuracy: "100" },
    });
    const s = useProgress.getState();
    expect(s.completed).toEqual(["es-1"]);
    expect(s.totalXp).toBe(15);
    expect(s.xpByDay[dateKey(new Date())]).toBe(15);
  });

  it("brings a missed question back at the end and drops the perfect bonus", () => {
    render(<LessonScreen />);

    tap("Adiós");
    check();
    expect(screen.getByText("Correct answer:")).toBeOnTheScreen();
    proceed();

    tap("Thank you"); check(); proceed();
    fireEvent.changeText(screen.getByPlaceholderText("Type in Spanish"), "Buenos días"); check(); proceed();
    tap("Me"); tap("llamo"); tap("Ana"); check(); proceed();
    fireEvent.changeText(screen.getByPlaceholderText("Type in Spanish"), "Hasta mañana"); check(); proceed();

    expect(router.replace).not.toHaveBeenCalled();
    expect(screen.getByText("How do you say “hello”?")).toBeOnTheScreen();
    tap("Hola"); check(); proceed();

    expect(router.replace).toHaveBeenCalledWith({
      pathname: "/results",
      params: { xp: "10", accuracy: "80" },
    });
  });

  it("can be closed", () => {
    render(<LessonScreen />);
    fireEvent.press(screen.getByRole("button", { name: "Close lesson" }));
    expect(router.back).toHaveBeenCalled();
  });
});

describe("results", () => {
  it("shows the XP, accuracy and streak, then goes home", () => {
    useProgress.getState().selectLanguage("es");
    useProgress.getState().completeLesson("es-1", 15, dateKey(new Date()));
    setParams({ xp: "15", accuracy: "100" });
    render(<Results />);
    expect(screen.getByText("+15")).toBeOnTheScreen();
    expect(screen.getByText("XP earned")).toBeOnTheScreen();
    expect(screen.getByText("100%")).toBeOnTheScreen();
    expect(screen.getByText("1 day")).toBeOnTheScreen();
    fireEvent.press(screen.getByRole("button", { name: "Continue" }));
    expect(router.replace).toHaveBeenCalledWith("/home");
  });
});
