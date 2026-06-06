import API_BASE_URL from "@/services/apiService";
import {
  getDoctorById
} from "@/services/doctor";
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
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={24} color="#111827" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => router.push("/doctor/settings" as any)}
          >
            <Ionicons name="settings-outline" size={24} color="#111827" />
          </TouchableOpacity>
        </View>

        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.welcomeText}>
              مرحباً د. {doctor?.fullNameAr || "محمد"}
            </Text>
            <Text style={styles.specialtyText}>
              {doctor?.specialty || "أخصائي علاج نفسي"}
            </Text>
          </View>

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
        </View>

        <TouchableOpacity
          style={styles.safeSpaceCard}
          activeOpacity={0.9}
          onPress={() => router.push("/doctor/doctor_safe-space" as any)}
        >
          <View style={styles.safeTextBox}>
            <Text style={styles.safeTitle}>المساحة الآمنة</Text>
            <Text style={styles.safeDesc}>
              الدخول إلى الشات، الجلسات الفردية والجماعية ضمن بيئة آمنة
            </Text>

            <View style={styles.safeButton}>
              <Ionicons name="chevron-back" size={18} color="#5B5CF0" />
              <Text style={styles.safeButtonText}>دخول الآن</Text>
            </View>
          </View>

          <View style={styles.shieldBox}>
            <Ionicons name="shield-checkmark" size={72} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        <View style={styles.statsRow}>
          <TouchableOpacity
            style={styles.statCard}
            onPress={() => router.push("/doctor/patients")}
          >
            <View style={[styles.statIconBox, styles.greenBox]}>
              <Ionicons name="people" size={26} color="#10B981" />
            </View>

            <Text style={styles.statTitle}>المرضى</Text>
            <Text style={styles.statSub}>يتابعون معك حالياً</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.statCard}
            onPress={() => router.push("/doctor/doctor_courses" as any)}
          >
            <View style={[styles.statIconBox, styles.purpleBox]}>
              <Ionicons name="school" size={26} color="#5B5CF0" />
            </View>

            <Text style={styles.statTitle}>الدورات</Text>
            <Text style={styles.statSub}>دورات منشورة</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.statCard}
            onPress={() =>
              router.push({
                pathname: "/doctor/published-plans" as any,
                params: { doctorId: currentDoctorId },
              })
            }
          >
            <View style={[styles.statIconBox, styles.orangeBox]}>
              <Ionicons name="bulb" size={26} color="#F59E0B" />
            </View>

            <Text style={styles.statTitle}>الخطط العلاجية</Text>
            <Text style={styles.statSub}>خطط منشورة</Text>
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
          <Ionicons name="chevron-back" size={24} color="#64748B" />

          <View style={styles.listTextBox}>
            <Text style={styles.listTitle}>طلباتي</Text>
            <Text style={styles.listSub}>عرض جميع طلباتي وحالتها</Text>
          </View>

          <View style={styles.listIconPurple}>
            <Ionicons name="mail" size={28} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.listCard}
          activeOpacity={0.9}
          onPress={() => router.push("/doctor/pending-requests")}
        >
          <Ionicons name="chevron-back" size={24} color="#64748B" />

          <View style={styles.listTextBox}>
            <Text style={styles.listTitle}>طلبات قيد المراجعة</Text>
            <Text style={styles.listSub}>مراجعة الطلبات الجديدة</Text>
          </View>

          <View style={styles.listIconOrange}>
            <Ionicons name="document-text" size={28} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.patientsWideCard}
          activeOpacity={0.9}
          onPress={() => router.push("/doctor/patients")}
        >
          <View style={styles.patientIllustration}>
            <Ionicons name="people-circle" size={92} color="#10B981" />
          </View>

          <View style={styles.patientsInfo}>
            <View style={styles.patientSmallIcon}>
              <Ionicons name="people" size={24} color="#10B981" />
            </View>

            <Text style={styles.patientsTitle}>المرضى</Text>
            <Text style={styles.patientsDesc}>
              {patientsCount} مريضاً يتابعون معك حالياً
            </Text>

            <View style={styles.patientsButton}>
              <Ionicons name="chevron-back" size={17} color="#059669" />
              <Text style={styles.patientsButtonText}>عرض جميع المرضى</Text>
            </View>
          </View>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFF",
    paddingHorizontal: 18,
    paddingTop: 34,
  },
  topActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },
  iconButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#64748B",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  notificationDot: {
    position: "absolute",
    top: 9,
    right: 10,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#635BFF",
  },
  header: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  headerText: {
    flex: 1,
    alignItems: "flex-end",
    marginRight: 16,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: "900",
    color: "#1E1B4B",
    textAlign: "right",
  },
  specialtyText: {
    fontSize: 17,
    color: "#64748B",
    marginTop: 8,
    textAlign: "right",
  },
  avatarWrapper: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "#EEF2FF",
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
  },
  onlineDot: {
    position: "absolute",
    bottom: 8,
    right: 5,
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: "#34D399",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  safeSpaceCard: {
    minHeight: 184,
    backgroundColor: "#6D5DF6",
    borderRadius: 26,
    padding: 22,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  safeTextBox: {
    flex: 1,
    alignItems: "flex-end",
  },
  safeTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "900",
    textAlign: "right",
  },
  safeDesc: {
    color: "#F3F4FF",
    fontSize: 15,
    lineHeight: 26,
    textAlign: "right",
    marginTop: 10,
  },
  safeButton: {
    marginTop: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 18,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
  },
  safeButtonText: {
    color: "#5B5CF0",
    fontSize: 15,
    fontWeight: "800",
  },
  shieldBox: {
    width: 106,
    height: 106,
    borderRadius: 32,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  statsRow: {
    flexDirection: "row-reverse",
    gap: 10,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    minHeight: 120,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EEF2F7",
    shadowColor: "#64748B",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  statIconBox: {
    width: 48,
    height: 48,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  greenBox: {
    backgroundColor: "#DFF7EF",
  },
  purpleBox: {
    backgroundColor: "#EEF2FF",
  },
  orangeBox: {
    backgroundColor: "#FEF3C7",
  },
  statTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: "#111827",
    marginTop: 4,
    textAlign: "center",
  },
  statSub: {
    fontSize: 11,
    color: "#94A3B8",
    marginTop: 6,
    textAlign: "center",
  },
  sectionHeader: {
    alignItems: "flex-end",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: "900",
    color: "#1E1B4B",
    textAlign: "right",
  },
  sectionLine: {
    width: 36,
    height: 3,
    borderRadius: 3,
    backgroundColor: "#5B5CF0",
    marginTop: 6,
  },
  listCard: {
    minHeight: 86,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    paddingHorizontal: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EEF2F7",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#64748B",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  listTextBox: {
    flex: 1,
    alignItems: "flex-end",
    marginHorizontal: 14,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#111827",
    textAlign: "right",
  },
  listSub: {
    fontSize: 13,
    color: "#94A3B8",
    marginTop: 5,
    textAlign: "right",
  },
  listIconPurple: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: "#6D5DF6",
    alignItems: "center",
    justifyContent: "center",
  },
  listIconOrange: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: "#F59E0B",
    alignItems: "center",
    justifyContent: "center",
  },
  patientsWideCard: {
    marginTop: 12,
    minHeight: 170,
    backgroundColor: "#ECFDF5",
    borderRadius: 28,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#D1FAE5",
  },
  patientIllustration: {
    width: 120,
    alignItems: "center",
    justifyContent: "center",
  },
  patientsInfo: {
    flex: 1,
    alignItems: "flex-end",
  },
  patientSmallIcon: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#DFF7EF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  patientsTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#111827",
    textAlign: "right",
  },
  patientsDesc: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 8,
    textAlign: "right",
  },
  patientsButton: {
    marginTop: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 18,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
  },
  patientsButtonText: {
    color: "#059669",
    fontSize: 14,
    fontWeight: "900",
  },
});
