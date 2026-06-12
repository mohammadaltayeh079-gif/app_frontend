import API_BASE_URL from "@/services/apiService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../../components/BackButton";

export default function TreatmentPlanDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [plan, setPlan] = useState<any>(null);
  const [progressPlan, setProgressPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [completedItems, setCompletedItems] = useState<number[]>([]);
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  const safeParse = (value: any) => {
    try {
      if (!value) return [];
      if (Array.isArray(value)) return value;
      return JSON.parse(value);
    } catch {
      return [];
    }
  };

  const getText = (...values: any[]) => {
    const found = values.find(
      (value) => value !== undefined && value !== null && String(value).trim(),
    );

    return found ? String(found) : "";
  };

  const getFileUrl = (path?: string) => {
    if (!path) return "";

    const finalPath = String(path);

    if (finalPath.startsWith("http")) return finalPath;

    const cleanPath = finalPath.startsWith("/") ? finalPath : `/${finalPath}`;

    return `${API_BASE_URL.replace("/api", "")}${cleanPath}`;
  };

  const isItemAvailable = (item: any) => {
    return item.isUnlocked || item.IsUnlocked || item.is_unlocked || false;
  };

  const isItemCompleted = (item: any) => {
    return (
      item.isCompleted === true ||
      item.IsCompleted === true ||
      item.is_completed === true ||
      item.progressCompleted === true ||
      item.ProgressCompleted === true
    );
  };

  const isStageAvailable = (stage: any) => {
    return (
      stage.isUnlocked ||
      stage.IsUnlocked ||
      stage.is_unlocked ||
      stage.isUnlockedByDefault ||
      stage.IsUnlockedByDefault ||
      stage.is_unlocked_by_default ||
      false
    );
  };

  const getItemTypeLabel = (itemType: string) => {
    if (itemType === "video") return "فيديو علاجي";
    if (itemType === "individual_session") return "جلسة فردية";
    if (itemType === "group_session") return "جلسة جماعية";
    if (itemType === "activity") return "نشاط علاجي";
    return "عنصر علاجي";
  };

  const loadData = async () => {
    try {
      setLoading(true);

      const patientId = await AsyncStorage.getItem("patientId");

      const planResponse = await fetch(
        `${API_BASE_URL}/DoctorTreatmentPlanRequest/published/${id}`,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      const planData = await planResponse.json();
      setPlan(planData);

      if (!patientId) {
        setIsSubscribed(false);
        return;
      }

      const subscriptionResponse = await fetch(
        `${API_BASE_URL}/TreatmentPlan/patient/${patientId}/subscriptions`,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      const subscriptions = await subscriptionResponse.json();

      const subscribed = (subscriptions || []).some((sub: any) => {
        const subPlanId =
          sub.planId ||
          sub.PlanId ||
          sub.plan_id ||
          sub.treatmentPlanId ||
          sub.TreatmentPlanId ||
          sub.planRequestId ||
          sub.PlanRequestId;

        return String(subPlanId) === String(id);
      });

      setIsSubscribed(subscribed);

      if (subscribed && patientId) {
        const progressResponse = await fetch(
          `${API_BASE_URL}/DoctorTreatmentPlanRequest/patient-my-progress/${id}/${patientId}`,
          {
            headers: {
              "ngrok-skip-browser-warning": "true",
            },
          },
        );

        const progressData = await progressResponse.json();
        setProgressPlan(progressData);
      }
    } catch (error) {
      console.log("LOAD PLAN DETAILS ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.centerText}>جاري تحميل تفاصيل الخطة...</Text>
      </SafeAreaView>
    );
  }

  if (!plan) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.centerText}>لم يتم العثور على الخطة</Text>
      </SafeAreaView>
    );
  }

  const sourcePlan = progressPlan || plan;

  const stages = safeParse(
    sourcePlan.stages ||
      sourcePlan.Stages ||
      plan.stages ||
      plan.Stages ||
      plan.phasesJson ||
      plan.PhasesJson,
  );

  const goals = safeParse(plan.goalsJson || plan.GoalsJson);

  const title = getText(
    plan.title,
    plan.Title,
    sourcePlan.planTitle,
    "خطة علاجية",
  );

  const description = getText(
    plan.description,
    plan.Description,
    "لا يوجد وصف",
  );

  const price = plan.price || plan.Price || 0;
  const oldPrice = plan.oldPrice || plan.OldPrice;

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

  const imageUrl =
    getFileUrl(imagePath) ||
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop";

  const getStageItems = (stage: any) => {
    return (
      stage.items ||
      stage.Items || [
        ...(stage.individualSessions || stage.IndividualSessions || []),
        ...(stage.videos || stage.Videos || []),
        ...(stage.activities || stage.Activities || []),
      ]
    );
  };

  const totalVideos = stages.reduce((sum: number, stage: any) => {
    return (
      sum +
      getStageItems(stage).filter((item: any) => {
        const type = getText(item.itemType, item.ItemType, item.item_type);
        return type === "video";
      }).length
    );
  }, 0);

  const totalSessions = stages.reduce((sum: number, stage: any) => {
    return (
      sum +
      getStageItems(stage).filter((item: any) => {
        const type = getText(item.itemType, item.ItemType, item.item_type);
        return type === "individual_session" || type === "group_session";
      }).length
    );
  }, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />
      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={{ uri: imageUrl }}
          style={styles.hero}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroOverlay} />
        </ImageBackground>

        <View style={styles.contentCard}>
          <Text style={styles.title}>{title}</Text>

          <View style={styles.topStatsRow}>
            <View style={styles.topStatBox}>
              <Text style={styles.topStatNumber}>{stages.length}</Text>
              <Text style={styles.topStatLabel}>مراحل</Text>
            </View>

            <View style={styles.topStatBox}>
              <Text style={styles.topStatNumber}>{totalSessions}</Text>
              <Text style={styles.topStatLabel}>جلسات</Text>
            </View>

            <View style={styles.topStatBox}>
              <Text style={styles.topStatNumber}>{totalVideos}</Text>
              <Text style={styles.topStatLabel}>فيديوهات</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>عن الخطة العلاجية</Text>
          <Text style={styles.paragraph}>{description}</Text>

          <Text style={styles.sectionTitle}>أهداف الخطة العلاجية</Text>

          {goals.length === 0 ? (
            <Text style={styles.paragraph}>
              {getText(plan.goalsText, plan.GoalsText, "لا توجد أهداف مضافة")}
            </Text>
          ) : (
            goals.map((goal: any, index: number) => (
              <View key={index} style={styles.listItem}>
                <View style={styles.bullet} />
                <Text style={styles.listText}>
                  {getText(goal.title, goal.goal, goal.name, goal)}
                </Text>
              </View>
            ))
          )}

          <Text style={styles.sectionTitle}>المراحل ومحتوياتها</Text>

          {stages.length === 0 ? (
            <Text style={styles.paragraph}>لا توجد مراحل مضافة</Text>
          ) : (
            stages.map((stage: any, index: number) => {
              const stageUnlocked = isStageAvailable(stage);

              const allItems = stage.items ||
                stage.Items || [
                  ...(stage.individualSessions ||
                    stage.IndividualSessions ||
                    []),
                  ...(stage.videos || stage.Videos || []),
                  ...(stage.activities || stage.Activities || []),
                ];

              if (isSubscribed && !stageUnlocked) {
                return (
                  <View key={index} style={styles.lockedStageCard}>
                    <Text style={styles.lockedStageTitle}>
                      🔒 المرحلة {index + 1} مقفلة حالياً
                    </Text>

                    <Text style={styles.lockedStageText}>
                      سيتم فتح هذه المرحلة تلقائيًا بعد إكمال المرحلة السابقة.
                    </Text>
                  </View>
                );
              }

              return (
                <View key={index} style={styles.stageCard}>
                  <Text style={styles.stageTitle}>
                    {index + 1}.{" "}
                    {getText(
                      stage.stageTitle,
                      stage.StageTitle,
                      stage.title,
                      stage.Title,
                      "مرحلة علاجية",
                    )}
                  </Text>

                  {getText(
                    stage.expectedGoal,
                    stage.ExpectedGoal,
                    stage.stageDescription,
                    stage.StageDescription,
                  ) ? (
                    <Text style={styles.stageDescription}>
                      {getText(
                        stage.expectedGoal,
                        stage.ExpectedGoal,
                        stage.stageDescription,
                        stage.StageDescription,
                      )}
                    </Text>
                  ) : null}

                  {allItems.map((item: any, i: number) => {
                    const itemIdValue =
                      item.itemId || item.ItemId || item.item_id || item.id;

                    const itemCompleted = isItemCompleted(item);

                    const available = isItemAvailable(item) || itemCompleted;

                    const completed =
                      isSubscribed &&
                      Boolean(progressPlan) &&
                      (completedItems.includes(itemIdValue) || itemCompleted);

                    const itemType = getText(
                      item.itemType,
                      item.ItemType,
                      item.item_type,
                    );

                    const itemTitle = getText(
                      item.title,
                      item.Title,
                      "عنصر علاجي",
                    );

                    const itemContent = getText(item.content, item.Content);

                    const expectedEffect = getText(
                      item.expectedEffect,
                      item.ExpectedEffect,
                      item.expected_effect,
                    );

                    const videoPath = getText(
                      item.videoPath,
                      item.VideoPath,
                      item.video_path,
                    );
                    console.log(
                      "PLAN ITEM:",
                      itemTitle,
                      itemType,
                      videoPath,
                      item,
                    );

                    return (
                      <View key={i} style={styles.innerCard}>
                        <View style={styles.itemHeader}>
                          <Text style={styles.itemTypeBadge}>
                            {getItemTypeLabel(itemType)}
                          </Text>
                        </View>

                        <Text style={styles.innerTitle}>{itemTitle}</Text>

                        {itemContent ? (
                          <Text style={styles.innerDescription}>
                            {itemContent}
                          </Text>
                        ) : null}

                        {!isSubscribed ? (
                          <Text style={styles.lockedMiniText}>
                            🔒 التفاصيل تظهر بعد الاشتراك
                          </Text>
                        ) : !available ? (
                          <Text style={styles.lockedMiniText}>
                            🔒 سيتم فتح هذا العنصر تلقائيًا بعد إكمال العنصر
                            السابق
                          </Text>
                        ) : completed ? (
                          <>
                            <TouchableOpacity
                              style={styles.completeButton}
                              onPress={() =>
                                router.push({
                                  pathname:
                                    "/patient/treatment-plan-item/[id]" as any,
                                  params: {
                                    id: String(itemIdValue),
                                    planId: String(id),
                                    itemType: String(itemType),
                                    title: String(itemTitle),
                                    content: String(itemContent),
                                    expectedEffect: String(expectedEffect),
                                    videoPath: String(videoPath || ""),
                                  },
                                })
                              }
                            >
                              <Text style={styles.completeButtonText}>
                                عرض العنصر
                              </Text>
                            </TouchableOpacity>

                            <View style={styles.completedBadge}>
                              <Text style={styles.completedText}>
                                ✅ تم الإنجاز
                              </Text>
                            </View>
                          </>
                        ) : (
                          <TouchableOpacity
                            style={styles.completeButton}
                            onPress={() =>
                              router.push({
                                pathname:
                                  "/patient/treatment-plan-item/[id]" as any,
                                params: {
                                  id: String(itemIdValue),
                                  planId: String(id),
                                  itemType: String(itemType),
                                  title: String(itemTitle),
                                  content: String(itemContent),
                                  expectedEffect: String(expectedEffect),
                                  videoPath: String(videoPath || ""),
                                },
                              })
                            }
                          >
                            <Text style={styles.completeButtonText}>
                              ابدأ العنصر
                            </Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    );
                  })}
                </View>
              );
            })
          )}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          {oldPrice ? <Text style={styles.oldPrice}>{oldPrice} JD</Text> : null}
          <Text style={styles.price}>{price} JD</Text>
        </View>

        {!isSubscribed ? (
          <TouchableOpacity
            style={styles.joinButton}
            activeOpacity={0.9}
            onPress={() =>
              router.push({
                pathname: "/patient/payment" as any,
                params: {
                  type: "plan",
                  planId: String(id),
                  title: String(title),
                  price: String(price),
                },
              })
            }
          >
            <Text style={styles.joinButtonText}>انضم الآن</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.subscribedBadge}>
            <Text style={styles.subscribedText}>مشترك</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },

  centerText: {
    color: "#64748B",
    fontWeight: "800",
  },

  hero: {
    height: 270,
    justifyContent: "flex-end",
  },

  heroImage: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15,23,42,0.22)",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  contentCard: {
    backgroundColor: "#FFFFFF",
    marginTop: -24,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 120,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 18,
  },

  topStatsRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 24,
  },

  topStatBox: {
    flex: 1,
    backgroundColor: "#EEF2FF",
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#C7D2FE",
  },

  topStatNumber: {
    fontSize: 18,
    fontWeight: "800",
    color: "#4F46E5",
    marginBottom: 4,
  },

  topStatLabel: {
    fontSize: 13,
    color: "#475569",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 14,
    marginTop: 10,
  },

  paragraph: {
    fontSize: 15,
    lineHeight: 28,
    color: "#475569",
    textAlign: "left",
    marginBottom: 20,
  },

  listItem: {
    flexDirection: "row-reverse",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 12,
  },

  bullet: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: "#4F46E5",
    marginTop: 9,
  },

  listText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 25,
    color: "#334155",
    textAlign: "left",
  },

  stageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },

  stageTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    lineHeight: 26,
  },

  stageDescription: {
    fontSize: 14,
    lineHeight: 24,
    color: "#64748B",
    textAlign: "left",
    marginTop: 10,
    marginBottom: 16,
  },

  innerCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  itemHeader: {
    alignItems: "flex-end",
    marginBottom: 8,
  },

  itemTypeBadge: {
    backgroundColor: "#EEF2FF",
    color: "#4338CA",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: "800",
    overflow: "hidden",
  },

  innerTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 8,
  },

  innerDescription: {
    fontSize: 14,
    lineHeight: 24,
    color: "#64748B",
    textAlign: "left",
  },

  lockedMiniText: {
    marginTop: 10,
    fontSize: 13,
    color: "#EF4444",
    textAlign: "left",
    fontWeight: "700",
  },

  lockedStageCard: {
    backgroundColor: "#FEF2F2",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: 16,
  },

  lockedStageTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#991B1B",
    textAlign: "right",
  },

  lockedStageText: {
    fontSize: 14,
    lineHeight: 24,
    color: "#B91C1C",
    textAlign: "left",
    marginTop: 10,
  },

  completeButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 14,
  },

  completeButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  completedBadge: {
    backgroundColor: "#DCFCE7",
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 14,
  },

  completedText: {
    color: "#166534",
    fontSize: 14,
    fontWeight: "800",
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 18,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
  },

  oldPrice: {
    fontSize: 14,
    color: "#94A3B8",
    textDecorationLine: "line-through",
    textAlign: "right",
    marginBottom: 4,
  },

  price: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  joinButton: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 18,
  },

  joinButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  subscribedBadge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 18,
  },

  subscribedText: {
    color: "#15803D",
    fontSize: 16,
    fontWeight: "800",
  },
});
