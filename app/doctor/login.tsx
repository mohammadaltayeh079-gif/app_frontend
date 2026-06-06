import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";

import { doctorGoogleLogin, doctorLogin } from "@/services/doctor";

import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function DoctorLoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showDoctorIntro, setShowDoctorIntro] = useState(false);
  const [pendingDoctorId, setPendingDoctorId] = useState("");

  GoogleSignin.configure({
    webClientId:
      "760287995078-oa4oi1n549lqpsasp6kddrd8f22pfuvp.apps.googleusercontent.com",
    offlineAccess: false,
  });

  const goToDoctorHome = (doctorId: string) => {
    router.replace({
      pathname: "/doctor/home" as any,
      params: { doctorId },
    });
  };

  const checkDoctorIntro = async (doctorId: string) => {
    const introSeen = await AsyncStorage.getItem("doctorHomeIntroSeen");

    if (!introSeen) {
      setPendingDoctorId(doctorId);
      setShowDoctorIntro(true);
      return;
    }

    goToDoctorHome(doctorId);
  };

  const closeDoctorIntro = async () => {
    await AsyncStorage.setItem("doctorHomeIntroSeen", "true");
    setShowDoctorIntro(false);
    goToDoctorHome(pendingDoctorId);
  };

  const handleLogin = async () => {
    setErrorMessage("");

    if (!email.trim() || !password.trim()) {
      setErrorMessage("يوجد خطأ: يرجى إدخال البريد الإلكتروني وكلمة المرور");
      return;
    }

    try {
      const result = await doctorLogin(email.trim(), password.trim());

      if (!result || !result.doctorId) {
        setErrorMessage("البريد الإلكتروني أو كلمة المرور غير صحيحة");
        return;
      }

      const doctorId = String(result.doctorId);
      const token = result.token || "";

      await AsyncStorage.setItem("doctorToken", token);
      await AsyncStorage.setItem("token", token);
      await AsyncStorage.setItem("doctorId", doctorId);
      await AsyncStorage.setItem("doctorLoggedIn", "true");
      await AsyncStorage.setItem("userRole", "doctor");

      await AsyncStorage.removeItem("patientId");
      await AsyncStorage.removeItem("patientLoggedIn");

      await checkDoctorIntro(doctorId);
    } catch (error) {
      console.log("LOGIN SCREEN ERROR:", error);
      setErrorMessage("حدث خطأ أثناء تسجيل الدخول");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setErrorMessage("");
      setGoogleLoading(true);

      await GoogleSignin.hasPlayServices();
      await GoogleSignin.signOut();

      const userInfo = await GoogleSignin.signIn();

      const selectedEmail = userInfo.data?.user?.email || "";
      const idToken = userInfo.data?.idToken;

      if (selectedEmail) {
        setEmail(selectedEmail);
        setPassword("********");
      }

      if (!idToken) {
        setErrorMessage("فشل الحصول على بيانات Google");
        setGoogleLoading(false);
        return;
      }

      const result = await doctorGoogleLogin(idToken);

      if (!result || !result.doctorId) {
        setErrorMessage("هذا الحساب غير مسجل كدكتور في منصة احكِ");
        setPassword("");
        setGoogleLoading(false);
        return;
      }

      const doctorId = String(result.doctorId);
      const token = result.token || "";

      await AsyncStorage.setItem("doctorToken", token);
      await AsyncStorage.setItem("token", token);
      await AsyncStorage.setItem("doctorId", doctorId);
      await AsyncStorage.setItem("doctorLoggedIn", "true");
      await AsyncStorage.setItem("userRole", "doctor");

      await AsyncStorage.removeItem("patientId");
      await AsyncStorage.removeItem("patientLoggedIn");

      setGoogleLoading(false);
      await checkDoctorIntro(doctorId);
    } catch (error: any) {
      console.log("GOOGLE LOGIN ERROR:", error);

      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        setGoogleLoading(false);
        return;
      }

      setErrorMessage("حدث خطأ أثناء تسجيل الدخول عبر Google");
      setGoogleLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.bgShapeOne} />
        <View style={styles.bgShapeTwo} />
        <View style={styles.bgShapeThree} />

        <View style={styles.card}>
          <View style={styles.topAccent} />

          <View style={styles.topSection}>
            <Image
              source={require("../../assets/images/doctor_photo.png")}
              style={styles.doctorLoginImage}
            />

            <Text style={styles.smallBadge}>بوابة المعالج</Text>

            <Text style={styles.title}>تسجيل دخول المعالج</Text>
            <Text style={styles.subtitle}>
              ادخل إلى لوحة التحكم لمتابعة المرضى والجلسات
            </Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.label}>البريد الإلكتروني</Text>
            <TextInput
              style={styles.input}
              placeholder="doctor@gmail.com"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errorMessage) setErrorMessage("");
              }}
              textAlign="right"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>كلمة المرور</Text>
            <TextInput
              style={styles.input}
              placeholder="********"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errorMessage) setErrorMessage("");
              }}
              secureTextEntry
              textAlign="right"
            />

            {errorMessage ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            <TouchableOpacity
              style={styles.loginButton}
              activeOpacity={0.9}
              onPress={handleLogin}
            >
              <LinearGradient
                colors={["#8B5CF6", "#7C3AED", "#6D28D9"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.loginButtonGradient}
              >
                <Text style={styles.loginButtonText}>تسجيل الدخول</Text>
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.orRow}>
              <View style={styles.orLine} />
              <Text style={styles.orText}>أو</Text>
              <View style={styles.orLine} />
            </View>

            <TouchableOpacity
              style={styles.googleButton}
              onPress={handleGoogleLogin}
              disabled={googleLoading}
            >
              <Text style={styles.googleIcon}>G</Text>

              <Text style={styles.googleButtonText}>
                {googleLoading
                  ? "جاري تسجيل الدخول..."
                  : "المتابعة باستخدام Google"}
              </Text>
            </TouchableOpacity>

            <View style={styles.registerRow}>
              <Text style={styles.registerText}>مستخدم جديد؟</Text>

              <TouchableOpacity
                onPress={() => router.push("/doctor/register")}
                activeOpacity={0.8}
              >
                <Text style={styles.registerLink}>إنشاء حساب</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Text style={styles.backButtonText}>العودة</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      <Modal visible={showDoctorIntro} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <LinearGradient
              colors={["#7B3FD6", "#4B217E"]}
              style={styles.modalHeader}
            >
              <Text style={styles.modalIcon}>👨‍⚕️</Text>
              <Text style={styles.modalTitle}>مرحبًا دكتور</Text>
              <Text style={styles.modalIntro}>
                دليلك السريع لاستخدام لوحة الطبيب بسهولة
              </Text>
            </LinearGradient>

            <View style={styles.featuresBox}>
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>👥</Text>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>المرضى</Text>
                  <Text style={styles.featureDesc}>
                    تابع المرضى المرتبطين بك واشتراكاتهم.
                  </Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>💬</Text>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>المحادثات</Text>
                  <Text style={styles.featureDesc}>
                    تواصل مع المرضى بشكل آمن داخل التطبيق.
                  </Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>🎧</Text>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>الجلسات</Text>
                  <Text style={styles.featureDesc}>
                    أنشئ جلسات فردية أو جماعية عند الحاجة.
                  </Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>📚</Text>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>المحتوى العلاجي</Text>
                  <Text style={styles.featureDesc}>
                    أرسل طلبات مقالات، كورسات، وخطط علاجية.
                  </Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>📊</Text>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>نشاطك</Text>
                  <Text style={styles.featureDesc}>
                    تابع الطلبات المعلقة والمحتوى المنشور.
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={closeDoctorIntro}
              activeOpacity={0.9}
            >
              <Text style={styles.modalButtonText}>ابدأ الآن</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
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
    bottom: 90,
    left: -55,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#F4EAFF",
    opacity: 1,
  },
  bgShapeThree: {
    position: "absolute",
    top: 260,
    left: 38,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#F3E8FF",
    opacity: 0.8,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.94)",
    borderRadius: 34,
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 22,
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
  topSection: {
    marginBottom: 22,
    alignItems: "center",
  },
  smallBadge: {
    alignSelf: "center",
    backgroundColor: "#F4EAFF",
    color: "#7C3AED",
    fontSize: 13,
    fontWeight: "700",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: 14,
    overflow: "hidden",
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#2E1065",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B5A8E",
    lineHeight: 22,
    textAlign: "center",
    paddingHorizontal: 8,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E9DDFC",
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2E1065",
    textAlign: "right",
    marginBottom: 8,
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderColor: "#E9DDFC",
    borderRadius: 18,
    paddingHorizontal: 16,
    marginBottom: 16,
    backgroundColor: "#FCFAFF",
    color: "#1F1147",
    fontSize: 15,
  },
  errorBox: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: -4,
    marginBottom: 12,
  },
  errorText: {
    fontSize: 13,
    color: "#DC2626",
    textAlign: "right",
    fontWeight: "700",
    lineHeight: 20,
  },
  loginButton: {
    borderRadius: 18,
    overflow: "hidden",
    marginTop: 4,
    shadowColor: "#7C3AED",
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  loginButtonGradient: {
    paddingVertical: 16,
    alignItems: "center",
    borderRadius: 18,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  registerRow: {
    marginTop: 16,
    flexDirection: "row-reverse",
    justifyContent: "center",
    gap: 6,
  },
  registerText: {
    fontSize: 14,
    color: "#6B7280",
  },
  registerLink: {
    fontSize: 14,
    color: "#7C3AED",
    fontWeight: "800",
  },
  backButton: {
    marginTop: 18,
    alignItems: "center",
  },
  backButtonText: {
    fontSize: 14,
    color: "#5B4B7A",
    fontWeight: "700",
  },
  orRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E9DDFC",
  },
  orText: {
    marginHorizontal: 10,
    color: "#6B7280",
    fontWeight: "700",
  },
  googleButton: {
    height: 56,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  googleButtonText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#1F2937",
  },
  googleIcon: {
    fontSize: 22,
    fontWeight: "900",
    color: "#4285F4",
    marginRight: 10,
  },
  doctorLoginImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 14,
    borderWidth: 3,
    borderColor: "#EADCFB",
    shadowColor: "#A855F7",
    shadowOpacity: 0.15,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(25, 16, 42, 0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalBox: {
    width: "100%",
    maxWidth: 430,
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    overflow: "hidden",
  },
  modalHeader: {
    paddingVertical: 26,
    paddingHorizontal: 22,
    alignItems: "center",
  },
  modalIcon: {
    fontSize: 42,
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
  },
  modalIntro: {
    marginTop: 8,
    fontSize: 14,
    color: "#F3EAFE",
    textAlign: "center",
    lineHeight: 22,
  },
  featuresBox: {
    padding: 18,
    gap: 10,
  },
  featureItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#FAF7FF",
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: "#EEE3FB",
  },
  featureIcon: {
    fontSize: 24,
    marginLeft: 12,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: "#3B236A",
    textAlign: "right",
    marginBottom: 3,
  },
  featureDesc: {
    fontSize: 13,
    color: "#6B5A7A",
    textAlign: "right",
    lineHeight: 19,
  },
  modalButton: {
    marginHorizontal: 18,
    marginBottom: 20,
    backgroundColor: "#6F3DBA",
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: "center",
  },
  modalButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
});
