import { clsx } from "clsx";
import { Pressable, Text } from "react-native";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "success" | "danger";
  disabled?: boolean;
};

const background = {
  primary: "bg-lingua-purple",
  secondary: "bg-surface border border-border",
  success: "bg-success",
  danger: "bg-error",
};

export function Button({ label, onPress, variant = "primary", disabled = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={clsx("ds-button w-full", background[variant], disabled && "opacity-40")}
    >
      <Text
        className={clsx(
          "font-poppins-semibold text-[16px]",
          variant === "secondary" ? "text-text-primary" : "text-white",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
