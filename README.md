# Parlo

[![CI](https://github.com/Usamaniaz219/Language-tutor/actions/workflows/ci.yml/badge.svg)](https://github.com/Usamaniaz219/Language-tutor/actions/workflows/ci.yml)
[![Expo SDK 54](https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo&logoColor=white)](https://docs.expo.dev/versions/v54.0.0/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tests: Jest](https://img.shields.io/badge/tests-Jest%20%2B%20Testing%20Library-C21325?logo=jest&logoColor=white)](https://jestjs.io/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

A small language-learning app for Spanish, French and German, built with React Native and Expo, **test-first**. Short lessons mix three kinds of exercise. The app checks each answer, brings back the questions you missed, and tracks XP, a daily goal and a streak. It works offline, with no account.

<p align="center">
  <img src="docs/screenshots/onboarding.jpg" width="200" alt="Onboarding screen with the Parlo mascot" />
  <img src="docs/screenshots/home.jpg" width="200" alt="Home screen with streak, daily goal and lessons" />
  <img src="docs/screenshots/lesson.jpg" width="200" alt="Lesson screen: building a French sentence from word tiles" />
  <img src="docs/screenshots/results.jpg" width="200" alt="Results screen with XP, accuracy and streak" />
</p>

## Features

- **Three languages, nine lessons.** Each lesson mixes three exercise types:
  - multiple choice;
  - typed translation;
  - building a sentence from word tiles, with distractor words.
- **Forgiving answer checking.** Case, punctuation and curly apostrophes are ignored, and several correct translations can be accepted. A missing accent ("buenos dias") counts as *almost*: it passes, and the correct spelling is shown.
- **Learning from mistakes.** A missed question goes to the end of the lesson and comes back until you get it right. Accuracy counts first attempts only.
- **Progress:**
  - XP per lesson, with a bonus for a perfect run;
  - a 20 XP daily goal;
  - a streak that grows on consecutive days and resets after a missed day;
  - lessons that unlock in order.
- **Saved on the device.** Progress persists with AsyncStorage, and the app waits for it to load before showing anything.
- **Accessible.** Buttons, selections, disabled states and progress bars carry roles and labels, and the tests find elements the way a screen reader would.

## How it was built: test-driven

Each piece started as a failing test, and the code was written to make it pass:

| Layer | What the tests pin down |
| --- | --- |
| `lib/answers.ts` | Normalising text, accent-tolerant matching, all three exercise types |
| `lib/progress.ts` | XP and the perfect bonus, streaks across days and month ends, the daily log, unlocking order |
| `lib/session.ts` | The lesson as a pure state machine: answering → feedback → next, re-queuing misses, progress and accuracy |
| `data/content.ts` | Every exercise is answerable with its own answer key, choice answers appear once, and sentence tiles can build the answer with a distractor left over |
| `store/progress.ts` | Recording lessons, replays, streaks, saving to and reloading from storage |
| `components/` | Exercise inputs (choice, translate, word tiles with repeated words) and the feedback banner |
| Screens | The whole flow through a stand-in router: onboarding → language → home → a perfect lesson, a lesson with a mistake → results |

117 tests in total. Coverage is about 94% of lines; the business logic in `lib/` and `data/` is covered fully.

The learning rules live in plain TypeScript functions with no React, so they're quick to test. The screens are thin layers over them.

## Tech stack

| Area | Choice |
| --- | --- |
| App | [Expo](https://expo.dev) SDK 54, React Native 0.81, React 19, React Compiler |
| Navigation | [Expo Router](https://docs.expo.dev/router/introduction/) (file-based, typed routes) |
| Styling | [NativeWind](https://www.nativewind.dev/) 5 with Tailwind CSS 4 design tokens |
| State | [Zustand](https://zustand.docs.pmnd.rs/) with the persist middleware and AsyncStorage |
| Tests | Jest (`jest-expo`) and React Native Testing Library |
| Checks | TypeScript strict, ESLint (`eslint-config-expo`), GitHub Actions |

## Project structure

```
app/                  Screens (Expo Router)
├── _layout.tsx       Loads fonts and saved progress before rendering
├── index.tsx         Sends new learners to onboarding, returning ones home
├── onboarding.tsx
├── languages.tsx
├── home.tsx          Streak, daily goal and the lesson path
├── lesson/[id].tsx   Runs a lesson session
└── results.tsx
components/           Button, ProgressBar, FeedbackBanner, Mascot, exercise inputs
lib/                  Pure learning logic: answers, progress, session
data/content.ts       Languages and lessons
store/progress.ts     Persisted progress store
types/learning.ts     Shared types
__tests__/            Screen-flow tests (unit tests sit next to their code)
```

## Run it

Requires Node.js 20.19.4 or newer.

```bash
npm install
npx expo start         # then press a (Android), i (iOS) or w (web)
```

## Checks

```bash
npm test               # Jest
npm run typecheck      # TypeScript
npm run lint           # ESLint
```

CI runs all three on every push and pull request, and builds the web bundle.

## Ideas for next steps

- More lessons, and listening exercises with recorded audio
- Spaced repetition across lessons for words you keep missing
- An optional AI conversation partner behind a provider interface

## License

[MIT](LICENSE). The lessons, mascot and icons are original to this project.
