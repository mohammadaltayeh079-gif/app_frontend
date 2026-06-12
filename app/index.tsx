import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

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
    <LinearGradient colors={["#FFFFFF", "#F3EEFF"]} style={styles.container}>
      <View style={styles.topCircle} />
      <View style={styles.dotsTop}>
        {Array.from({ length: 12 }).map((_, index) => (
          <View key={index} style={styles.dot} />
        ))}
      </View>

      <View style={styles.content}>
        <Image
          source={require("../assets/images/ahki-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.heart}>♥</Text>
          <View style={styles.line} />
        </View>

        <Text style={styles.subtitle}>مساحتك الامنة هنا</Text>
      </View>

      <View style={styles.dotsBottom}>
        {Array.from({ length: 12 }).map((_, index) => (
          <View key={index} style={styles.dot} />
        ))}
      </View>

      <View style={styles.waveOne} />
      <View style={styles.waveTwo} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    overflow: "hidden",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 3,
    marginTop: -30,
  },
  logo: {
    width: 250,
    height: 190,
    marginBottom: 12,
  },
  title: {
    fontSize: 54,
    fontWeight: "900",
    color: "#9B7AE5",
    letterSpacing: 1,
  },
  subtitle: {
    marginTop: 12,
    fontSize: 17,
    fontWeight: "600",
    color: "#1A1A1A",
    textAlign: "center",
  },
  dividerContainer: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  line: {
    width: 58,
    height: 1.5,
    backgroundColor: "#CDBCF5",
  },
  heart: {
    color: "#9B7AE5",
    fontSize: 17,
  },
  topCircle: {
    position: "absolute",
    top: -70,
    right: -70,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: "#E6D9FF",
    opacity: 0.7,
  },
  dotsTop: {
    position: "absolute",
    top: 54,
    left: 42,
    width: 82,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  dotsBottom: {
    position: "absolute",
    bottom: 170,
    right: 42,
    width: 82,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#B99AED",
  },
  waveOne: {
    position: "absolute",
    bottom: -85,
    left: -80,
    width: 520,
    height: 220,
    borderTopLeftRadius: 260,
    borderTopRightRadius: 260,
    backgroundColor: "#EADFFF",
    transform: [{ rotate: "8deg" }],
  },
  waveTwo: {
    position: "absolute",
    bottom: -130,
    right: -120,
    width: 560,
    height: 250,
    borderTopLeftRadius: 280,
    borderTopRightRadius: 280,
    backgroundColor: "#D8C2FF",
    opacity: 0.75,
    transform: [{ rotate: "-10deg" }],
  },
});
