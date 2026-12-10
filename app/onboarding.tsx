import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { Mascot } from "@/components/Mascot";

export default function Onboarding() {
  const router = useRouter();
  return (
    <SafeAreaView className="ds-screen">
      <View className="flex-1 items-center justify-between px-6 py-8">
        <Text className="ds-text--h2 text-lingua-purple">Parlo</Text>

        <View className="w-full items-center">
          <View className="mb-10 w-full items-center rounded-[32px] bg-[#f3f0ff] py-10">
            <Mascot size={170} />
          </View>
          <Text className="ds-text--h1 text-center">Learn a language, five minutes a day</Text>
          <Text className="ds-text--body-large mt-3 text-center text-text-secondary">
            Short lessons in Spanish, French and German. Pick words, build sentences and type translations, then
            keep your streak going.
          </Text>
        </View>

        <Button label="Get started" onPress={() => router.push("/languages")} />
      </View>
    </SafeAreaView>
  );
}
