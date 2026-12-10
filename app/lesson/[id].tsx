import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { FeedbackBanner } from "@/components/FeedbackBanner";
import { ProgressBar } from "@/components/ProgressBar";
import { ArrangeInput } from "@/components/exercises/ArrangeInput";
import { ChoiceInput } from "@/components/exercises/ChoiceInput";
import { TranslateInput } from "@/components/exercises/TranslateInput";
import { getLanguage, getLesson } from "@/data/content";
import { dateKey, lessonXp } from "@/lib/progress";
import { createSession, currentExercise, next, submit } from "@/lib/session";
import { useProgress } from "@/store/progress";

const instruction = { choice: "Choose the right answer", translate: "Write this in", arrange: "Build the sentence" };

export default function LessonScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLesson(String(id));
  const completeLesson = useProgress((s) => s.completeLesson);

  const [session, setSession] = useState(() => createSession(lesson?.exercises ?? []));
  const [response, setResponse] = useState<string | string[]>("");
  const [turn, setTurn] = useState(0);

  if (!lesson) {
    return (
      <SafeAreaView className="ds-screen items-center justify-center gap-4 px-6">
        <Text className="ds-text--h2">Lesson not found</Text>
        <Button label="Back" variant="secondary" onPress={() => router.back()} />
      </SafeAreaView>
    );
  }

  const exercise = currentExercise(session);
  const language = getLanguage(lesson.language)?.name ?? "";
  const answering = session.status === "answering";
  const hasResponse = Array.isArray(response) ? response.length > 0 : response.trim().length > 0;

  const onContinue = () => {
    const after = next(session);
    if (after.status === "finished") {
      const xp = lessonXp(lesson.xp, after.mistakes);
      completeLesson(lesson.id, xp, dateKey(new Date()));
      router.replace({
        pathname: "/results",
        params: { xp: String(xp), accuracy: String(Math.round(after.accuracy * 100)) },
      });
      return;
    }
    setSession(after);
    setResponse("");
    setTurn((t) => t + 1);
  };

  return (
    <SafeAreaView className="ds-screen">
      <View className="flex-1 px-6 py-4">
        <View className="flex-row items-center gap-4">
          <Pressable accessibilityRole="button" accessibilityLabel="Close lesson" onPress={() => router.back()} hitSlop={12}>
            <Text className="text-[24px] text-text-secondary">✕</Text>
          </Pressable>
          <View className="flex-1">
            <ProgressBar value={session.progress} color="#22c55e" label="Lesson progress" />
          </View>
        </View>

        {exercise && (
          <View className="mt-8 flex-1 gap-6">
            <Text className="ds-text--body-medium uppercase">
              {exercise.type === "translate" ? `${instruction.translate} ${language}` : instruction[exercise.type]}
            </Text>
            <Text className="ds-text--h2">{exercise.prompt}</Text>

            <View key={turn}>
              {exercise.type === "choice" && (
                <ChoiceInput
                  options={exercise.options}
                  value={typeof response === "string" ? response : ""}
                  onChange={setResponse}
                  disabled={!answering}
                />
              )}
              {exercise.type === "translate" && (
                <TranslateInput
                  language={language}
                  value={typeof response === "string" ? response : ""}
                  onChange={setResponse}
                  disabled={!answering}
                />
              )}
              {exercise.type === "arrange" && (
                <ArrangeInput tokens={exercise.tokens} onChange={setResponse} disabled={!answering} />
              )}
            </View>
          </View>
        )}

        <View className="gap-3">
          {session.lastCheck && <FeedbackBanner check={session.lastCheck} />}
          {answering ? (
            <Button label="Check" disabled={!hasResponse} onPress={() => setSession(submit(session, response))} />
          ) : (
            <Button
              label="Continue"
              variant={session.lastCheck?.result === "incorrect" ? "danger" : "success"}
              onPress={onContinue}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
