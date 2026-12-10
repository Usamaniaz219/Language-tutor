import { TextInput } from "react-native";

type Props = { language: string; value: string; onChange: (value: string) => void; disabled?: boolean };

export function TranslateInput({ language, value, onChange, disabled = false }: Props) {
  return (
    <TextInput
      value={value}
      onChangeText={onChange}
      editable={!disabled}
      placeholder={`Type in ${language}`}
      autoCapitalize="none"
      autoCorrect={false}
      multiline
      className="min-h-[120px] w-full rounded-[16px] border-2 border-border bg-surface p-4 font-poppins text-[18px] text-text-primary"
      textAlignVertical="top"
    />
  );
}
