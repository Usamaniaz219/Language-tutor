import type { Language, LanguageCode, Lesson } from "@/types/learning";

export const languages: Language[] = [
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸", greeting: "¡Hola" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷", greeting: "Bonjour" },
  { code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪", greeting: "Hallo" },
];

const lessons: Lesson[] = [
  // Spanish
  {
    id: "es-1", language: "es", title: "First words", description: "Say hello, thanks and goodbye", icon: "👋", xp: 10,
    exercises: [
      { id: "es-1-1", type: "choice", prompt: "How do you say “hello”?", options: ["Adiós", "Hola", "Gracias"], answer: "Hola" },
      { id: "es-1-2", type: "choice", prompt: "What does “gracias” mean?", options: ["Please", "Sorry", "Thank you"], answer: "Thank you" },
      { id: "es-1-3", type: "translate", prompt: "Good morning", answers: ["Buenos días"] },
      { id: "es-1-4", type: "arrange", prompt: "My name is Ana", tokens: ["llamo", "Ana", "Me", "eres", "tú"], answer: ["Me", "llamo", "Ana"] },
      { id: "es-1-5", type: "translate", prompt: "See you tomorrow", answers: ["Hasta mañana"] },
    ],
  },
  {
    id: "es-2", language: "es", title: "At the café", description: "Order a drink and a snack", icon: "☕", xp: 10,
    exercises: [
      { id: "es-2-1", type: "choice", prompt: "Which one is “water”?", options: ["Leche", "Agua", "Pan"], answer: "Agua" },
      { id: "es-2-2", type: "translate", prompt: "A coffee, please", answers: ["Un café, por favor"] },
      { id: "es-2-3", type: "arrange", prompt: "I want a tea", tokens: ["un", "Quiero", "té", "la", "agua"], answer: ["Quiero", "un", "té"] },
      { id: "es-2-4", type: "choice", prompt: "How do you ask for the bill?", options: ["La cuenta, por favor", "La carta, por favor", "La casa, por favor"], answer: "La cuenta, por favor" },
      { id: "es-2-5", type: "translate", prompt: "How much is it?", answers: ["¿Cuánto cuesta?", "¿Cuánto es?"] },
    ],
  },
  {
    id: "es-3", language: "es", title: "Getting around", description: "Ask the way and find the station", icon: "🧭", xp: 15,
    exercises: [
      { id: "es-3-1", type: "choice", prompt: "What does “izquierda” mean?", options: ["Right", "Left", "Straight on"], answer: "Left" },
      { id: "es-3-2", type: "arrange", prompt: "Where is the station?", tokens: ["la", "¿Dónde", "estación?", "está", "el"], answer: ["¿Dónde", "está", "la", "estación?"] },
      { id: "es-3-3", type: "translate", prompt: "It is near", answers: ["Está cerca"] },
      { id: "es-3-4", type: "choice", prompt: "Which word means “ticket”?", options: ["Billete", "Calle", "Tren"], answer: "Billete" },
      { id: "es-3-5", type: "translate", prompt: "Turn right", answers: ["Gira a la derecha", "Gire a la derecha"] },
    ],
  },
  // French
  {
    id: "fr-1", language: "fr", title: "First words", description: "Say hello, thanks and goodbye", icon: "👋", xp: 10,
    exercises: [
      { id: "fr-1-1", type: "choice", prompt: "How do you say “thank you”?", options: ["Merci", "Pardon", "Salut"], answer: "Merci" },
      { id: "fr-1-2", type: "choice", prompt: "What does “au revoir” mean?", options: ["Hello", "Goodbye", "Please"], answer: "Goodbye" },
      { id: "fr-1-3", type: "translate", prompt: "Good evening", answers: ["Bonsoir"] },
      { id: "fr-1-4", type: "arrange", prompt: "My name is Léo", tokens: ["m'appelle", "Léo", "Je", "es", "tu"], answer: ["Je", "m'appelle", "Léo"] },
      { id: "fr-1-5", type: "translate", prompt: "See you soon", answers: ["À bientôt"] },
    ],
  },
  {
    id: "fr-2", language: "fr", title: "At the café", description: "Order a drink and a snack", icon: "☕", xp: 10,
    exercises: [
      { id: "fr-2-1", type: "choice", prompt: "Which one is “bread”?", options: ["Pain", "Lait", "Eau"], answer: "Pain" },
      { id: "fr-2-2", type: "translate", prompt: "A coffee, please", answers: ["Un café, s'il vous plaît", "Un café, s'il te plaît"] },
      { id: "fr-2-3", type: "arrange", prompt: "I would like a croissant", tokens: ["un", "Je", "voudrais", "croissant", "une"], answer: ["Je", "voudrais", "un", "croissant"] },
      { id: "fr-2-4", type: "choice", prompt: "How do you ask for the bill?", options: ["L'addition, s'il vous plaît", "La carte, s'il vous plaît", "La table, s'il vous plaît"], answer: "L'addition, s'il vous plaît" },
      { id: "fr-2-5", type: "translate", prompt: "How much is it?", answers: ["C'est combien ?", "Combien ça coûte ?"] },
    ],
  },
  {
    id: "fr-3", language: "fr", title: "Getting around", description: "Ask the way and find the station", icon: "🧭", xp: 15,
    exercises: [
      { id: "fr-3-1", type: "choice", prompt: "What does “à droite” mean?", options: ["To the left", "To the right", "Straight on"], answer: "To the right" },
      { id: "fr-3-2", type: "arrange", prompt: "Where is the station?", tokens: ["est", "Où", "la", "gare ?", "le"], answer: ["Où", "est", "la", "gare ?"] },
      { id: "fr-3-3", type: "translate", prompt: "It is far", answers: ["C'est loin"] },
      { id: "fr-3-4", type: "choice", prompt: "Which word means “street”?", options: ["Rue", "Gare", "Billet"], answer: "Rue" },
      { id: "fr-3-5", type: "translate", prompt: "Go straight on", answers: ["Allez tout droit", "Va tout droit"] },
    ],
  },
  // German
  {
    id: "de-1", language: "de", title: "First words", description: "Say hello, thanks and goodbye", icon: "👋", xp: 10,
    exercises: [
      { id: "de-1-1", type: "choice", prompt: "How do you say “please”?", options: ["Danke", "Bitte", "Tschüss"], answer: "Bitte" },
      { id: "de-1-2", type: "choice", prompt: "What does “Tschüss” mean?", options: ["Bye", "Hi", "Thanks"], answer: "Bye" },
      { id: "de-1-3", type: "translate", prompt: "Good morning", answers: ["Guten Morgen"] },
      { id: "de-1-4", type: "arrange", prompt: "My name is Mia", tokens: ["heiße", "Mia", "Ich", "bist", "du"], answer: ["Ich", "heiße", "Mia"] },
      { id: "de-1-5", type: "translate", prompt: "Thank you very much", answers: ["Danke schön", "Vielen Dank", "Danke sehr"] },
    ],
  },
  {
    id: "de-2", language: "de", title: "At the café", description: "Order a drink and a snack", icon: "☕", xp: 10,
    exercises: [
      { id: "de-2-1", type: "choice", prompt: "Which one is “milk”?", options: ["Wasser", "Milch", "Brot"], answer: "Milch" },
      { id: "de-2-2", type: "translate", prompt: "A coffee, please", answers: ["Einen Kaffee, bitte", "Ein Kaffee, bitte"] },
      { id: "de-2-3", type: "arrange", prompt: "I would like a tea", tokens: ["hätte", "Ich", "gern", "einen", "Tee", "eine"], answer: ["Ich", "hätte", "gern", "einen", "Tee"] },
      { id: "de-2-4", type: "choice", prompt: "How do you ask for the bill?", options: ["Die Rechnung, bitte", "Die Karte, bitte", "Der Tisch, bitte"], answer: "Die Rechnung, bitte" },
      { id: "de-2-5", type: "translate", prompt: "How much is it?", answers: ["Wie viel kostet das?", "Was kostet das?"] },
    ],
  },
  {
    id: "de-3", language: "de", title: "Getting around", description: "Ask the way and find the station", icon: "🧭", xp: 15,
    exercises: [
      { id: "de-3-1", type: "choice", prompt: "What does “links” mean?", options: ["Left", "Right", "Back"], answer: "Left" },
      { id: "de-3-2", type: "arrange", prompt: "Where is the station?", tokens: ["ist", "Wo", "der", "Bahnhof?", "die"], answer: ["Wo", "ist", "der", "Bahnhof?"] },
      { id: "de-3-3", type: "translate", prompt: "It is near", answers: ["Es ist nah", "Es ist in der Nähe"] },
      { id: "de-3-4", type: "choice", prompt: "Which word means “train”?", options: ["Zug", "Straße", "Karte"], answer: "Zug" },
      { id: "de-3-5", type: "translate", prompt: "Turn left", answers: ["Biegen Sie links ab", "Bieg links ab"] },
    ],
  },
];

export function lessonsFor(code: LanguageCode): Lesson[] {
  return lessons.filter((lesson) => lesson.language === code);
}

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id);
}

export function getLanguage(code: string): Language | undefined {
  return languages.find((language) => language.code === code);
}
