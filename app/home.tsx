import { clsx } from "clsx";
import { Redirect, useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ProgressBar } from "@/components/ProgressBar";
import { getLanguage, lessonsFor } from "@/data/content";
import { dateKey, isLessonUnlocked, visibleStreak, xpForDay } from "@/lib/progress";
import { DAILY_GOAL, useProgress } from "@/store/progress";

export default function Home() {
  const router = useRouter();
  const { language: code, completed, xpByDay, streak, lastActiveDay, totalXp } = useProgress();

  const language = code ? getLanguage(code) : undefined;
  if (!language) return <Redirect href="/languages" />;

  const today = dateKey(new Date());
  const todayXp = xpForDay(xpByDay, today);
  const days = visibleStreak({ streak, lastActiveDay }, today);
  const lessons = lessonsFor(language.code);
  const order = lessons.map((l) => l.id);

  return (
    <SafeAreaView className="ds-screen">
      <ScrollView contentContainerClassName="px-6 py-6 gap-6">
        <View className="flex-row items-center justify-between">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Change language"
            onPress={() => router.push("/languages")}
            className="flex-row items-center gap-2 rounded-full bg-surface px-3 py-2"
          >
            <Text className="text-[22px]">{language.flag}</Text>
            <Text className="font-poppins-medium text-[14px] text-text-primary">{language.name}</Text>
          </Pressable>
          <View accessible accessibilityLabel={`${days} day streak`} className="flex-row items-center gap-1">
            <Text className="text-[22px]">🔥</Text>
            <Text className="font-poppins-bold text-[18px] text-streak">{days}</Text>
          </View>
        </View>

        <View>
          <Text className="ds-text--h1">{language.greeting}!</Text>
          <Text className="ds-text--body-large text-text-secondary">{totalXp} XP earned so far</Text>
        </View>

        <View className="ds-card ds-card--surface gap-3">
          <View className="flex-row items-center justify-between">
            <Text className="ds-text--h4">Daily goal</Text>
            <Text className="ds-text--body-medium">{`${todayXp} / ${DAILY_GOAL} XP today`}</Text>
          </View>
          <ProgressBar value={todayXp / DAILY_GOAL} color="#fbbe24" label="Daily goal progress" />
        </View>

        <Text className="ds-text--h3">Lessons</Text>
        <View className="gap-4">
          {lessons.map((lesson, i) => {
            const done = completed.includes(lesson.id);
            const unlocked = isLessonUnlocked(order, completed, lesson.id);
            const status = done ? "Completed" : unlocked ? "Start" : "Locked";
            return (
              <Pressable
                key={lesson.id}
                accessibilityRole="button"
                accessibilityLabel={`Lesson ${i + 1}: ${lesson.title}. ${status}`}
                accessibilityState={{ disabled: !unlocked }}
                disabled={!unlocked}
                onPress={() => router.push(`/lesson/${lesson.id}`)}
                className={clsx("ds-card flex-row items-center gap-4", !unlocked && "opacity-50")}
              >
                <View className={clsx("ds-icon-tile", done && "bg-[#dcfce7]")}>
                  <Text className="text-[28px]">{unlocked ? lesson.icon : "🔒"}</Text>
                </View>
                <View className="flex-1">
                  <Text className="ds-text--h4">{lesson.title}</Text>
                  <Text className="ds-text--body-small">{lesson.description}</Text>
                </View>
                <Text
                  className={clsx(
                    "font-poppins-semibold text-[13px]",
                    done ? "text-success" : unlocked ? "text-lingua-purple" : "text-text-secondary",
                  )}
                >
                  {done ? "✓ Done" : unlocked ? `${lesson.xp} XP` : "Locked"}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
