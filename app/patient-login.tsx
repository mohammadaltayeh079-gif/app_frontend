import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TextInput, View } from "react-native";
import AppButton from "../components/AppButton";

import API_BASE_URL from "@/services/apiService";

export default function PatientLoginScreen() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const getAppUuid = async () => {
    let appUuid = await AsyncStorage.getItem("appUuid");

    if (!appUuid) {
      appUuid = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;

      await AsyncStorage.setItem("appUuid", appUuid);
    }

    return appUuid;
  };

  const handleLogin = async () => {
    try {
      setErrorMessage("");

      if (!password.trim()) {
        setErrorMessage("يرجى إدخال كلمة المرور");
        return;
      }

      setLoading(true);

      const appUuid = await getAppUuid();

      const response = await fetch(`${API_BASE_URL}/Patient/login-device`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          appUuid,
          password,
        }),
      });

      if (!response.ok) {
        const text = await response.text();

        try {
          const error = JSON.parse(text);

          if (error.message === "Wrong password") {
            setErrorMessage("كلمة المرور غير صحيحة");
          } else {
            setErrorMessage(error.message || "فشل تسجيل الدخول");
          }
        } catch {
          setErrorMessage(text || "كلمة المرور غير صحيحة");
        }

        return;
      }

      const data = await response.json();

      await AsyncStorage.setItem("patientId", data.patientId.toString());
      await AsyncStorage.setItem("patientLoggedIn", "true");
      await AsyncStorage.setItem("userRole", "patient");

      await AsyncStorage.removeItem("doctorId");
      await AsyncStorage.removeItem("doctorToken");
      await AsyncStorage.removeItem("doctorLoggedIn");

      const hasSeenPatientOnboarding = await AsyncStorage.getItem(
        "hasSeenPatientOnboarding",
      );

      router.replace("/patient/home" as any);
    } catch (error) {
      console.log("PATIENT LOGIN ERROR:", error);
      setErrorMessage("حدث خطأ أثناء تسجيل الدخول");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={["#FFFFFF", "#F8F3FF", "#F1E8FF"]}
      style={styles.container}
    >
      <View style={styles.topCircle} />
      <View style={styles.sideCircle} />

      <Image
        source={require("../assets/images/ahki-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>تسجيل دخول المستخدم</Text>

      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.heart}>♥</Text>
        <View style={styles.line} />
      </View>

      <Text style={styles.subtitle}>
        مرحباً بك في احكِ، فضلاً أدخل كلمة المرور للمتابعة.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>كلمة المرور</Text>

        <TextInput
          placeholder="أدخل كلمة المرور"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            if (errorMessage) setErrorMessage("");
          }}
          textAlign="right"
        />

        {errorMessage ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : null}

        <View style={{ marginTop: 10 }}>
          <AppButton
            title={loading ? "جاري تسجيل الدخول..." : "دخول"}
            onPress={handleLogin}
          />
        </View>
      </View>

      <View style={styles.waveOne} />
      <View style={styles.waveTwo} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#fff",
  },

  errorBox: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  errorText: {
    color: "#DC2626",
    fontSize: 14,
    fontWeight: "700",
    textAlign: "right",
  },

  logo: {
    width: 330,
    height: 150,
    marginTop: 50,
    marginBottom: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#2D0B64",
    textAlign: "center",
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 12,
  },

  line: {
    width: 60,
    height: 1.5,
    backgroundColor: "#D8C2FF",
  },

  heart: {
    marginHorizontal: 10,
    color: "#9B7AE5",
    fontSize: 16,
  },

  subtitle: {
    textAlign: "center",
    color: "#4B5563",
    fontSize: 16,
    marginBottom: 25,
    paddingHorizontal: 25,
  },

  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 22,
    shadowColor: "#7C3AED",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  label: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2D0B64",
    textAlign: "right",
    marginBottom: 12,
  },

  input: {
    height: 58,
    borderWidth: 1,
    borderColor: "#E5D9FF",
    borderRadius: 18,
    paddingHorizontal: 18,
    color: "#000",
    backgroundColor: "#FFF",
    marginBottom: 14,
  },

  topCircle: {
    position: "absolute",
    top: -70,
    right: -70,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#E9D8FD",
  },

  sideCircle: {
    position: "absolute",
    top: 220,
    left: -50,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#F3E8FF",
  },

  waveOne: {
    position: "absolute",
    bottom: -100,
    left: -80,
    width: 500,
    height: 200,
    borderTopLeftRadius: 250,
    borderTopRightRadius: 250,
    backgroundColor: "#EADFFF",
    transform: [{ rotate: "8deg" }],
  },

  waveTwo: {
    position: "absolute",
    bottom: -130,
    right: -120,
    width: 550,
    height: 230,
    borderTopLeftRadius: 275,
    borderTopRightRadius: 275,
    backgroundColor: "#D8C2FF",
    opacity: 0.7,
    transform: [{ rotate: "-10deg" }],
  },
});
