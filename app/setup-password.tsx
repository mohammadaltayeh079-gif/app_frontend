import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import API_BASE_URL from "@/services/apiService";

export default function SetupPasswordScreen() {
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const showMessage = (title: string, message: string) => {
    if (Platform.OS === "web") {
      window.alert(message);
    } else {
      Alert.alert(title, message);
    }
  };

  const validatePassword = (value: string) => {
    if (value.length < 8) {
      return "كلمة المرور يجب أن تكون 8 أحرف على الأقل";
    }

    if (/[\u0600-\u06FF]/.test(value)) {
      return "كلمة المرور يجب أن تكون باللغة الإنجليزية فقط";
    }

    if (!/[A-Z]/.test(value)) {
      return "كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل";
    }

    if (!/[a-z]/.test(value)) {
      return "كلمة المرور يجب أن تحتوي على حرف صغير واحد على الأقل";
    }

    if (!/[0-9]/.test(value)) {
      return "كلمة المرور يجب أن تحتوي على رقم واحد على الأقل";
    }

    return "";
  };

  const handleRegister = async () => {
    try {
      if (!nickname.trim() || !password.trim() || !confirmPassword.trim()) {
        showMessage("تنبيه", "يرجى تعبئة جميع الحقول");
        return;
      }

      const passwordError = validatePassword(password);

      if (passwordError) {
        showMessage("تنبيه", passwordError);
        return;
      }

      if (password !== confirmPassword) {
        showMessage("تنبيه", "كلمات المرور غير متطابقة");
        return;
      }

      setLoading(true);

      let appUuid = await AsyncStorage.getItem("appUuid");

      if (!appUuid) {
        appUuid = `${Date.now()}-${Math.random()
          .toString(36)
          .substring(2, 15)}`;

        await AsyncStorage.setItem("appUuid", appUuid);
      }

      const response = await fetch(`${API_BASE_URL}/Patient/register-device`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          appUuid,
          nickname: nickname.trim(),
          password: password.trim(),
        }),
      });

      const text = await response.text();

      let data: any = {};

      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = { message: text };
      }

      if (!response.ok) {
        showMessage("تنبيه", data.message || "فشل إنشاء الحساب");
        return;
      }

      await AsyncStorage.setItem("patientId", data.patientId.toString());
      await AsyncStorage.setItem(
        "patientNickname",
        data.nickname || nickname.trim(),
      );
      await AsyncStorage.setItem("patientAvatarId", data.avatar || "");
      await AsyncStorage.setItem("patientLoggedIn", "true");
      await AsyncStorage.setItem("userRole", "patient");

      await AsyncStorage.removeItem("doctorId");
      await AsyncStorage.removeItem("doctorToken");
      await AsyncStorage.removeItem("doctorLoggedIn");

      router.replace("/patient/home" as any);
    } catch (error) {
      console.log("REGISTER ERROR:", error);
      showMessage("خطأ", "حدث خطأ أثناء إنشاء الحساب");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>إنشاء حساب 111</Text>

      <TextInput
        placeholder="الاسم المستعار"
        style={styles.input}
        value={nickname}
        onChangeText={setNickname}
        textAlign="right"
      />

      <Text style={styles.nicknameWarning}>
        تنبيه: لا تستخدم اسمك الحقيقي أو لقب العائلة. اختر اسماً مستعاراً للحفاظ
        على خصوصيتك.
      </Text>

      <View style={styles.rulesBox}>
        <Text style={styles.rulesTitle}>شروط كلمة المرور:</Text>

        <Text style={styles.ruleItem}>• يجب أن تكون 8 أحرف على الأقل</Text>
        <Text style={styles.ruleItem}>• يجب أن تحتوي على حرف كبير (A-Z)</Text>
        <Text style={styles.ruleItem}>• يجب أن تحتوي على حرف صغير (a-z)</Text>
        <Text style={styles.ruleItem}>
          • يجب أن تحتوي على رقم واحد على الأقل
        </Text>
        <Text style={styles.ruleItem}>• يجب أن تكون باللغة الإنجليزية فقط</Text>
      </View>

      <TextInput
        placeholder="كلمة المرور"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        textAlign="right"
      />

      <TextInput
        placeholder="تأكيد كلمة المرور"
        style={styles.input}
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        textAlign="right"
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "جاري الإنشاء..." : "إنشاء الحساب"}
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

  nicknameWarning: {
    color: "#B45309",
    backgroundColor: "#FEF3C7",
    borderWidth: 1,
    borderColor: "#FCD34D",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    textAlign: "right",
    fontSize: 13,
    lineHeight: 20,
  },

  rulesBox: {
    backgroundColor: "#F8F5FF",
    borderWidth: 1,
    borderColor: "#D8B4FE",
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },

  rulesTitle: {
    color: "#7C3AED",
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 8,
  },

  ruleItem: {
    color: "#475569",
    fontSize: 13,
    textAlign: "right",
    marginBottom: 4,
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
