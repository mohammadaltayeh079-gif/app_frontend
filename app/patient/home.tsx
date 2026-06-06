import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { avatars } from "../../constants/avatars";
import { Colors } from "../../constants/colors";

export default function HomeScreen() {
  const [nickname, setNickname] = useState("مستخدم");
  const [avatarId, setAvatarId] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      const loadPatientData = async () => {
        try {
          const storedNickname = await AsyncStorage.getItem("patientNickname");
          const storedAvatarId = await AsyncStorage.getItem("patientAvatarId");

          setNickname(storedNickname || "مستخدم");
          setAvatarId(storedAvatarId ? Number(storedAvatarId) : null);
        } catch (error) {
          console.log("HOME LOAD ERROR:", error);
        }
      };

      loadPatientData();
    }, []),
  );

  const selectedAvatar = avatars.find((item) => item.id === avatarId) ?? null;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.avatarButton}
          onPress={() => router.push("/patient/profile" as any)}
          activeOpacity={0.85}
        >
          {selectedAvatar ? (
            <Image source={selectedAvatar.source} style={styles.avatarImage} />
          ) : (
            <Text style={styles.avatarFallback}>👤</Text>
          )}
        </TouchableOpacity>

        <View style={styles.headerTextBox}>
          <Text style={styles.title}>مرحبًا، {nickname}</Text>
          <Text style={styles.subtitle}>كيف تشعر اليوم؟</Text>
        </View>

        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => router.push("/patient/settings" as any)}
          activeOpacity={0.85}
        >
          <Ionicons
            name="settings-outline"
            size={24}
            color={Colors.light.primary}
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => router.push("/patient/safe-space" as any)}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={[Colors.light.primary, Colors.light.primaryDark]}
          style={styles.safeCard}
        >
          <Text style={styles.safeTitle}>المساحة الآمنة</Text>
          <Text style={styles.safeDesc}>
            تحدث بحرية وبدون أي حكم، نحن هنا لنستمع لك
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>استكشف</Text>

      <View style={styles.grid}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/patient/my-sessions" as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.cardTitle}>جلساتي</Text>
          <Text style={styles.cardDesc}>متابعة الجلسات والمواعيد</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/patient/courses" as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.cardTitle}>دورات</Text>
          <Text style={styles.cardDesc}>محتوى تدريبي وتوعوي</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/patient/treatment_plans" as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.cardTitle}>خطط علاجية</Text>
          <Text style={styles.cardDesc}>
            باقات علاجية متكاملة تناسب احتياجك
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/patient/exercises" as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.cardTitle}>تمارين نفسية</Text>
          <Text style={styles.cardDesc}>
            تمارين تساعد على الاسترخاء والتنظيم
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/patient/ai-chat" as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.cardTitle}>انيس</Text>
          <Text style={styles.cardDesc}>AI Chat</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        <TouchableOpacity
          style={[styles.card, styles.fullWidthCard]}
          onPress={() => router.push("/patient/choose-doctor" as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.cardTitle}>اختيار دكتور</Text>
          <Text style={styles.cardDesc}>
            تصفح المعالجين واختر الطبيب الأنسب لاحتياجك
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: Colors.light.background,
    flexGrow: 1,
  },
  headerRow: {
    marginTop: 26,
    marginBottom: 22,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 14,
  },
  avatarButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#F3EDFC",
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  avatarFallback: {
    fontSize: 28,
  },
  headerTextBox: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: Colors.light.text,
    textAlign: "right",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 15,
    color: Colors.light.subtext,
    textAlign: "right",
  },
  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F3EDFC",
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: "center",
    justifyContent: "center",
  },
  safeCard: {
    borderRadius: 26,
    padding: 24,
    marginBottom: 30,
  },
  safeTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 6,
    textAlign: "right",
  },
  safeDesc: {
    color: "#F5EEFF",
    fontSize: 14,
    lineHeight: 22,
    textAlign: "right",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 14,
    textAlign: "right",
  },
  grid: {
    flexDirection: "row-reverse",
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  fullWidthCard: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: Colors.light.text,
    marginBottom: 4,
    textAlign: "right",
  },
  cardDesc: {
    fontSize: 13,
    color: Colors.light.subtext,
    textAlign: "right",
    lineHeight: 20,
  },
});
