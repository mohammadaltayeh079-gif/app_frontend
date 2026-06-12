import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import BackButton from "../components/BackButton";
import API_BASE_URL from "../services/apiService";

export default function RecoverAccountScreen() {
  const [recoveryKey, setRecoveryKey] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const showMessage = (title: string, message: string) => {
    if (Platform.OS === "web") {
      window.alert(message);
    } else {
      Alert.alert(title, message);
    }
  };

  const handleRecover = async () => {
    try {
      if (!recoveryKey.trim() || !password.trim()) {
        showMessage("تنبيه", "يرجى إدخال رمز الاستعادة وكلمة المرور");
        return;
      }

      setLoading(true);

      let appUuid = await AsyncStorage.getItem("appUuid");

      if (!appUuid) {
        appUuid = `${Date.now()}-${Math.random().toString(36).substring(2)}`;
        await AsyncStorage.setItem("appUuid", appUuid);
      }

      const response = await fetch(`${API_BASE_URL}/Patient/recover-account`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          appUuid,
          recoveryCode: recoveryKey.trim().toUpperCase(),
          password: password.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        showMessage(
          "خطأ",
          data?.message || "رمز الاستعادة أو كلمة المرور غير صحيحة",
        );
        return;
      }

      await AsyncStorage.setItem("patientId", data.patientId.toString());
      await AsyncStorage.setItem("patientNickname", data.nickname || "");
      await AsyncStorage.setItem("patientAvatarId", data.avatar || "");
      await AsyncStorage.setItem("patientLoggedIn", "true");
      await AsyncStorage.setItem("userRole", "patient");

      await AsyncStorage.removeItem("doctorId");
      await AsyncStorage.removeItem("doctorToken");
      await AsyncStorage.removeItem("doctorLoggedIn");

      showMessage("تم", "تم استعادة الحساب بنجاح");
      router.replace("/patient/home" as any);
    } catch (error) {
      console.log("RECOVER ACCOUNT ERROR:", error);
      showMessage("خطأ", "حدث خطأ أثناء استعادة الحساب");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <View style={styles.header}>
        <Text style={styles.title}>استعادة الحساب</Text>
        <Text style={styles.subtitle}>
          أدخل رمز الاستعادة وكلمة المرور الخاصة بحسابك القديم
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>رمز الاستعادة</Text>
        <TextInput
          style={styles.input}
          placeholder="مثال: 30A5E7DD"
          placeholderTextColor="#94A3B8"
          value={recoveryKey}
          onChangeText={setRecoveryKey}
          autoCapitalize="characters"
          textAlign="right"
        />

        <Text style={styles.label}>كلمة المرور</Text>
        <TextInput
          style={styles.input}
          placeholder="أدخل كلمة المرور"
          placeholderTextColor="#94A3B8"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          textAlign="right"
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleRecover}
          disabled={loading}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>
            {loading ? "جاري الاستعادة..." : "استعادة الحساب"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.warning}>
          تنبيه: لا يمكن استعادة الحساب بدون رمز الاستعادة وكلمة المرور.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 22,
    paddingTop: 50,
  },

  header: {
    marginTop: 35,
    marginBottom: 24,
    alignItems: "flex-end",
  },

  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#111827",
    textAlign: "right",
    alignSelf: "flex-start",
  },

  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 23,
    alignSelf: "flex-start",
  },

  card: {
    backgroundColor: "#F8FAFC",
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  label: {
    fontSize: 14,
    color: "#334155",
    fontWeight: "800",
    textAlign: "right",
    marginBottom: 8,
    alignSelf: "flex-start",
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 15,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: "#111827",
    marginBottom: 16,
  },

  button: {
    backgroundColor: "#6F3DBA",
    borderRadius: 16,
    paddingVertical: 15,
    marginTop: 6,
  },

  buttonDisabled: {
    opacity: 0.7,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
    textAlign: "center",
  },

  warning: {
    marginTop: 14,
    color: "#3730A3",
    backgroundColor: "#EEF2FF",
    borderWidth: 1,
    borderColor: "#C7D2FE",
    borderRadius: 12,
    padding: 12,
    textAlign: "right",
    fontSize: 13,
    lineHeight: 20,
  },
});
