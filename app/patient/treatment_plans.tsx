import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import API_BASE_URL from "../../services/apiService";

export default function TreatmentPlansScreen() {
  const [treatmentPlans, setTreatmentPlans] = useState<any[]>([]);
  const [myPlans, setMyPlans] = useState<any[]>([]);
  const [selectedTab, setSelectedTab] = useState<"all" | "my">("all");
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadPlans();
      loadMyPlans();
    }, []),
  );
  const loadPlans = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API_BASE_URL}/DoctorTreatmentPlanRequest/published`,
        {
          headers: { "ngrok-skip-browser-warning": "true" },
        },
      );

      const data = await response.json();

      console.log("PLANS DATA:", data);

      setTreatmentPlans(data || []);
    } catch (error) {
      console.log("LOAD PLANS ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadMyPlans = async () => {
    try {
      const patientId = await AsyncStorage.getItem("patientId");

      console.log("MY PLANS PATIENT ID:", patientId);

      if (!patientId) return;

      const response = await fetch(
       `${API_BASE_URL}/TreatmentPlan/patient/${patientId}/subscriptions`,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      const data = await response.json();

      console.log("MY PLANS RESPONSE:", data);

      const plansWithDetails = await Promise.all(
        (data || []).map(async (plan: any) => {
         const planId =
  plan.planId || plan.PlanId || plan.plan_id;

          try {
            const detailsResponse = await fetch(
              `${API_BASE_URL}/DoctorTreatmentPlanRequest/published/${planId}`,
              {
                headers: {
                  "ngrok-skip-browser-warning": "true",
                },
              },
            );

            const details = await detailsResponse.json();

            return {
              ...plan,
              ...details,
            };
          } catch {
            return plan;
          }
        }),
      );

      const uniquePlans = plansWithDetails.filter(
  (plan: any, index: number, self: any[]) =>
    index === self.findIndex((p: any) => getPlanId(p) === getPlanId(plan))
);


setMyPlans(uniquePlans);
     
    } catch (error) {
      console.log("LOAD MY PLANS ERROR:", error);
    }
  };

  const getRealPlan = (item: any) => {
    return (
      item.plan ||
      item.Plan ||
      item.treatmentPlan ||
      item.TreatmentPlan ||
      item.planDetails ||
      item.PlanDetails ||
      item
    );
  };

  const getPlanId = (item: any) => {
    const plan = getRealPlan(item);

    return String(
      plan.planRequestId ||
        plan.PlanRequestId ||
        plan.plan_request_id ||
        plan.treatmentPlanRequestId ||
        plan.TreatmentPlanRequestId ||
        item.planRequestId ||
        item.PlanRequestId ||
        item.plan_request_id ||
        item.treatmentPlanRequestId ||
        item.TreatmentPlanRequestId ||
        item.planId ||
        item.PlanId ||
        item.plan_id ||
        item.id ||
        plan.id,
    );
  };

  const myPlanIds = myPlans.map(getPlanId);

  const availablePlans = treatmentPlans.filter(
    (item) => !myPlanIds.includes(getPlanId(item)),
  );

  const displayedPlans = selectedTab === "all" ? availablePlans : myPlans;

  const openPlan = (planId: string) => {
    router.push({
      pathname: "/patient/treatment-plan-details/[id]" as any,
      params: { id: planId },
    });
  };

  const getStages = (item: any) => {
    const plan = getRealPlan(item);

    return plan.stages || plan.Stages || plan.phases || plan.Phases || [];
  };

  const getStagesCount = (item: any) => {
    const plan = getRealPlan(item);

    return (
      Number(plan.phasesCount || plan.PhasesCount || plan.stagesCount || 0) ||
      getStages(item).length
    );
  };

  const getSessionsCount = (item: any) => {
    const plan = getRealPlan(item);

    const directCount =
      Number(plan.sessionsCount || plan.SessionsCount || 0) ||
      Number(plan.individualSessionsCount || plan.IndividualSessionsCount || 0);

    if (directCount > 0) return directCount;

    return getStages(item).reduce((total: number, stage: any) => {
      return (
        total +
        Number(
          stage.individualSessionsCount || stage.IndividualSessionsCount || 0,
        )
      );
    }, 0);
  };

  const getVideosCount = (item: any) => {
    const plan = getRealPlan(item);

    const directCount = Number(plan.videosCount || plan.VideosCount || 0);

    if (directCount > 0) return directCount;

    return getStages(item).reduce((total: number, stage: any) => {
      return total + Number(stage.videosCount || stage.VideosCount || 0);
    }, 0);
  };

const getImageUrl = (item: any) => {
  const plan = getRealPlan(item);

  const imagePath =
    plan.imagePath ||
    plan.ImagePath ||
    plan.image_path ||
    plan.coverImage ||
    plan.CoverImage ||
    plan.cover_image ||
    plan.planImage ||
    plan.PlanImage ||
    plan.requestImage ||
    plan.RequestImage ||
    plan.mainImage ||
    plan.MainImage ||
    "";

  console.log("PLAN CARD IMAGE PATH:", imagePath);

  if (!imagePath) {
    return "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop";
  }

  if (String(imagePath).startsWith("http")) {
    return String(imagePath);
  }

  const cleanPath = String(imagePath).startsWith("/")
    ? String(imagePath)
    : `/${imagePath}`;

  const finalUrl = `${API_BASE_URL.replace("/api", "")}${cleanPath}`;

  console.log("PLAN CARD IMAGE URL:", finalUrl);

  return finalUrl;
};

  const getTitle = (item: any) => {
    const plan = getRealPlan(item);
    return plan.title || plan.Title || "خطة علاجية";
  };

  const getDescription = (item: any) => {
    const plan = getRealPlan(item);
    return plan.description || plan.Description || "لا يوجد وصف";
  };

  const getPrice = (item: any) => {
    const plan = getRealPlan(item);
    return plan.price || plan.Price || 0;
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.headerTitle}>الخطط العلاجية</Text>

        <Text style={styles.headerSubtitle}>
          اختر الخطة المناسبة لك وابدأ رحلة التحسن بخطوات منظمة
        </Text>

        <View style={styles.tabsRow}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={[
              styles.tabCard,
              selectedTab === "my" && styles.activeTabCard,
            ]}
            onPress={() => setSelectedTab("my")}
          >
            <Text
              style={[
                styles.tabTitle,
                selectedTab === "my" && styles.activeTabTitle,
              ]}
            >
              خططي العلاجية
            </Text>

            <Text
              style={[
                styles.tabSubtitle,
                selectedTab === "my" && styles.activeTabSubtitle,
              ]}
            >
              الخطط المشترَك بها
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            style={[
              styles.tabCard,
              selectedTab === "all" && styles.activeTabCard,
            ]}
            onPress={() => setSelectedTab("all")}
          >
            <Text
              style={[
                styles.tabTitle,
                selectedTab === "all" && styles.activeTabTitle,
              ]}
            >
              اختر خطة
            </Text>

            <Text
              style={[
                styles.tabSubtitle,
                selectedTab === "all" && styles.activeTabSubtitle,
              ]}
            >
              جميع الخطط المتاحة
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={displayedPlans}
          keyExtractor={(item, index) => String(getPlanId(item) || index)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>
                {selectedTab === "my"
                  ? "لا توجد خطط مشترَك بها بعد"
                  : "لا توجد خطط متاحة حاليًا"}
              </Text>
            </View>
          }
          renderItem={({ item }) => {
            const id = getPlanId(item);

            return (
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.card}
                onPress={() => openPlan(id)}
              >
                <ImageBackground
                  source={{ uri: getImageUrl(item) }}
                  style={styles.cardImage}
                  imageStyle={styles.cardImageStyle}
                >
                  <View style={styles.overlay} />

                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{getPrice(item)} JD</Text>
                  </View>
                </ImageBackground>

                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{getTitle(item)}</Text>

                  <Text style={styles.cardSubtitle}>
                    {getDescription(item)}
                  </Text>

                  <View style={styles.statsRow}>
                    <View style={styles.statBox}>
                      <Text style={styles.statNumber}>
                        {getStagesCount(item)}
                      </Text>
                      <Text style={styles.statLabel}>مراحل</Text>
                    </View>

                    <View style={styles.statBox}>
                      <Text style={styles.statNumber}>
                        {getSessionsCount(item)}
                      </Text>
                      <Text style={styles.statLabel}>جلسات</Text>
                    </View>

                    <View style={styles.statBox}>
                      <Text style={styles.statNumber}>
                        {getVideosCount(item)}
                      </Text>
                      <Text style={styles.statLabel}>فيديوهات</Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.detailsButton}
                    onPress={() => openPlan(id)}
                  >
                    <Text style={styles.detailsButtonText}>عرض التفاصيل</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FAFC" },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
    marginBottom: 20,
  },
  tabsRow: {
    flexDirection: "row-reverse",
    gap: 12,
    marginBottom: 22,
  },
  tabCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 22,
    paddingVertical: 18,
    paddingHorizontal: 14,
  },
  activeTabCard: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  tabTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 6,
  },
  activeTabTitle: { color: "#FFFFFF" },
  tabSubtitle: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 20,
  },
  activeTabSubtitle: { color: "#E0E7FF" },
  listContent: { paddingBottom: 30 },
  emptyBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  emptyText: { color: "#64748B", fontWeight: "700" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cardImage: {
    height: 185,
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardImageStyle: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15,23,42,0.18)",
  },
  badge: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    margin: 14,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  cardContent: { padding: 16 },
  cardTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: "#64748B",
    textAlign: "right",
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "800",
    color: "#4F46E5",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: "#475569",
    fontWeight: "600",
  },
  detailsButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },
  detailsButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});
