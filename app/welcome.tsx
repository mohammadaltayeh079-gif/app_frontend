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
          toValue: 1.06,
          duration: 1100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1100,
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
      colors={["#FFFFFF", "#FAF7FF", "#F3ECFF"]}
      style={styles.container}
    >
      <View style={styles.bgShapeOne} />
      <View style={styles.bgShapeTwo} />
      <View style={styles.bgShapeThree} />

      <Animated.View
        style={[styles.card, { transform: [{ translateY: floatAnim }] }]}
      >
        <View style={styles.topAccent} />

        <View style={styles.logoArea}>
          <View style={styles.logoGlow} />

          <Animated.View
            style={[styles.logoWrapper, { transform: [{ scale: scaleAnim }] }]}
          >
            <Image
              source={require("../assets/images/logo.png")}
              style={styles.logo}
            />
          </Animated.View>
        </View>

        <Text style={styles.badge}>مساحتك الآمنة</Text>

        <Text style={styles.title}>أهلاً بك في احكِ</Text>

        <Text style={styles.description}>
          أهلاً بك في مساحتك الآمنة — هنا مشاعرك مسموعة ومفهومة.
        </Text>

        <View style={styles.buttonWrapper}>
          <AppButton
            title="ابدأ المحادثة"
            onPress={() => router.push("/start-option" as any)}
          />
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 22,
  },

  bgShapeOne: {
    position: "absolute",
    top: 70,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#EBDDFE",
    opacity: 0.9,
  },

  bgShapeTwo: {
    position: "absolute",
    bottom: 100,
    left: -50,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#F4EAFF",
    opacity: 1,
  },

  bgShapeThree: {
    position: "absolute",
    top: 250,
    left: 40,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#F3E8FF",
    opacity: 0.8,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 34,
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 26,
    borderWidth: 1.2,
    borderColor: "rgba(168, 85, 247, 0.14)",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
    overflow: "hidden",
  },

  topAccent: {
    position: "absolute",
    top: 0,
    right: 0,
    left: 0,
    height: 7,
    backgroundColor: "#B892FF",
  },

  logoArea: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  logoGlow: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#EFDFFF",
    opacity: 0.8,
  },

  logoWrapper: {
    width: 126,
    height: 126,
    borderRadius: 34,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EADCFB",
    shadowColor: "#A855F7",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  logo: {
    width: 84,
    height: 84,
    resizeMode: "contain",
  },

  badge: {
    alignSelf: "center",
    backgroundColor: "#F4EAFF",
    color: "#7C3AED",
    fontSize: 13,
    fontWeight: "700",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: 16,
    overflow: "hidden",
  },

  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#2E1065",
    textAlign: "center",
    marginBottom: 12,
  },

  description: {
    fontSize: 17,
    lineHeight: 30,
    color: "#5F4B8B",
    textAlign: "center",
    marginBottom: 28,
    paddingHorizontal: 6,
  },

  buttonWrapper: {
    marginTop: 4,
  },
});