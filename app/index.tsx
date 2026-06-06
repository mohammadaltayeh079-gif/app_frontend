import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import { Colors } from "../constants/colors";

export default function IndexScreen() {
  useEffect(() => {
    const checkFirstOpen = async () => {
      try {
        const seen = await AsyncStorage.getItem("hasSeenOnboarding");

        console.log("HAS SEEN ONBOARDING:", seen);

        setTimeout(() => {
          if (seen === "true") {
            router.replace("/welcome" as any);
          } else {
            router.replace("/onboarding" as any);
          }
        }, 1500);
      } catch (error) {
        console.log("ONBOARDING CHECK ERROR:", error);
        router.replace("/onboarding" as any);
      }
    };

    checkFirstOpen();
  }, []);

  return (
    <LinearGradient
      colors={[Colors.light.background, "#EDE3FF"]}
      style={styles.container}
    >
      <Text style={styles.title}>Ahki</Text>
      <Text style={styles.subtitle}>Your Safe Space Starts Here</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: "900",
    color: Colors.light.primaryDark,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.light.subtext,
  },
});