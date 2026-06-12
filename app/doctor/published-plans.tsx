import BackButton from "@/components/BackButton";
import API_BASE_URL from "@/services/apiService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";

type PlanItem = {
  itemId: number;
};

type Stage = {
  stageId: number;
  stageNumber: number;
  stageTitle?: string;

  individualSessions?: PlanItem[];

  videos?: PlanItem[];
  activities?: PlanItem[];
};

export default function DoctorPublishedPlansScreen() {
  const { doctorId } = useLocalSearchParams<{ doctorId?: string }>();

  const [plans, setPlans] = useState<any[]>([]);

  const loadPlans = async () => {
    try {
      const token =
        (await AsyncStorage.getItem("doctorToken")) ||
        (await AsyncStorage.getItem("token"));

      const response = await fetch(
        `${API_BASE_URL}/DoctorTreatmentPlanRequest/doctor/${doctorId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      const publishedOnly = data.filter(
        (x: any) => x.status?.toLowerCase() === "published",
      );

      const detailedPlans = await Promise.all(
        publishedOnly.map(async (plan: any) => {
          const detailsResponse = await fetch(
            `${API_BASE_URL}/DoctorTreatmentPlanRequest/${plan.planRequestId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          return await detailsResponse.json();
        }),
      );

      setPlans(detailedPlans);
    } catch (error) {
      console.log(error);

      Alert.alert("خطأ", "فشل تحميل الخطط المنشورة");
    }
  };

  useEffect(() => {
    loadPlans();
  }, []);

  const getTotal = (
    stages: Stage[],
    key: "individualSessions" | "videos" | "activities",
  ) => {
    return stages.reduce(
      (sum, stage) => sum + ((stage[key] || []).length ?? 0),
      0,
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.header}>الخطط العلاجية المنشورة</Text>
        <Text style={styles.subtitle}>
          عرض الخطط العلاجية المنشورة ومتابعة تفاصيل كل خطة
        </Text>

        <View style={styles.countCard}>
          <Text style={styles.countNumber}>{plans.length}</Text>
          <Text style={styles.countLabel}>إجمالي الخطط المنشورة</Text>
        </View>

        {plans.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>لا توجد خطط منشورة حالياً</Text>
          </View>
        ) : (
          plans.map((plan) => {
            const stages = plan.stages || [];

            return (
              <View key={plan.planRequestId} style={styles.card}>
                <View style={styles.topRow}>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>منشورة</Text>
                  </View>

                  <Text style={styles.planTitle}>{plan.title}</Text>
                </View>

                <Text style={styles.description}>{plan.description}</Text>

                <View style={styles.priceBox}>
                  <Text style={styles.priceText}>{plan.price} د.أ</Text>
                </View>

                <View style={styles.statsGrid}>
                  <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{stages.length}</Text>

                    <Text style={styles.statLabel}>مراحل</Text>
                  </View>

                  <View style={styles.statCard}>
                    <Text style={styles.statNumber}>
                      {getTotal(stages, "individualSessions")}
                    </Text>

                    <Text style={styles.statLabel}>فردية</Text>
                  </View>

                  <View style={styles.statCard}>
                    <Text style={styles.statNumber}>
                      {getTotal(stages, "videos")}
                    </Text>

                    <Text style={styles.statLabel}>فيديوهات</Text>
                  </View>

                  <View style={styles.statCard}>
                    <Text style={styles.statNumber}>
                      {getTotal(stages, "activities")}
                    </Text>

                    <Text style={styles.statLabel}>أنشطة</Text>
                  </View>
                </View>

                <View style={styles.stagesSection}>
                  <Text style={styles.sectionTitle}>المراحل</Text>

                  {stages.map((stage: Stage) => (
                    <View key={stage.stageId} style={styles.stageCard}>
                      <Text style={styles.stageTitle}>
                        المرحلة {stage.stageNumber}
                      </Text>

                      {stage.stageTitle ? (
                        <Text style={styles.stageDesc}>{stage.stageTitle}</Text>
                      ) : null}
                    </View>
                  ))}
                </View>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FB",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    fontSize: 28,
    fontWeight: "600",
    color: "#0F172A",
    textAlign: "left",
    marginTop: 30,
    marginBottom: 18,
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
    marginBottom: 24,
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

  emptyContainer: {
    width: "100%",
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 18,
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyText: {
    textAlign: "center",
    color: "#64748B",
    fontSize: 16,
    fontWeight: "700",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 20,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#475569",
  },

  topRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },

  planTitle: {
    flex: 1,
    fontSize: 21,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginLeft: 12,
  },

  statusBadge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  subtitle: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "left",
    marginBottom: 24,
  },

  statusText: {
    color: "#166534",
    fontSize: 12,
    fontWeight: "800",
  },

  description: {
    marginTop: 16,
    fontSize: 14,
    lineHeight: 24,
    color: "#64748B",
    textAlign: "right",
  },

  priceBox: {
    marginTop: 18,
    alignSelf: "flex-end",
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  priceText: {
    color: "#4338CA",
    fontSize: 15,
    fontWeight: "800",
  },

  statsGrid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 20,
  },

  statCard: {
    flexGrow: 1,
    minWidth: "30%",
    backgroundColor: "#EEF2FF",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4F46E5",
  },

  statNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: "#4F46E5",
  },

  statLabel: {
    marginTop: 6,
    fontSize: 13,
    color: "#475569",
    fontWeight: "700",
  },

  stagesSection: {
    marginTop: 24,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 14,
  },

  stageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  stageTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  stageDesc: {
    marginTop: 6,
    fontSize: 13,
    color: "#64748B",
    textAlign: "right",
  },

  manageButton: {
    marginTop: 24,
    backgroundColor: "#4F46E5",
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: "center",
  },

  manageButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});
