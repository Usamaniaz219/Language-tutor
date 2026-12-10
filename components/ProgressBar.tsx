import { View } from "react-native";

type Props = { value: number; color?: string; label?: string };

export function ProgressBar({ value, color = "#6c4ef5", label }: Props) {
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: percent }}
      className="h-3 w-full overflow-hidden rounded-full bg-border"
    >
      <View style={{ width: `${percent}%`, backgroundColor: color }} className="h-full rounded-full" />
    </View>
  );
}
