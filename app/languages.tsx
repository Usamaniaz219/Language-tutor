import { clsx } from "clsx";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { languages } from "@/data/content";
import { useProgress } from "@/store/progress";

export default function Languages() {
  const router = useRouter();
  const current = useProgress((s) => s.language);
  const selectLanguage = useProgress((s) => s.selectLanguage);

  return (
    <SafeAreaView className="ds-screen">
      <View className="flex-1 px-6 py-8">
        <Text className="ds-text--h1">What do you want to learn?</Text>
        <Text className="ds-text--body-large mt-2 text-text-secondary">You can switch at any time.</Text>

        <View className="mt-8 gap-4">
          {languages.map((language) => (
            <Pressable
              key={language.code}
              accessibilityRole="button"
              accessibilityLabel={`${language.name}, ${language.nativeName}`}
              accessibilityState={{ selected: current === language.code }}
              onPress={() => {
                selectLanguage(language.code);
                router.replace("/home");
              }}
              className={clsx(
                "ds-card flex-row items-center gap-4 border-2",
                current === language.code ? "border-lingua-purple bg-[#f3f0ff]" : "border-border",
              )}
            >
              <Text className="text-[40px]">{language.flag}</Text>
              <View>
                <Text className="ds-text--h3">{language.name}</Text>
                <Text className="ds-text--body-medium">{language.nativeName}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}
