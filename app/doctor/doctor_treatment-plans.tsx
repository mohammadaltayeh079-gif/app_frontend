import BackButton from "@/components/BackButton";
import { getDoctorTreatmentPlanRequests } from "@/services/doctor";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function DoctorTreatmentPlansScreen() {
  const [treatmentPlans, setTreatmentPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTreatmentPlans = async () => {
    try {
      setLoading(true);

      const doctorId = await AsyncStorage.getItem("doctorId");

      if (!doctorId) {
        setTreatmentPlans([]);
        return;
      }

      const result = await getDoctorTreatmentPlanRequests(Number(doctorId));
      const safeData = Array.isArray(result) ? result : [];

      console.log("DOCTOR PLANS RAW:", safeData);

      const publishedPlans = safeData.filter((plan: any) => {
        const status = (
          plan.status ||
          plan.Status ||
          plan.request_status ||
          plan.RequestStatus
        )
          ?.toString()
          .trim()
          .toLowerCase();

        return status === "published";
      });

      console.log("PUBLISHED PLANS:", publishedPlans);

      setTreatmentPlans(publishedPlans);
    } catch (error) {
      console.log("LOAD TREATMENT PLANS ERROR:", error);
      setTreatmentPlans([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTreatmentPlans();
  }, []);

  const getPlanTitle = (plan: any) => {
    return (
      plan.title ||
      plan.Title ||
      plan.name ||
      plan.Name ||
      plan.planTitle ||
      plan.PlanTitle ||
      "خطة علاجية"
    );
  };

  const getPlanDescription = (plan: any) => {
    return (
      plan.description ||
      plan.Description ||
      plan.goalsText ||
      plan.GoalsText ||
      plan.goals ||
      plan.Goals ||
      "لا يوجد وصف لهذه الخطة حالياً"
    );
  };

  const getPlanSubscribers = (plan: any) => {
    return (
      plan.subscribers ||
      plan.Subscribers ||
      plan.subscribersCount ||
      plan.SubscribersCount ||
      plan.patientsCount ||
      plan.PatientsCount ||
      0
    );
  };

  const getPlanSessionsCount = (plan: any) => {
    return (
      plan.sessionsCount ||
      plan.SessionsCount ||
      plan.sessionCount ||
      plan.SessionCount ||
      plan.itemsCount ||
      plan.ItemsCount ||
      0
    );
  };

  const getPlanDuration = (plan: any) => {
    return plan.duration || plan.Duration || plan.durationText || "غير محددة";
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <Text style={styles.title}>الخطط العلاجية</Text>

      <Text style={styles.subtitle}>
        عرض الخطط العلاجية المنشورة ومتابعة عدد المشتركين في كل خطة
      </Text>

      <View style={styles.countCard}>
        <Text style={styles.countNumber}>{treatmentPlans.length}</Text>
        <Text style={styles.countLabel}>إجمالي الخطط المنشورة</Text>
      </View>

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#4F46E5" />
          <Text style={styles.loadingText}>جاري تحميل الخطط...</Text>
        </View>
      ) : treatmentPlans.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>لا توجد خطط منشورة</Text>
          <Text style={styles.emptyText}>
            عند نشر خطة علاجية ستظهر هنا تلقائياً.
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {treatmentPlans.map((plan, index) => (
            <View
              key={
                plan.planRequestId ||
                plan.PlanRequestId ||
                plan.requestId ||
                plan.RequestId ||
                plan.treatmentPlanId ||
                plan.TreatmentPlanId ||
                plan.id ||
                plan.Id ||
                index
              }
              style={styles.card}
            >
              <View style={styles.cardTopRow}>
                <View style={styles.subscribersBadge}>
                  <Text style={styles.subscribersBadgeText}>
                    {getPlanSubscribers(plan)} مشترك
                  </Text>
                </View>

                <Text style={styles.planName}>{getPlanTitle(plan)}</Text>
              </View>

              <View style={styles.descriptionBox}>
                <Text style={styles.descriptionLabel}>الوصف:</Text>
                <Text style={styles.descriptionText}>
                  {getPlanDescription(plan)}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>عدد الجلسات:</Text>
                <Text style={styles.infoValue}>
                  {getPlanSessionsCount(plan)}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>المدة:</Text>
                <Text style={styles.infoValue}>{getPlanDuration(plan)}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 24,
  },

  title: {
    marginTop: 20,
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
    marginBottom: 16,
  },

  countCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    marginBottom: 16,
  },

  countNumber: {
    fontSize: 24,
    fontWeight: "800",
    color: "#4F46E5",
    marginBottom: 4,
  },

  countLabel: {
    fontSize: 13,
    color: "#475569",
    fontWeight: "600",
  },

  loadingBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#64748B",
    fontWeight: "700",
  },

  emptyBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    marginTop: 10,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
  },

  emptyText: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 22,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
  },

  cardTopRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },

  planName: {
    flex: 1,
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  subscribersBadge: {
    backgroundColor: "#E0E7FF",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
  },

  subscribersBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4338CA",
  },

  descriptionBox: {
    marginBottom: 12,
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  descriptionLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#334155",
    textAlign: "right",
    marginBottom: 6,
  },

  descriptionText: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
  },

  infoRow: {
    flexDirection: "row-reverse",
    marginBottom: 8,
  },

  infoLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#334155",
    marginLeft: 6,
  },

  infoValue: {
    fontSize: 14,
    color: "#64748B",
  },
});
