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

  const cards = [
    {
      title: "جلساتي",
      desc: "متابعة الجلسات والمواعيد",
      icon: "calendar-outline",
      route: "/patient/my-sessions",
    },
    {
      title: "دورات",
      desc: "محتوى تدريبي وتوعوي",
      icon: "school-outline",
      route: "/patient/courses",
    },
    {
      title: "خطط علاجية",
      desc: "باقات علاجية تناسب احتياجك",
      icon: "clipboard-outline",
      route: "/patient/treatment_plans",
    },
    {
      title: "تمارين نفسية",
      desc: "تمارين للاسترخاء والتنظيم",
      icon: "leaf-outline",
      route: "/patient/exercises",
    },
    {
      title: "انيس",
      desc: "محادثة ذكية للدعم",
      icon: "chatbubble-ellipses-outline",
      route: "/patient/ai-chat",
    },
    {
      title: "اختيار دكتور",
      desc: "تصفح المعالجين واختر الأنسب",
      icon: "medical-outline",
      route: "/patient/choose-doctor",
    },
  ];

  return (
    <LinearGradient
      colors={["#FFFFFF", "#F8F3FF", "#F1E8FF"]}
      style={styles.screen}
    >
      <View style={styles.topCircle} />
      <View style={styles.sideCircle} />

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
              <Image
                source={selectedAvatar.source}
                style={styles.avatarImage}
              />
            ) : (
              <Ionicons name="person" size={30} color="#9B7AE5" />
            )}
          </TouchableOpacity>

          <View style={styles.headerTextBox}>
            <Text style={styles.title}>مرحباً، {nickname}</Text>
            <Text style={styles.subtitle}>كيف تشعر اليوم؟</Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.settingsButton}
              onPress={() => router.push("/notifications" as any)}
              activeOpacity={0.85}
            >
              <Ionicons
                name="notifications-outline"
                size={24}
                color="#7B5CD6"
              />
              <View style={styles.notificationDot} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.settingsButton}
              onPress={() => router.push("/patient/settings" as any)}
              activeOpacity={0.85}
            >
              <Ionicons name="settings-outline" size={24} color="#7B5CD6" />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => router.push("/patient/safe-space" as any)}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={["#9B7AE5", "#7B5CD6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.safeCard}
          >
            <View style={styles.safeIconBox}>
              <Ionicons
                name="shield-checkmark-outline"
                size={34}
                color="#FFFFFF"
              />
            </View>

            <View style={styles.safeTextBox}>
              <Text style={styles.safeTitle}>المساحة الآمنة</Text>
              <Text style={styles.safeDesc}>
                تحدث بحرية وبدون أي حكم، نحن هنا لنستمع لك
              </Text>
            </View>

            <View style={styles.safeDecor} />
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>استكشف</Text>
          <View style={styles.sectionLine} />
        </View>

        <View style={styles.grid}>
          {cards.map((card, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              onPress={() => router.push(card.route as any)}
              activeOpacity={0.85}
            >
              <View style={styles.cardInner}>
                <View style={styles.cardIconBox}>
                  <Ionicons name={card.icon as any} size={25} color="#7B5CD6" />
                </View>

                <Text style={styles.cardTitle}>{card.title}</Text>
                <Text style={styles.cardDesc} numberOfLines={3}>
                  {card.desc}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const rtlText = {
  textAlign: "right" as const,
  writingDirection: "rtl" as const,
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  container: {
    paddingHorizontal: 22,
    paddingTop: 50,
    paddingBottom: 34,
  },

  topCircle: {
    position: "absolute",
    top: -90,
    right: -80,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#E6D8FF",
    opacity: 0.65,
  },

  sideCircle: {
    position: "absolute",
    top: 245,
    left: -70,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "#F0E6FF",
    opacity: 0.9,
  },

  headerRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: 22,
    gap: 12,
  },

  avatarButton: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#F0E6FF",
    borderWidth: 2,
    borderColor: "#CDBCF5",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  avatarImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  headerTextBox: {
    flex: 1,
    alignItems: "flex-end",
  },

  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#2D0B64",
    ...rtlText,
  },

  subtitle: {
    marginTop: 4,
    fontSize: 15,
    color: "#4B5563",
    ...rtlText,
  },

  settingsButton: {
    width: 52,
    height: 52,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  notificationDot: {
    position: "absolute",
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#7B5CD6",
  },

  safeCard: {
    height: 132,
    borderRadius: 28,
    padding: 18,
    marginBottom: 24,
    overflow: "hidden",
    flexDirection: "row-reverse",
    alignItems: "center",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.2,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 7,
  },

  safeIconBox: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 14,
  },

  safeTextBox: {
    flex: 1,
    alignItems: "flex-end",
  },

  safeTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 7,
    ...rtlText,
  },

  safeDesc: {
    color: "#F5EEFF",
    fontSize: 14,
    lineHeight: 22,
    ...rtlText,
  },

  safeDecor: {
    position: "absolute",
    bottom: -45,
    left: -35,
    width: 150,
    height: 100,
    borderRadius: 75,
    backgroundColor: "rgba(255,255,255,0.13)",
  },

  sectionHeader: {
    alignItems: "flex-end",
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#2D0B64",
    ...rtlText,
  },

  sectionLine: {
    width: 52,
    height: 3,
    borderRadius: 10,
    backgroundColor: "#9B7AE5",
    marginTop: 7,
  },

  grid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },

  card: {
    width: "48%",
    height: 100,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 14,
    borderWidth: 1,
    borderColor: "#EFE3FF",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
    minHeight: 145,
    direction: "rtl",
    alignItems: "flex-start",
  },

  cardIconBox: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: "#F0E6FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    alignSelf: "flex-start",
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#2D0B64",
    marginBottom: 5,
    width: "100%",
    textAlign: "left",
    writingDirection: "rtl",
  },

  cardDesc: {
    fontSize: 12.5,
    color: "#4B5563",
    lineHeight: 18,
    width: "100%",
    textAlign: "left",
    writingDirection: "rtl",
  },
  cardInner: {
    width: "100%",
    alignItems: "flex-end",
  },
});
