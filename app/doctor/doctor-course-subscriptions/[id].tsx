import API_BASE_URL from "@/services/apiService";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../../components/BackButton";

export default function DoctorCourseSubscriptionsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubscribers();
  }, []);

  const loadSubscribers = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/CourseEnrollment/course/${id}/subscribers`,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      const data = await response.json();

      if (Array.isArray(data)) {
        setSubscribers(data);
      } else {
        setSubscribers([]);
      }
    } catch (error) {
      console.log("LOAD COURSE SUBSCRIBERS ERROR:", error);
      setSubscribers([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (value?: string) => {
    if (!value) return "-";
    return value.split("T")[0];
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>اشتراكات الدورة</Text>

        <Text style={styles.subtitle}>
          متابعة المرضى المشتركين وتاريخ اشتراكهم في الدورة
        </Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{subscribers.length}</Text>
          <Text style={styles.summaryLabel}>عدد المشتركين</Text>
        </View>

        {loading ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>جاري تحميل الاشتراكات...</Text>
          </View>
        ) : subscribers.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>👥</Text>
            <Text style={styles.emptyTitle}>لا يوجد مشتركين</Text>
            <Text style={styles.emptyText}>
              لم يشترك أي مريض في هذه الدورة حتى الآن.
            </Text>
          </View>
        ) : (
          subscribers.map((item, index) => {
            const enrollmentId =
              item.EnrollmentId ?? item.enrollmentId ?? index;
            const patientId = item.PatientId ?? item.patientId;
            const patientName = item.PatientName ?? item.patientName ?? "مريض";
            const courseTitle =
              item.CourseTitle ?? item.courseTitle ?? "الدورة";
            const enrolledAt = item.EnrolledAt ?? item.enrolledAt;

            return (
              <View key={String(enrollmentId)} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.avatarBox}>
                    <Text style={styles.avatarText}>
                      {(patientName || "م").charAt(0)}
                    </Text>
                  </View>

                  <View style={styles.patientInfo}>
                    <Text style={styles.patientName}>{patientName}</Text>
                    <Text style={styles.courseTitle}>{courseTitle}</Text>
                  </View>
                </View>

                <View style={styles.infoBox}>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoValue}>
                      {formatDate(enrolledAt)}
                    </Text>
                    <Text style={styles.infoLabel}>تاريخ الاشتراك</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.detailsButton}
                  activeOpacity={0.9}
                  onPress={() =>
                    router.push({
                      pathname: "/doctor/patient-details" as any,
                      params: {
                        patientId: String(patientId),
                      },
                    })
                  }
                >
                  <Text style={styles.detailsButtonText}>عرض ملف المريض</Text>
                </TouchableOpacity>
              </View>
            );
          })
        )}

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Text style={styles.backButtonText}>العودة</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 22,
  },

  title: {
    marginTop: 24,
    fontSize: 30,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 24,
    marginBottom: 18,
  },

  summaryCard: {
    backgroundColor: "#EEF2FF",
    borderRadius: 22,
    padding: 18,
    alignItems: "center",
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#C7D2FE",
  },

  summaryNumber: {
    fontSize: 28,
    fontWeight: "900",
    color: "#4F46E5",
    marginBottom: 4,
  },

  summaryLabel: {
    fontSize: 14,
    color: "#4338CA",
    fontWeight: "800",
  },

  emptyBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    padding: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
  },

  emptyIcon: {
    fontSize: 42,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#312E81",
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 24,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
  },

  cardHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },

  avatarBox: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#EDE9FE",
    alignItems: "center",
    justifyContent: "center",
  },

  avatarText: {
    fontSize: 22,
    fontWeight: "900",
    color: "#6D28D9",
  },

  patientInfo: {
    flex: 1,
  },

  patientName: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 4,
  },

  courseTitle: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "right",
    fontWeight: "700",
  },

  infoBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  infoLabel: {
    fontSize: 14,
    color: "#334155",
    fontWeight: "800",
  },

  infoValue: {
    fontSize: 14,
    color: "#64748B",
    fontWeight: "700",
  },

  detailsButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: "center",
  },

  detailsButtonText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 14,
  },

  backButton: {
    marginTop: 12,
    alignItems: "center",
    paddingVertical: 14,
  },

  backButtonText: {
    color: "#475569",
    fontWeight: "800",
  },
});
