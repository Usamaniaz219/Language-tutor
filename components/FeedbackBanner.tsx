import { clsx } from "clsx";
import { Text, View } from "react-native";

import type { Check } from "@/types/learning";

export function FeedbackBanner({ check }: { check: Check }) {
  const passed = check.result !== "incorrect";
  return (
    <View
      accessibilityLiveRegion="polite"
      className={clsx("w-full rounded-[20px] p-4", passed ? "bg-[#dcfce7]" : "bg-[#fee2e2]")}
    >
      {check.result === "correct" && <Text className="font-poppins-semibold text-[18px] text-[#15803d]">Nice work!</Text>}
      {check.result === "almost" && (
        <>
          <Text className="font-poppins-semibold text-[18px] text-[#15803d]">Almost: watch the accents</Text>
          <Text className="mt-1 font-poppins text-[16px] text-[#15803d]">{check.expected}</Text>
        </>
      )}
      {check.result === "incorrect" && (
        <>
          <Text className="font-poppins-semibold text-[18px] text-[#b91c1c]">Correct answer:</Text>
          <Text className="mt-1 font-poppins text-[16px] text-[#b91c1c]">{check.expected}</Text>
        </>
      )}
    </View>
  );
}
