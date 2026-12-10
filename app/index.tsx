import { Redirect } from "expo-router";

import { useProgress } from "@/store/progress";

export default function Index() {
  const language = useProgress((s) => s.language);
  return <Redirect href={language ? "/home" : "/onboarding"} />;
}
