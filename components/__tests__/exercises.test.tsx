import { fireEvent, render, screen } from "@testing-library/react-native";

import { FeedbackBanner } from "@/components/FeedbackBanner";
import { ArrangeInput } from "@/components/exercises/ArrangeInput";
import { ChoiceInput } from "@/components/exercises/ChoiceInput";
import { TranslateInput } from "@/components/exercises/TranslateInput";

describe("ChoiceInput", () => {
  it("reports the option that was tapped and marks it selected", () => {
    const onChange = jest.fn();
    const { rerender } = render(<ChoiceInput options={["Adiós", "Hola"]} value="" onChange={onChange} />);
    fireEvent.press(screen.getByRole("button", { name: "Hola" }));
    expect(onChange).toHaveBeenCalledWith("Hola");

    rerender(<ChoiceInput options={["Adiós", "Hola"]} value="Hola" onChange={onChange} />);
    expect(screen.getByRole("button", { name: "Hola" })).toBeSelected();
    expect(screen.getByRole("button", { name: "Adiós" })).not.toBeSelected();
  });

  it("ignores taps while disabled", () => {
    const onChange = jest.fn();
    render(<ChoiceInput options={["Hola"]} value="" onChange={onChange} disabled />);
    fireEvent.press(screen.getByRole("button", { name: "Hola" }));
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("TranslateInput", () => {
  it("asks for the target language and reports what was typed", () => {
    const onChange = jest.fn();
    render(<TranslateInput language="Spanish" value="" onChange={onChange} />);
    fireEvent.changeText(screen.getByPlaceholderText("Type in Spanish"), "Hola");
    expect(onChange).toHaveBeenCalledWith("Hola");
  });
});

describe("ArrangeInput", () => {
  it("builds the sentence from tapped words and puts a word back when tapped again", () => {
    const onChange = jest.fn();
    render(<ArrangeInput tokens={["llamo", "Ana", "Me"]} onChange={onChange} />);

    fireEvent.press(screen.getByRole("button", { name: "Me" }));
    fireEvent.press(screen.getByRole("button", { name: "llamo" }));
    expect(onChange).toHaveBeenLastCalledWith(["Me", "llamo"]);

    fireEvent.press(screen.getByRole("button", { name: "Me" }));
    expect(onChange).toHaveBeenLastCalledWith(["llamo"]);
  });

  it("handles a word that appears twice", () => {
    const onChange = jest.fn();
    render(<ArrangeInput tokens={["la", "la", "casa"]} onChange={onChange} />);
    fireEvent.press(screen.getAllByRole("button", { name: "la" })[0]);
    fireEvent.press(screen.getAllByRole("button", { name: "la" })[1]);
    expect(onChange).toHaveBeenLastCalledWith(["la", "la"]);
  });
});

describe("FeedbackBanner", () => {
  it("praises a correct answer", () => {
    render(<FeedbackBanner check={{ result: "correct", expected: "Hola" }} />);
    expect(screen.getByText("Nice work!")).toBeOnTheScreen();
  });

  it("accepts a missing accent but shows the spelling", () => {
    render(<FeedbackBanner check={{ result: "almost", expected: "Buenos días" }} />);
    expect(screen.getByText("Almost: watch the accents")).toBeOnTheScreen();
    expect(screen.getByText("Buenos días")).toBeOnTheScreen();
  });

  it("shows the right answer after a mistake", () => {
    render(<FeedbackBanner check={{ result: "incorrect", expected: "Hola" }} />);
    expect(screen.getByText("Correct answer:")).toBeOnTheScreen();
    expect(screen.getByText("Hola")).toBeOnTheScreen();
  });
});
