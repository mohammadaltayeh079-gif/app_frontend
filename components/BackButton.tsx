import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  dark?: boolean;
};

export default function BackButton({ dark = false }: Props) {
  return (
    <TouchableOpacity
      style={[styles.backButton, dark ? styles.darkButton : styles.lightButton]}
      activeOpacity={0.85}
      onPress={() => router.back()}
    >
      <Text style={[styles.backIcon, { color: dark ? "#FFFFFF" : "#0F172A" }]}>
        ›
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  backButton: {
    position: "absolute",
    top: 35,
    right: 18,
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  },

  darkButton: {
    backgroundColor: "rgba(255,255,255,0.16)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
  },

  lightButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  backIcon: {
    fontSize: 34,
    lineHeight: 36,
    fontWeight: "700",
  },
});
