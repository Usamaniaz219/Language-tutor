export const colors = {
  brand: {
    purple: "#6C4EF5",
    deepPurple: "#5B38F6",
    blue: "#4D8BFF",
    teal: "#1ABC9C",
  },
  semantic: {
    success: "#22C55E",
    warning: "#FBBE24",
    streak: "#FF8A00",
    error: "#EF4444",
    info: "#3B82F6",
  },
  neutral: {
    textPrimary: "#0D1B2A",
    textSecondary: "#475569",
    border: "#E2E8F0",
    surface: "#F8FAFC",
    background: "#FFFFFF",
  },
} as const;

export const typography = {
  h1: { fontFamily: "Poppins-Bold", fontSize: 32, lineHeight: 38.4 },
  h2: { fontFamily: "Poppins-SemiBold", fontSize: 24, lineHeight: 31.2 },
  h3: { fontFamily: "Poppins-SemiBold", fontSize: 20, lineHeight: 26 },
  h4: { fontFamily: "Poppins-Medium", fontSize: 16, lineHeight: 22.4 },
  bodyLarge: { fontFamily: "Poppins-Regular", fontSize: 16, lineHeight: 25.6 },
  bodyMedium: { fontFamily: "Poppins-Regular", fontSize: 14, lineHeight: 22.4 },
  bodySmall: { fontFamily: "Poppins-Regular", fontSize: 13, lineHeight: 20.8 },
  caption: { fontFamily: "Poppins-Regular", fontSize: 11, lineHeight: 15.4 },
} as const;

export const radii = {
  card: 24,
  control: 16,
  pill: 9999,
} as const;
