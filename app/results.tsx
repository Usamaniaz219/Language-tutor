import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { Mascot } from "@/components/Mascot";
import { dateKey, visibleStreak } from "@/lib/progress";
import { useProgress } from "@/store/progress";

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View className="ds-card flex-1 items-center gap-1">
      <Text className="ds-text--caption">{label}</Text>
      <Text className="font-poppins-bold text-[22px]" style={{ color }}>
        {value}
      </Text>
    </View>
  );
}

export default function Results() {
  const router = useRouter();
  const { xp = "0", accuracy = "0" } = useLocalSearchParams<{ xp: string; accuracy: string }>();
  const streak = useProgress((s) => visibleStreak({ streak: s.streak, lastActiveDay: s.lastActiveDay }, dateKey(new Date())));

  return (
    <SafeAreaView className="ds-screen">
      <View className="flex-1 items-center justify-between px-6 py-8">
        <View className="w-full items-center gap-4 pt-8">
          <Mascot size={130} />
          <Text className="ds-text--h1 text-center">Lesson complete!</Text>
          {accuracy === "100" && <Text className="ds-text--body-large text-success">Perfect run: bonus XP earned</Text>}
        </View>

        <View className="w-full flex-row gap-3">
          <Stat label="XP earned" value={`+${xp}`} color="#6c4ef5" />
          <Stat label="Accuracy" value={`${accuracy}%`} color="#22c55e" />
          <Stat label="Streak" value={`${streak} day${streak === 1 ? "" : "s"}`} color="#ff8a00" />
        </View>

        <Button label="Continue" onPress={() => router.replace("/home")} />
      </View>
    </SafeAreaView>
  );
}
