import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";
import AppButton from "../components/AppButton";

export default function WelcomeScreen() {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.04,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <LinearGradient
      colors={["#FFFFFF", "#F8F3FF", "#F1E8FF"]}
      style={styles.container}
    >
      <View style={styles.topCircle} />
      <View style={styles.sideCircle} />

      <View style={styles.dotsTop}>
        {Array.from({ length: 12 }).map((_, index) => (
          <View key={index} style={styles.dot} />
        ))}
      </View>

      <Animated.View
        style={[
          styles.logoContainer,
          { transform: [{ translateY: floatAnim }] },
        ]}
      >
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Image
            source={require("../assets/images/ahki-logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>
      </Animated.View>

      <View style={styles.content}>
        <Text style={styles.badge}>✨ صحتك النفسية تهمنا</Text>

        <Text style={styles.title}>مرحباً بك في احكِ</Text>

        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.heart}>♥</Text>
          <View style={styles.line} />
        </View>

        <Text style={styles.description}>
          مساحة آمنة للاستماع، الدعم، والتواصل مع المختصين.
        </Text>

        <View style={styles.buttonWrapper}>
          <AppButton
            title="ابدأ الآن"
            onPress={() => router.push("/start-option" as any)}
          />
        </View>
      </View>

      <View style={styles.dotsBottom}>
        {Array.from({ length: 12 }).map((_, index) => (
          <View key={index} style={styles.dot} />
        ))}
      </View>

      <View style={styles.waveOne} />
      <View style={styles.waveTwo} />
      <View style={styles.waveThree} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  topCircle: {
    position: "absolute",
    top: -85,
    right: -75,
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: "#E6D8FF",
    opacity: 0.75,
  },

  sideCircle: {
    position: "absolute",
    top: 250,
    left: -65,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "#F0E6FF",
    opacity: 0.9,
  },

  dotsTop: {
    position: "absolute",
    top: 70,
    left: 34,
    width: 80,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  dotsBottom: {
    position: "absolute",
    bottom: 135,
    right: 36,
    width: 80,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    zIndex: 2,
  },

  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#B99AED",
  },

  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: -30,
    marginBottom: 18,
    zIndex: 5,
  },

  logo: {
    width: 300,
    height: 245,
    borderRadius: 100,
  },

  content: {
    width: "100%",
    alignItems: "center",
    zIndex: 5,
  },

  badge: {
    backgroundColor: "#F0E6FF",
    color: "#3B1675",
    fontSize: 14,
    fontWeight: "800",
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 18,
  },

  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#2D0B64",
    textAlign: "center",
    marginBottom: 14,
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
  },

  line: {
    width: 58,
    height: 1.5,
    backgroundColor: "#CDBCF5",
  },

  heart: {
    color: "#9B7AE5",
    fontSize: 18,
  },

  description: {
    fontSize: 19,
    lineHeight: 34,
    fontWeight: "500",
    color: "#1A1A1A",
    textAlign: "center",
    paddingHorizontal: 14,
    marginBottom: 34,
  },

  buttonWrapper: {
    width: "100%",
    paddingHorizontal: 8,
  },

  waveOne: {
    position: "absolute",
    bottom: -95,
    left: -90,
    width: 520,
    height: 220,
    borderTopLeftRadius: 260,
    borderTopRightRadius: 260,
    backgroundColor: "#EADFFF",
    transform: [{ rotate: "8deg" }],
  },

  waveTwo: {
    position: "absolute",
    bottom: -135,
    right: -120,
    width: 560,
    height: 250,
    borderTopLeftRadius: 280,
    borderTopRightRadius: 280,
    backgroundColor: "#D8C2FF",
    opacity: 0.75,
    transform: [{ rotate: "-10deg" }],
  },

  waveThree: {
    position: "absolute",
    bottom: -155,
    left: -40,
    width: 500,
    height: 220,
    borderTopLeftRadius: 250,
    borderTopRightRadius: 250,
    backgroundColor: "#F3EAFE",
    opacity: 0.65,
    transform: [{ rotate: "-4deg" }],
  },
});
