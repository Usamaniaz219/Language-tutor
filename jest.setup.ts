import mockAsyncStorage from "@react-native-async-storage/async-storage/jest/async-storage-mock";

jest.mock("@react-native-async-storage/async-storage", () => mockAsyncStorage);

// A stand-in for expo-router: navigation calls are recorded, <Redirect> renders its target.
jest.mock("expo-router", () => {
  const React = require("react");
  const { Text } = require("react-native");
  const router = { push: jest.fn(), replace: jest.fn(), back: jest.fn() };
  const state = { params: {} as Record<string, string> };
  const hrefText = (href: unknown) =>
    typeof href === "string" ? href : (href as { pathname: string }).pathname;
  return {
    router,
    useRouter: () => router,
    useLocalSearchParams: () => state.params,
    Redirect: ({ href }: { href: unknown }) => React.createElement(Text, null, `redirect:${hrefText(href)}`),
    __state: state,
  };
});
