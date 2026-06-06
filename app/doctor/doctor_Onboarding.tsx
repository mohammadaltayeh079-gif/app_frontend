import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const slides = [
  {
    icon: "👨‍⚕️",
    title: "أهلاً دكتور",
    description: "هذه المساحة تساعدك تدير مرضاك ومحتواك العلاجي بسهولة.",
  },
  {
    icon: "📚",
    title: "أنشئ محتوى علاجي",
    description: "أرسل طلبات مقالات، كورسات، وخطط علاجية ليتم مراجعتها ونشرها.",
  },
  {
    icon: "💬",
    title: "تواصل آمن مع المرضى",
    description: "تابع محادثات المرضى وابدأ جلسات فردية أو جماعية عند الحاجة.",
  },
  {
    icon: "📊",
    title: "تابع نشاطك",
    description:
      "شاهد عدد المرضى، الطلبات المعلقة، والكورسات المنشورة من لوحة الطبيب.",
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const isLastSlide = currentIndex === slides.length - 1;
  const slide = slides[currentIndex];

  const finishOnboarding = async () => {
    await AsyncStorage.setItem("hasSeenDoctorOnboarding", "true");

    const hasSeenOnboarding = await AsyncStorage.getItem(
      "hasSeenDoctorOnboarding",
    );

    if (hasSeenOnboarding === "true") {
      router.replace("/doctor/home" as any);
    } else {
      router.replace("/doctor/onboarding" as any);
    }
  };
  const handleNext = () => {
    if (isLastSlide) {
      finishOnboarding();
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <LinearGradient colors={["#F8FAFC", "#EDE3FF"]} style={styles.container}>
      <TouchableOpacity style={styles.skipButton} onPress={finishOnboarding}>
        <Text style={styles.skipText}>تخطي</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.icon}>{slide.icon}</Text>

        <Text style={styles.title}>{slide.title}</Text>

        <Text style={styles.description}>{slide.description}</Text>

        <View style={styles.dotsContainer}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, currentIndex === index && styles.activeDot]}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {isLastSlide ? "ابدأ الآن" : "التالي"}
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  skipButton: {
    position: "absolute",
    top: 55,
    left: 24,
    zIndex: 10,
  },
  skipText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#7C3AED",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 32,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  icon: {
    fontSize: 72,
    marginBottom: 24,
  },
  title: {
    fontSize: 27,
    fontWeight: "900",
    color: "#1E1B4B",
    textAlign: "center",
    marginBottom: 14,
  },
  description: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 28,
    marginBottom: 32,
  },
  dotsContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 28,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 999,
    backgroundColor: "#CBD5E1",
  },
  activeDot: {
    width: 24,
    backgroundColor: "#7C3AED",
  },
  button: {
    width: "100%",
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
});
