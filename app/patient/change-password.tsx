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

      const appUuid = await AsyncStorage.getItem("appUuid");

      if (!appUuid) {
        showMessage("خطأ", "لم يتم العثور على معرف الجهاز");
        return;
      }

      const response = await fetch(`${API_BASE_URL}/Patient/change-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          appUuid,
          currentPassword,
          newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        showMessage("فشل", data?.message || "فشل تغيير كلمة المرور");
        return;
      }

      showMessage("تم", data?.message || "تم تغيير كلمة المرور بنجاح", true);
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
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    color: "#0F172A",
  },
  button: {
    backgroundColor: "#7C3AED",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
