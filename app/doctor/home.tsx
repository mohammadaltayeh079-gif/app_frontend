import API_BASE_URL from "@/services/apiService";
import { getDoctorById } from "@/services/doctor";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DoctorHomeScreen() {
  const params = useLocalSearchParams<{ doctorId?: string }>();

  const [doctor, setDoctor] = useState<any>(null);
  const [currentDoctorId, setCurrentDoctorId] = useState<string | null>(null);
  const [patientsCount, setPatientsCount] = useState(0);

  const getImageUrl = (path?: string) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `${API_BASE_URL.replace("/api", "")}${path}`;
  };

  const loadPatientsCount = async (doctorId: string) => {
    try {
      const token =
        (await AsyncStorage.getItem("doctorToken")) ||
        (await AsyncStorage.getItem("token"));

      const headers = {
        Authorization: `Bearer ${token}`,
        "ngrok-skip-browser-warning": "true",
      };

      const [courseRes, planRes, sessionRes, chatRes] = await Promise.all([
        fetch(`${API_BASE_URL}/Doctor/${doctorId}/course-patients`, {
          headers,
        }),
        fetch(`${API_BASE_URL}/Doctor/${doctorId}/plan-patients`, { headers }),
        fetch(`${API_BASE_URL}/Doctor/${doctorId}/session-patients`, {
          headers,
        }),
        fetch(`${API_BASE_URL}/Chat/doctor/${doctorId}`, {
          headers: { "ngrok-skip-browser-warning": "true" },
        }),
      ]);

      const coursePatients = courseRes.ok ? await courseRes.json() : [];
      const planPatients = planRes.ok ? await planRes.json() : [];
      const sessionPatients = sessionRes.ok ? await sessionRes.json() : [];
      const chatPatients = chatRes.ok ? await chatRes.json() : [];

      const uniquePatientIds = new Set([
        ...coursePatients.map((x: any) => x.patientId || x.PatientId),
        ...planPatients.map((x: any) => x.patientId || x.PatientId),
        ...sessionPatients.map((x: any) => x.patientId || x.PatientId),
        ...chatPatients.map((x: any) => x.patientId || x.PatientId),
      ]);

      setPatientsCount(uniquePatientIds.size);
    } catch (error) {
      console.log("LOAD PATIENTS COUNT ERROR:", error);
      setPatientsCount(0);
    }
  };

  useEffect(() => {
    const loadDoctor = async () => {
      const finalDoctorId =
        params.doctorId || (await AsyncStorage.getItem("doctorId"));

      if (!finalDoctorId) return;

      setCurrentDoctorId(String(finalDoctorId));

      const data = await getDoctorById(Number(finalDoctorId));
      setDoctor(data);

      await loadPatientsCount(String(finalDoctorId));
    };

    loadDoctor();
  }, [params.doctorId]);

  const profileImageUrl = getImageUrl(
    doctor?.profileImage || doctor?.ProfileImage || doctor?.profile_image,
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.topActions}>
          <TouchableOpacity
            style={styles.circleButton}
            onPress={() => router.push("/notifications" as any)}
          >
            <Ionicons name="notifications-outline" size={22} color="#111827" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.circleButton}
            onPress={() => router.push("/doctor/settings" as any)}
          >
            <Ionicons name="settings-outline" size={22} color="#111827" />
          </TouchableOpacity>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroCircleOne} />
          <View style={styles.heroCircleTwo} />

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => router.push("/doctor/profile")}
          >
            <View style={styles.avatarWrapper}>
              <Image
                source={
                  profileImageUrl
                    ? { uri: profileImageUrl }
                    : require("../../assets/images/doctor_photo.png")
                }
                style={styles.avatar}
              />
              <View style={styles.onlineDot} />
            </View>
          </TouchableOpacity>

          <View style={styles.heroText}>
            <Text style={styles.helloText}>مرحباً بك</Text>
            <Text style={styles.doctorName}>
              د. {doctor?.fullNameAr || "محمد"}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.safeSpaceCard}
          activeOpacity={0.9}
          onPress={() => router.push("/doctor/doctor_safe-space" as any)}
        >
          <View style={styles.safeContent}>
            <Text style={styles.safeTitle}>المساحة الآمنة</Text>
            <Text style={styles.safeDesc}>
              إدارة جلساتك ومحادثاتك مع المرضى في بيئة آمنة وسرية
            </Text>

            <View style={styles.whiteButton}>
              <Ionicons name="chevron-back" size={16} color={PURPLE} />
              <Text style={styles.whiteButtonText}>دخول الآن</Text>
            </View>
          </View>

          <View style={styles.safeIconBox}>
            <Ionicons name="shield-checkmark" size={48} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        <View style={styles.quickGrid}>
          <TouchableOpacity
            style={styles.quickCard}
            activeOpacity={0.9}
            onPress={() => router.push("/doctor/patients")}
          >
            <View style={styles.quickIcon}>
              <Ionicons name="people" size={25} color={PURPLE} />
            </View>
            <Text style={styles.quickTitle}>المرضى</Text>
            <Text style={styles.quickSub}>إدارة ومتابعة المرضى</Text>
            <View style={styles.smallArrow}>
              <Ionicons name="chevron-back" size={15} color={PURPLE} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCard}
            activeOpacity={0.9}
            onPress={() => router.push("/doctor/doctor_courses" as any)}
          >
            <View style={styles.quickIcon}>
              <Ionicons name="school" size={25} color={PURPLE} />
            </View>
            <Text style={styles.quickTitle}>الدورات</Text>
            <Text style={styles.quickSub}>إنشاء وإدارة الدورات</Text>
            <View style={styles.smallArrow}>
              <Ionicons name="chevron-back" size={15} color={PURPLE} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCard}
            activeOpacity={0.9}
            onPress={() =>
              router.push({
                pathname: "/doctor/published-plans" as any,
                params: { doctorId: currentDoctorId },
              })
            }
          >
            <View style={styles.quickIcon}>
              <Ionicons name="clipboard" size={25} color={PURPLE} />
            </View>
            <Text style={styles.quickTitle}>الخطط العلاجية</Text>
            <Text style={styles.quickSub}>إنشاء ومتابعة الخطط</Text>
            <View style={styles.smallArrow}>
              <Ionicons name="chevron-back" size={15} color={PURPLE} />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>إدارة المحتوى</Text>
          <View style={styles.sectionLine} />
        </View>

        <TouchableOpacity
          style={styles.listCard}
          activeOpacity={0.9}
          onPress={() =>
            router.push({
              pathname: "/doctor/my-requests",
              params: { doctorId: currentDoctorId },
            })
          }
        >
          <View style={styles.listIcon}>
            <Ionicons name="mail" size={25} color={PURPLE} />
          </View>

          <View style={styles.listTextBox}>
            <Text style={styles.listTitle}>طلباتي</Text>
            <Text style={styles.listSub}>
              عرض وإدارة جميع الطلبات الخاصة بك
            </Text>
          </View>

          <Ionicons name="chevron-back" size={22} color={PURPLE} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.listCard}
          activeOpacity={0.9}
          onPress={() => router.push("/doctor/pending-requests")}
        >
          <View style={styles.listIconSoft}>
            <Ionicons name="time" size={25} color={PURPLE} />
          </View>

          <View style={styles.listTextBox}>
            <Text style={styles.listTitle}>طلبات قيد المراجعة</Text>
            <Text style={styles.listSub}>متابعة الطلبات التي لم تعتمد بعد</Text>
          </View>

          <Ionicons name="chevron-back" size={22} color={PURPLE} />
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const rtlText = {
  textAlign: "right" as const,
  writingDirection: "rtl" as const,
};
const PURPLE = "#6D5DF6";
const SOFT_PURPLE = "#F4F2FF";
const TEXT = "#111827";
const MUTED = "#6B7280";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 24,
  },

  topActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    marginTop: 18,
  },

  circleButton: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: PURPLE,
    shadowOpacity: 0.11,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
    borderWidth: 1,
    borderColor: "#F0EEFF",
  },

  notificationDot: {
    position: "absolute",
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PURPLE,
  },

  heroCard: {
    minHeight: 140,
    borderRadius: 28,
    backgroundColor: "#FBFAFF",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#F0EEFF",
  },

  heroCircleOne: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "#F1EEFF",
    top: -65,
    left: -55,
  },

  heroCircleTwo: {
    position: "absolute",
    width: 135,
    height: 135,
    borderRadius: 68,
    backgroundColor: "#F7F5FF",
    bottom: -45,
    right: -40,
  },

  avatarWrapper: {
    width: 50,
    height: 50,
    borderRadius: 41,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "#FFFFFF",
    shadowColor: PURPLE,
    shadowOpacity: 0.16,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 7 },
    elevation: 6,
  },

  avatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
  },

  onlineDot: {
    position: "absolute",
    bottom: 6,
    right: 3,
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: PURPLE,
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  heroText: {
    alignItems: "center",
    marginTop: 10,
  },

  helloText: {
    fontSize: 15,
    color: PURPLE,
    fontWeight: "800",
    marginBottom: 2,
    ...rtlText,
  },

  doctorName: {
    fontSize: 24,
    fontWeight: "900",
    color: TEXT,
    ...rtlText,
  },

  specialtyText: {
    fontSize: 14,
    color: MUTED,
    marginTop: 5,
    ...rtlText,
  },

  heroInfoRow: {
    marginTop: 10,
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: "#F0EEFF",
  },

  heroInfoItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 5,
  },

  heroInfoText: {
    fontSize: 12,
    color: "#374151",
    fontWeight: "800",
    ...rtlText,
  },

  heroDivider: {
    width: 1,
    height: 16,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 10,
  },

  safeSpaceCard: {
    minHeight: 145,
    borderRadius: 26,
    padding: 18,
    backgroundColor: PURPLE,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
    shadowColor: PURPLE,
    shadowOpacity: 0.23,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 7,
  },

  safeIconBox: {
    width: 82,
    height: 82,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  safeContent: {
    flex: 1,
    alignItems: "flex-start",
  },

  safeTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    ...rtlText,
  },

  safeDesc: {
    color: "#F7F5FF",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 7,
  },

  whiteButton: {
    marginTop: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    paddingVertical: 8,
    paddingHorizontal: 15,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 5,
  },

  whiteButtonText: {
    color: PURPLE,
    fontSize: 13,
    fontWeight: "900",
    ...rtlText,
  },

  quickGrid: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  quickCard: {
    width: "31.5%",
    minHeight: 118,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#F0EEFF",
    shadowColor: PURPLE,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },

  quickIcon: {
    width: 49,
    height: 49,
    borderRadius: 20,
    backgroundColor: SOFT_PURPLE,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 7,
  },

  quickTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: TEXT,
    ...rtlText,
  },

  quickSub: {
    fontSize: 10,
    color: MUTED,
    lineHeight: 15,
    marginTop: 4,
    ...rtlText,
  },

  smallArrow: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: SOFT_PURPLE,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 7,
  },

  sectionHeader: {
    alignItems: "flex-start",
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: TEXT,
    ...rtlText,
  },

  sectionLine: {
    width: 38,
    height: 3,
    borderRadius: 3,
    backgroundColor: PURPLE,
    marginTop: 5,
  },

  listCard: {
    minHeight: 78,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    paddingHorizontal: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#F0EEFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: PURPLE,
    shadowOpacity: 0.07,
    shadowRadius: 11,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },

  listTextBox: {
    flex: 1,
    alignItems: "flex-start",
    marginHorizontal: 12,
  },

  listTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: TEXT,
    ...rtlText,
  },

  listSub: {
    fontSize: 12,
    color: MUTED,
    marginTop: 4,
    ...rtlText,
  },

  listIcon: {
    width: 50,
    height: 50,
    borderRadius: 19,
    backgroundColor: SOFT_PURPLE,
    alignItems: "center",
    justifyContent: "center",
  },

  listIconSoft: {
    width: 50,
    height: 50,
    borderRadius: 19,
    backgroundColor: SOFT_PURPLE,
    alignItems: "center",
    justifyContent: "center",
  },

  patientsVisual: {
    width: 112,
    height: 112,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  bigPatientCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: PURPLE,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: PURPLE,
    shadowOpacity: 0.22,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 7 },
    elevation: 5,
  },

  miniAvatar: {
    position: "absolute",
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: SOFT_PURPLE,
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  avatarOne: {
    top: 4,
    right: 22,
  },

  avatarTwo: {
    left: 4,
    top: 45,
  },

  avatarThree: {
    bottom: 4,
    right: 15,
  },

  patientsInfo: {
    flex: 1,
    alignItems: "flex-end",
  },

  patientsTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: TEXT,
    ...rtlText,
  },

  patientsNumber: {
    fontSize: 34,
    fontWeight: "900",
    color: PURPLE,
    marginTop: 5,
    ...rtlText,
  },

  patientsDesc: {
    fontSize: 12.5,
    color: MUTED,
    lineHeight: 20,
    marginTop: 2,
    ...rtlText,
  },

  patientsButton: {
    marginTop: 11,
    backgroundColor: PURPLE,
    borderRadius: 22,
    paddingVertical: 9,
    paddingHorizontal: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 5,
  },

  patientsButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
    ...rtlText,
  },
});
