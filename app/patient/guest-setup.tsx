import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AppAlert from "../../components/AppAlert";

import API_BASE_URL from "@/services/apiService";
import AppButton from "../../components/AppButton";
import { avatars } from "../../constants/avatars";

export default function GuestSetupScreen() {
  const params = useLocalSearchParams();

  const [nickname, setNickname] = useState("");
  const [selectedAvatarId, setSelectedAvatarId] = useState<number | null>(null);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const previewAvatars = useMemo(() => avatars.slice(0, 5), []);

  useEffect(() => {
    if (params.selectedAvatarId) {
      setSelectedAvatarId(Number(params.selectedAvatarId));
    }
  }, [params.selectedAvatarId]);

  const showMessage = (title: string, message: string) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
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
  const getAppUuid = async () => {
    let appUuid = await AsyncStorage.getItem("appUuid");

    if (!appUuid) {
      appUuid = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;

      await AsyncStorage.setItem("appUuid", appUuid);
    }

    return appUuid;
  };

  const handleContinue = async () => {
    try {
      if (!nickname.trim()) {
        showMessage("تنبيه", "يرجى إدخال اسم مستعار");
        return;
      }
      const passwordError = validatePassword(password);

      if (passwordError) {
        showMessage("تنبيه", passwordError);
        return;
      }

      if (!selectedAvatarId) {
        showMessage("تنبيه", "يرجى اختيار صورة رمزية أولاً");
        return;
      }

      if (!password.trim()) {
        showMessage("تنبيه", "يرجى إدخال كلمة المرور");
        return;
      }

      if (password !== confirmPassword) {
        showMessage("تنبيه", "كلمات المرور غير متطابقة");
        return;
      }

      setLoading(true);

      const appUuid = await getAppUuid();

      const response = await fetch(`${API_BASE_URL}/Patient/register-device`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          appUuid,
          nickname: nickname.trim(),
          avatar: selectedAvatarId.toString(),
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
      await AsyncStorage.setItem(
        "patientAvatarId",
        data.avatar || selectedAvatarId.toString(),
      );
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

  const selectedAvatar = avatars.find((item) => item.id === selectedAvatarId);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.bgShapeOne} />
      <View style={styles.bgShapeTwo} />
      <View style={styles.bgShapeThree} />

      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.8}>
          <Text style={styles.backText}>↩ العودة</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={styles.topAccent} />

        <View style={styles.headerSection}>
          <Text style={styles.badge}>بصمتك الخاصة</Text>

          <Text style={styles.subtitle}>
            أدخل اسمًا مستعارًا واختر صورة رمزية وكلمة مرور للدخول
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.label}>الاسم المستعار</Text>

          <TextInput
            value={nickname}
            onChangeText={setNickname}
            placeholder="اكتب الاسم المستعار هنا"
            placeholderTextColor="#8C84A1"
            style={styles.input}
            textAlign="right"
          />
          <Text style={styles.warningText}>
            حفاظاً على خصوصيتك، يرجى عدم استخدام اسمك الحقيقي أو اسم العائلة
            واختيار اسم مستعار فقط.
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.label}>اختر صورة رمزية</Text>

          {selectedAvatar && (
            <View style={styles.selectedPreviewBox}>
              <View style={styles.selectedGlow} />

              <Image
                source={selectedAvatar.source}
                style={styles.selectedPreviewImage}
              />

              <Text style={styles.selectedPreviewText}>الصورة المختارة</Text>
            </View>
          )}

          <View style={styles.avatarGrid}>
            {previewAvatars.map((avatar) => {
              const isSelected = selectedAvatarId === avatar.id;

              return (
                <Pressable
                  key={avatar.id}
                  style={[
                    styles.avatarItem,
                    isSelected && styles.avatarItemSelected,
                  ]}
                  onPress={() => setSelectedAvatarId(avatar.id)}
                >
                  <Image source={avatar.source} style={styles.avatarImage} />
                </Pressable>
              );
            })}

            <Pressable
              style={[styles.avatarItem, styles.moreCard]}
              onPress={() => router.push("/patient/more-avatars" as any)}
            >
              <Text style={styles.moreText}>اختيار المزيد</Text>
            </Pressable>
          </View>
        </View>
        <Text style={styles.passwordRules}>
          يجب أن تحتوي كلمة المرور على حرف كبير (A-Z) وحرف صغير (a-z) ورقم واحد
          على الأقل.
        </Text>

        <View style={styles.sectionCard}>
          <Text style={styles.label}>كلمة المرور</Text>

          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="أدخل كلمة المرور"
            placeholderTextColor="#8C84A1"
            secureTextEntry
            style={styles.input}
            textAlign="right"
          />

          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="تأكيد كلمة المرور"
            placeholderTextColor="#8C84A1"
            secureTextEntry
            style={styles.input}
            textAlign="right"
          />
        </View>

        <View style={styles.buttonWrapper}>
          <AppButton
            title={loading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
            onPress={handleContinue}
          />
        </View>
      </View>
      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        buttonText="حسنًا"
        onClose={() => setAlertVisible(false)}
      />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    paddingHorizontal: 22,
    paddingVertical: 28,
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
  },

  bgShapeOne: {
    position: "absolute",
    top: 60,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#EBDDFE",
    opacity: 0.9,
  },

  bgShapeTwo: {
    position: "absolute",
    bottom: 100,
    left: -55,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#F4EAFF",
    opacity: 1,
  },

  bgShapeThree: {
    position: "absolute",
    top: 320,
    left: 38,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#F3E8FF",
    opacity: 0.8,
  },

  headerBar: {
    position: "absolute",
    top: 18,
    right: 22,
    zIndex: 20,
  },

  backText: {
    fontSize: 14,
    color: "#7C3AED",
    fontWeight: "800",
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 34,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 24,
    borderWidth: 1.2,
    borderColor: "rgba(168, 85, 247, 0.14)",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
    overflow: "hidden",
    width: "100%",
    maxWidth: 1000,
    alignSelf: "center",
  },

  topAccent: {
    position: "absolute",
    top: 0,
    right: 0,
    left: 0,
    height: 7,
    backgroundColor: "#7C3AED",
  },

  headerSection: {
    alignItems: "center",
    marginBottom: 22,
  },

  badge: {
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
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#6B5A8E",
    textAlign: "center",
    lineHeight: 25,
    paddingHorizontal: 6,
  },

  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E9DDFC",
    borderRadius: 24,
    padding: 16,
    marginBottom: 18,
  },

  label: {
    fontSize: 15,
    color: "#2E1065",
    marginBottom: 10,
    textAlign: "right",
    fontWeight: "700",
  },

  input: {
    backgroundColor: "#FCFAFF",
    borderWidth: 1,
    borderColor: "#E9DDFC",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: "#1F1147",
    marginBottom: 12,
  },

  generateButton: {
    backgroundColor: "#F4EAFF",
    borderWidth: 1,
    borderColor: "#E9DDFC",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },

  generateButtonText: {
    color: "#7C3AED",
    fontSize: 15,
    fontWeight: "800",
  },

  selectedPreviewBox: {
    backgroundColor: "#FCFAFF",
    borderWidth: 1,
    borderColor: "#E9DDFC",
    borderRadius: 22,
    padding: 14,
    marginBottom: 16,
    alignItems: "center",
    overflow: "hidden",
  },

  selectedGlow: {
    position: "absolute",
    top: 10,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#EFDFFF",
    opacity: 0.6,
  },

  selectedPreviewImage: {
    width: 88,
    height: 88,
    borderRadius: 44,
    marginBottom: 8,
  },

  selectedPreviewText: {
    fontSize: 14,
    color: "#6B5A8E",
    fontWeight: "700",
  },

  avatarGrid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  avatarItem: {
    width: "31%",
    aspectRatio: 1,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E9DDFC",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    padding: 6,
    marginBottom: 12,
  },

  avatarItemSelected: {
    borderColor: "#7C3AED",
    backgroundColor: "#F3EDFC",
    borderWidth: 2,
    shadowColor: "#7C3AED",
    shadowOpacity: 0.14,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 18,
    resizeMode: "cover",
  },

  moreCard: {
    width: "31%",
    aspectRatio: 1,
    backgroundColor: "#F7F2FD",
    justifyContent: "center",
    alignItems: "center",
  },

  moreText: {
    textAlign: "center",
    color: "#7C3AED",
    fontSize: 15,
    fontWeight: "800",
  },

  buttonWrapper: {
    marginTop: 4,
  },
  warningText: {
    color: "#3730A3",
    backgroundColor: "#EEF2FF",
    borderWidth: 1,
    borderColor: "#C7D2FE",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    textAlign: "right",
    fontSize: 13,
    lineHeight: 20,
  },
  passwordRules: {
    backgroundColor: "#EEF2FF",
    borderWidth: 1,
    borderColor: "#C7D2FE",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    color: "#3730A3",
    fontSize: 13,
    textAlign: "right",
    lineHeight: 20,
  },
});
