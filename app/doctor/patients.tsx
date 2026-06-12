import API_BASE_URL from "@/services/apiService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

type PatientItem = {
  patientId: number;
  patientName: string;
  avatar: string;
  connectionType: string;
  itemTitle: string;
  createdAt: string;
};

type GroupedPatient = {
  patientId: number;
  patientName: string;
  avatar: string;
  subscriptions: PatientItem[];
};

export default function DoctorPatientsScreen() {
  const [patients, setPatients] = useState<PatientItem[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<number | null>(
    null,
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);

      const doctorId = await AsyncStorage.getItem("doctorId");
      const token =
        (await AsyncStorage.getItem("doctorToken")) ||
        (await AsyncStorage.getItem("token"));

      if (!doctorId || !token) {
        console.log("DoctorId or Token missing");
        return;
      }

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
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
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        }),
      ]);

      const coursePatients = courseRes.ok ? await courseRes.json() : [];
      const planPatients = planRes.ok ? await planRes.json() : [];
      const sessionPatients = sessionRes.ok ? await sessionRes.json() : [];
      const chatPatients = chatRes.ok ? await chatRes.json() : [];
      const normalizedChatPatients = chatPatients.map((x: any) => ({
        patientId: x.patientId ?? x.PatientId,
        patientName: x.patientName ?? x.PatientName ?? "مريض",
        avatar: "",
        connectionType: "Session",
        itemTitle: "حجز جلسة فردية",
        createdAt: x.lastMessageAt ?? x.LastMessageAt,
      }));
      console.log("CHAT PATIENTS:", chatPatients);

      setPatients([
        ...coursePatients,
        ...planPatients,
        ...sessionPatients,
        ...normalizedChatPatients,
      ]);
    } catch (error) {
      console.log("ERROR LOADING PATIENTS:", error);
    } finally {
      setLoading(false);
    }
  };

  const groupedPatients: GroupedPatient[] = Object.values(
    patients.reduce((acc: any, item) => {
      const id = item.patientId;

      if (!acc[id]) {
        acc[id] = {
          patientId: item.patientId,
          patientName: item.patientName || "مريض",
          avatar: item.avatar || "",
          subscriptions: [],
        };
      }

      acc[id].subscriptions.push(item);
      return acc;
    }, {}),
  );

  const getArabicType = (type: string) => {
    switch (type) {
      case "Treatment Plan":
        return "خطة علاجية";
      case "Course":
        return "دورة";
      case "Session":
        return "جلسة";
      default:
        return type || "غير محدد";
    }
  };

  const getTypeStyle = (type: string) => {
    switch (type) {
      case "Treatment Plan":
        return styles.planBadge;
      case "Course":
        return styles.courseBadge;
      case "Session":
        return styles.sessionBadge;
      default:
        return styles.planBadge;
    }
  };

  const getTypeTextStyle = (type: string) => {
    switch (type) {
      case "Treatment Plan":
        return styles.planBadgeText;
      case "Course":
        return styles.courseBadgeText;
      case "Session":
        return styles.sessionBadgeText;
      default:
        return styles.planBadgeText;
    }
  };

  const formatDate = (value?: string) => {
    if (!value) return "-";
    return new Date(value).toLocaleDateString("en-GB");
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#7C3AED" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>المرضى</Text>
          <Text style={styles.subtitle}>
            اضغط على اسم المريض لعرض جميع اشتراكاته
          </Text>

          <View style={styles.countCard}>
            <Text style={styles.countNumber}>{groupedPatients.length}</Text>
            <Text style={styles.countLabel}>إجمالي المرضى</Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {groupedPatients.map((patient) => {
            const isOpen = selectedPatientId === patient.patientId;

            return (
              <View key={patient.patientId} style={styles.patientBlock}>
                <TouchableOpacity
                  activeOpacity={0.9}
                  style={styles.patientTicket}
                  onPress={() =>
                    setSelectedPatientId(isOpen ? null : patient.patientId)
                  }
                >
                  <View style={styles.avatarCircle}>
                    <Text style={styles.avatarText}>
                      {(patient.patientName || "م")[0]}
                    </Text>
                  </View>

                  <View style={styles.patientTextBox}>
                    <Text style={styles.patientName}>
                      {patient.patientName}
                    </Text>
                    <Text style={styles.patientSubText}>
                      عدد الاشتراكات: {patient.subscriptions.length}
                    </Text>
                  </View>

                  <Text style={styles.arrow}>{isOpen ? "▲" : "▼"}</Text>
                </TouchableOpacity>

                {isOpen && (
                  <View style={styles.subscriptionsBox}>
                    {patient.subscriptions.map((sub, index) => (
                      <TouchableOpacity
                        key={`${sub.connectionType}-${index}`}
                        activeOpacity={0.9}
                        style={styles.subscriptionTicket}
                        onPress={() =>
                          router.push({
                            pathname: "/doctor/patient-details" as any,
                            params: {
                              patientId: String(sub.patientId),
                              patientName: sub.patientName,
                              connectionType: sub.connectionType,
                              itemTitle: sub.itemTitle,
                              createdAt: sub.createdAt,
                            },
                          })
                        }
                      >
                        <View
                          style={[
                            styles.badge,
                            getTypeStyle(sub.connectionType),
                          ]}
                        >
                          <Text
                            style={[
                              styles.badgeText,
                              getTypeTextStyle(sub.connectionType),
                            ]}
                          >
                            {getArabicType(sub.connectionType)}
                          </Text>
                        </View>

                        <View style={styles.subscriptionInfo}>
                          <Text style={styles.subscriptionTitle}>
                            {sub.itemTitle || "-"}
                          </Text>
                          <Text style={styles.subscriptionDate}>
                            تاريخ الاشتراك: {formatDate(sub.createdAt)}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            );
          })}

          {groupedPatients.length === 0 && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                لا يوجد مرضى مرتبطين بهذا الدكتور حالياً
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  header: {
    marginBottom: 20,
    alignItems: "flex-start",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 15,
    marginTop: 30,
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 14,
  },

  countCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    width: "100%",
  },

  countNumber: {
    fontSize: 24,
    fontWeight: "800",
    color: "#7C3AED",
    marginBottom: 4,
    textAlign: "center",
  },

  countLabel: {
    fontSize: 13,
    color: "#475569",
    fontWeight: "700",
    textAlign: "center",
  },

  scrollContent: {
    paddingBottom: 20,
  },

  patientBlock: {
    marginBottom: 14,
  },

  patientTicket: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
  },

  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EDE9FE",
    alignItems: "center",
    justifyContent: "center",
  },

  avatarText: {
    fontSize: 20,
    fontWeight: "900",
    color: "#7C3AED",
  },

  patientTextBox: {
    flex: 1,
    alignItems: "flex-end",
  },

  patientName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  patientSubText: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
    textAlign: "right",
  },

  arrow: {
    fontSize: 14,
    color: "#7C3AED",
    fontWeight: "900",
  },

  subscriptionsBox: {
    marginTop: 10,
    paddingRight: 8,
    paddingLeft: 8,
  },

  subscriptionTicket: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 10,
  },

  subscriptionInfo: {
    marginTop: 10,
    alignItems: "flex-end",
  },

  subscriptionTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  subscriptionDate: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 5,
    textAlign: "right",
  },

  badge: {
    alignSelf: "flex-end",
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },

  planBadge: {
    backgroundColor: "#FEF3C7",
  },

  planBadgeText: {
    color: "#B45309",
  },

  courseBadge: {
    backgroundColor: "#DBEAFE",
  },

  courseBadgeText: {
    color: "#1D4ED8",
  },

  sessionBadge: {
    backgroundColor: "#DCFCE7",
  },

  sessionBadgeText: {
    color: "#15803D",
  },

  emptyContainer: {
    width: "100%",
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 18,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyText: {
    fontSize: 15,
    color: "#64748B",
    fontWeight: "600",
    textAlign: "center",
  },

  backButton: {
    alignItems: "center",
    paddingVertical: 14,
    marginTop: 6,
  },
});
