import API_BASE_URL from "@/services/apiService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

import AppAlert from "../../components/AppAlert";
import BackButton from "../../components/BackButton";

export default function ChangePasswordScreen() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [goBackAfterAlert, setGoBackAfterAlert] = useState(false);

  const showMessage = (
    title: string,
    message: string,
    shouldGoBack = false,
  ) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setGoBackAfterAlert(shouldGoBack);
    setAlertVisible(true);
  };

  const closeAlert = () => {
    setAlertVisible(false);

    if (goBackAfterAlert) {
      setGoBackAfterAlert(false);
      router.back();
    }
  };

  const handleSave = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      showMessage("تنبيه", "يرجى تعبئة جميع الحقول");
      return;
    }

    if (newPassword.length < 8) {
      showMessage("تنبيه", "كلمة المرور الجديدة يجب أن تكون 8 أحرف على الأقل");
      return;
    }

    if (newPassword !== confirmPassword) {
      showMessage("تنبيه", "كلمة المرور الجديدة غير متطابقة");
      return;
    }

    try {
      setLoading(true);

      const patientId = await AsyncStorage.getItem("patientId");

      if (!patientId) {
        showMessage("خطأ", "لم يتم العثور على معرف المريض");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/Patient/change-password/${patientId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "true",
          },
          body: JSON.stringify({
            currentPassword,
            newPassword,
            confirmPassword,
          }),
        },
      );

      const message = await response.text();

      if (!response.ok) {
        showMessage("فشل", message || "فشل تغيير كلمة المرور");
        return;
      }

      showMessage("تم", message || "تم تغيير كلمة المرور بنجاح", true);
    } catch (error) {
      console.log("CHANGE PASSWORD ERROR:", error);
      showMessage("خطأ", "حدث خطأ أثناء تغيير كلمة المرور");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <Text style={styles.title}>تغيير كلمة المرور</Text>

      <TextInput
        style={styles.input}
        placeholder="كلمة المرور الحالية"
        placeholderTextColor="#94A3B8"
        secureTextEntry
        value={currentPassword}
        onChangeText={setCurrentPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="كلمة المرور الجديدة"
        placeholderTextColor="#94A3B8"
        secureTextEntry
        value={newPassword}
        onChangeText={setNewPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="تأكيد كلمة المرور الجديدة"
        placeholderTextColor="#94A3B8"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>حفظ</Text>
        )}
      </TouchableOpacity>

      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        buttonText="حسنًا"
        onClose={closeAlert}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 45,
    marginBottom: 10,
  },

  subtitle: {
    color: "#CBD5E1",
    textAlign: "center",
    fontSize: 15,
    marginBottom: 30,
  },

  input: {
    backgroundColor: "#1E293B",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 15,
    color: "#FFFFFF",
    textAlign: "right",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#7C3AED",
    height: 58,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
    shadowColor: "#7C3AED",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },

  buttonDisabled: {
    opacity: 0.7,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
});
