import { clsx } from "clsx";
import { Pressable, Text, View } from "react-native";

type Props = { options: string[]; value: string; onChange: (value: string) => void; disabled?: boolean };

export function ChoiceInput({ options, value, onChange, disabled = false }: Props) {
  return (
    <View className="w-full gap-3">
      {options.map((option) => {
        const selected = option === value;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected, disabled }}
            disabled={disabled}
            onPress={() => onChange(option)}
            className={clsx(
              "w-full rounded-[16px] border-2 px-4 py-4",
              selected ? "border-lingua-purple bg-[#f3f0ff]" : "border-border bg-background",
            )}
          >
            <Text className="font-poppins-medium text-[16px] text-text-primary">{option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
