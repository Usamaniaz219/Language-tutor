import { useState } from "react";
import { Pressable, Text, View } from "react-native";

type Props = { tokens: string[]; onChange: (words: string[]) => void; disabled?: boolean };

function Word({ word, onPress, disabled }: { word: string; onPress: () => void; disabled: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className="rounded-[12px] border-2 border-border bg-background px-4 py-2"
    >
      <Text className="font-poppins-medium text-[16px] text-text-primary">{word}</Text>
    </Pressable>
  );
}

/** Tap words to build the sentence; tap a placed word to put it back. Tracks token positions, so repeated words work. */
export function ArrangeInput({ tokens, onChange, disabled = false }: Props) {
  const [picked, setPicked] = useState<number[]>([]);

  const update = (next: number[]) => {
    setPicked(next);
    onChange(next.map((i) => tokens[i]));
  };

  return (
    <View className="w-full gap-6">
      <View className="min-h-[64px] flex-row flex-wrap gap-2 border-b-2 border-border pb-3">
        {picked.map((i) => (
          <Word key={i} word={tokens[i]} disabled={disabled} onPress={() => update(picked.filter((p) => p !== i))} />
        ))}
      </View>
      <View className="flex-row flex-wrap justify-center gap-2">
        {tokens.map((word, i) =>
          picked.includes(i) ? null : (
            <Word key={i} word={word} disabled={disabled} onPress={() => update([...picked, i])} />
          ),
        )}
      </View>
    </View>
  );
}
