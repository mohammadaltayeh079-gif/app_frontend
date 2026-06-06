import API_BASE_URL from "@/services/apiService";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import AppAlert from "../../components/AppAlert";
import BackButton from "../../components/BackButton";

export default function IndividualSessionScreen() {
  const [sessionCode, setSessionCode] = useState("");
  const [loading, setLoading] = useState(false);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  const showMessage = (title: string, message: string) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  };

  const handleJoinSession = async () => {
    const trimmedCode = sessionCode.trim().toUpperCase();

    if (!trimmedCode) {
      showMessage("تنبيه", "الرجاء إدخال كود الجلسة");
      return;
    }

    try {
      setLoading(true);

      const url = `${API_BASE_URL}/Session/code/${encodeURIComponent(trimmedCode)}`;
      console.log("JOIN SESSION URL:", url);

      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("JOIN SESSION STATUS:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log("JOIN SESSION ERROR:", errorText);

        showMessage("خطأ", "كود الجلسة غير صحيح");
        return;
      }

      const session = await response.json();
      console.log("JOIN SESSION DATA:", session);

      const realSessionId =
        session.sessionId ?? session.SessionId ?? session.id ?? session.Id;

      const realSessionCode =
        session.sessionCode ?? session.SessionCode ?? trimmedCode;

      if (!realSessionId) {
        showMessage(
          "خطأ",
          "تم العثور على الجلسة لكن رقم الجلسة غير موجود",
        );
        return;
      }

      router.push({
        pathname: "/patient/individual_meeting/[code]" as any,
        params: {
          code: String(realSessionCode),
          sessionId: String(realSessionId),
        },
      });
    } catch (error) {
      console.log("JOIN SESSION ERROR CATCH:", error);

      showMessage("خطأ", "حدث خطأ أثناء الاتصال بالسيرفر");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />

      <View style={styles.container}>
        <View style={styles.topSection}>
          <Text style={styles.title}>الجلسة الفردية</Text>

          <Text style={styles.description}>
            أدخل كود الجلسة الذي أرسله لك الدكتور عبر الشات للدخول إلى الجلسة
            الصوتية الخاصة بك.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.label}>كود الجلسة</Text>

          <TextInput
            style={styles.input}
            placeholder="اكتب كود الجلسة هنا"
            placeholderTextColor="#94A3B8"
            value={sessionCode}
            onChangeText={(text) => setSessionCode(text.toUpperCase())}
            autoCapitalize="characters"
            autoCorrect={false}
          />

          <TouchableOpacity
            style={styles.joinButton}
            onPress={handleJoinSession}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Text style={styles.joinButtonText}>
              {loading ? "جاري الدخول..." : "دخول"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        buttonText="حسنًا"
        onClose={() => setAlertVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
    justifyContent: "space-between",
  },
  topSection: {
    marginTop: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 20,
  },
  description: {
    fontSize: 17,
    lineHeight: 28,
    color: "#CBD5E1",
    textAlign: "center",
    direction: "rtl",
  },
  formCard: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 20,
    marginBottom: 60,
  },
  label: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "right",
  },
  input: {
    backgroundColor: "#0F172A",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 18,
    textAlign: "right",
  },
  joinButton: {
    backgroundColor: "#6366F1",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  joinButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
});