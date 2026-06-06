import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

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
    <View style={styles.container}>
      <Text style={styles.title}>تسجيل دخول المستخدم</Text>

      <TextInput
        placeholder="كلمة المرور"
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

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleLogin}
        disabled={loading}
        activeOpacity={0.85}
      >
        <Text style={styles.buttonText}>
          {loading ? "جاري تسجيل الدخول..." : "دخول"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#7C3AED",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    fontSize: 16,
    textAlign: "right",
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
  button: {
    backgroundColor: "#7C3AED",
    padding: 18,
    borderRadius: 16,
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});
