import { useEffect, useRef, useState } from "react";
import { Animated, SafeAreaView, StyleSheet, Text, View } from "react-native";
import BackButton from "../../components/BackButton";

const phases = [
  { label: "خذ نفس", duration: 4000 },
  { label: "احبس", duration: 4000 },
  { label: "اخرج النفس", duration: 4000 },
];

export default function BreathingExercise() {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const [phaseIndex, setPhaseIndex] = useState(0);
  const [seconds, setSeconds] = useState(4);

  const currentPhase = phases[phaseIndex];

  useEffect(() => {
    animateCircle();
    startTimer();
  }, [phaseIndex]);

  const animateCircle = () => {
    Animated.timing(scaleAnim, {
      toValue: phaseIndex === 0 ? 1.6 : phaseIndex === 2 ? 1 : 1.3,
      duration: currentPhase.duration,
      useNativeDriver: true,
    }).start();
  };

  const startTimer = () => {
    setSeconds(currentPhase.duration / 1000);

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          nextPhase();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const nextPhase = () => {
    setPhaseIndex((prev) => (prev + 1) % phases.length);
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <View style={styles.inner}>
        <Animated.View
          style={[
            styles.circle,
            {
              transform: [{ scale: scaleAnim }],
            },
          ]}
        />

        <Text style={styles.phaseText}>{currentPhase.label}</Text>
        <Text style={styles.timer}>{seconds}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
  },

  inner: {
    alignItems: "center",
  },

  circle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#6366F1",
    marginBottom: 40,
  },

  phaseText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 10,
  },

  timer: {
    color: "#A5B4FC",
    fontSize: 40,
    fontWeight: "800",
  },
});
