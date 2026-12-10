import { View } from "react-native";

/** Parlo, the app's mascot: a speech bubble with a face, drawn with plain views. */
export function Mascot({ size = 160 }: { size?: number }) {
  const eye = size * 0.11;
  const tail = size * 0.24;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel="Parlo mascot" style={{ width: size, height: size }}>
      {/* The tail sits behind the body, so only its point shows below the bubble. */}
      <View
        style={{
          position: "absolute",
          left: size * 0.2,
          top: size * 0.7,
          width: tail,
          height: tail,
          backgroundColor: "#6c4ef5",
          transform: [{ rotate: "45deg" }],
          borderRadius: size * 0.03,
        }}
      />
      <View
        style={{
          width: size,
          height: size * 0.85,
          borderRadius: size * 0.32,
          backgroundColor: "#6c4ef5",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <View style={{ flexDirection: "row", gap: size * 0.18, marginBottom: size * 0.06 }}>
          {[0, 1].map((i) => (
            <View key={i} style={{ width: eye, height: eye * 1.3, borderRadius: eye, backgroundColor: "#ffffff" }} />
          ))}
        </View>
        <View
          style={{
            width: size * 0.3,
            height: size * 0.12,
            borderBottomLeftRadius: size * 0.15,
            borderBottomRightRadius: size * 0.15,
            backgroundColor: "#fbbe24",
          }}
        />
      </View>
    </View>
  );
}
