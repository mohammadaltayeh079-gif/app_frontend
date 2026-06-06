import AppAlert from "@/components/AppAlert";
import API_BASE_URL from "@/services/apiService";
import {
  getTreatmentPlanRequestById,
  unlockTreatmentPlanItem,
} from "@/services/doctor";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as DocumentPicker from "expo-document-picker";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../../components/BackButton";

type PlanItem = {
  itemId: number;
  itemType: string;
  itemNumber: number;
  title: string;
  content?: string;
  expectedEffect?: string;
  videoPath?: string;
  sessionDate?: string;
  sessionTime?: string;
  durationMinutes?: number;
  activityInstructions?: string;
  isCompleted?: boolean;
  isAvailable?: boolean;
};

type Stage = {
  stageId: number;
  stageNumber: number;
  stageTitle?: string;
  expectedGoal?: string;
  individualSessions?: PlanItem[];
  videos?: PlanItem[];
  activities?: PlanItem[];
};

export default function CompletePlanScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [forms, setForms] = useState<Record<number, any>>({});
  const [selectedVideos, setSelectedVideos] = useState<Record<number, any>>({});

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [goHomeAfterAlert, setGoHomeAfterAlert] = useState(false);
  const showAppAlert = (title: string, message: string) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  };

  const closeAppAlert = () => {
    setAlertVisible(false);

    if (goHomeAfterAlert) {
      setGoHomeAfterAlert(false);
      router.replace("/doctor/home");
    }
  };

  const loadPlan = async () => {
    try {
      const result = await getTreatmentPlanRequestById(Number(id));

      if (!result) {
        showAppAlert("خطأ", "فشل تحميل الخطة");
        setLoading(false);
        return;
      }

      setPlan(result);
      setLoading(false);
    } catch (error) {
      console.log("LOAD PLAN ERROR:", error);
      showAppAlert("خطأ", "حدث خطأ أثناء تحميل الخطة");
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlan();
  }, []);

  const updateForm = (itemId: number, field: string, value: string) => {
    setForms((prev) => ({
      ...prev,
      [itemId]: {
        ...(prev[itemId] || {}),
        [field]: value,
      },
    }));
  };

  const handlePickVideo = async (itemId: number) => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "video/*",
      copyToCacheDirectory: true,
    });

    if (!result.canceled) {
      setSelectedVideos((prev) => ({
        ...prev,
        [itemId]: result.assets[0],
      }));
    }
  };

  const handleSave = async (item: PlanItem) => {
    try {
      const token =
        (await AsyncStorage.getItem("doctorToken")) ||
        (await AsyncStorage.getItem("token"));

      const itemForm = forms[item.itemId] || {};
      const formData = new FormData();

      if (item.itemType === "individual_session") {
        formData.append("SessionCompleted", "true");
      }

      if (item.itemType === "video") {
        const video = selectedVideos[item.itemId];

        if (!video && !item.videoPath) {
          showAppAlert("تنبيه", "اختر فيديو أولاً");
          return;
        }

        if (video) {
          formData.append("VideoFile", {
            uri: video.uri,
            name: video.name || `video_${item.itemId}.mp4`,
            type: video.mimeType || "video/mp4",
          } as any);
        }
      }

      if (item.itemType === "activity") {
        if (!itemForm.activityInstructions?.trim()) {
          showAppAlert("تنبيه", "اكتب تعليمات النشاط أولاً");
          return;
        }

        formData.append(
          "ActivityInstructions",
          itemForm.activityInstructions || "",
        );
      }

      const response = await fetch(
        `${API_BASE_URL}/DoctorTreatmentPlanRequest/items/${item.itemId}/complete`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        },
      );

      const text = await response.text();

      console.log("SAVE ITEM STATUS:", response.status);
      console.log("SAVE ITEM RESPONSE:", text);

      if (!response.ok) {
        showAppAlert("خطأ", text || "فشل حفظ المحتوى");
        return;
      }

      showAppAlert("نجاح", "تم حفظ المحتوى");
      loadPlan();
    } catch (error) {
      console.log("SAVE ITEM ERROR:", error);
      showAppAlert("خطأ", "حدث خطأ أثناء حفظ المحتوى");
    }
  };

  const handleUnlockItem = async (item: PlanItem) => {
    const result = await unlockTreatmentPlanItem(item.itemId);

    if (!result) {
      showAppAlert("خطأ", "فشل فتح العنصر للمريض");
      return;
    }

    showAppAlert("تم", "تم فتح العنصر للمريض");
    loadPlan();
  };

  const handlePublish = async () => {
    try {
      const token =
        (await AsyncStorage.getItem("doctorToken")) ||
        (await AsyncStorage.getItem("token"));

      const planId = plan?.planRequestId || plan?.PlanRequestId || id;

      const response = await fetch(
        `${API_BASE_URL}/DoctorTreatmentPlanRequest/${planId}/publish`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const text = await response.text();

      console.log("PUBLISH STATUS:", response.status);
      console.log("PUBLISH RESPONSE:", text);

      if (!response.ok) {
        showAppAlert("خطأ", text || "فشل نشر الخطة");
        return;
      }

      showAppAlert("نجاح", "تم نشر الخطة العلاجية بنجاح");
      loadPlan();
    } catch (error) {
      console.log("PUBLISH PLAN ERROR:", error);
      showAppAlert("خطأ", "حدث خطأ أثناء نشر الخطة");
    }
  };

  const renderItem = (item: PlanItem) => {
    const isSession = item.itemType === "individual_session";

    return (
      <View key={item.itemId} style={styles.itemCard}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemTitle}>{item.title}</Text>

          <Text
            style={[
              styles.badge,
              item.isCompleted ? styles.doneBadge : styles.pendingBadge,
            ]}
          >
            {item.isCompleted ? "مكتمل" : "غير مكتمل"}
          </Text>
        </View>

        {item.content ? (
          <Text style={styles.itemText}>الوصف: {item.content}</Text>
        ) : null}

        {item.expectedEffect ? (
          <Text style={styles.itemText}>
            النتيجة المتوقعة: {item.expectedEffect}
          </Text>
        ) : null}

        {isSession && (
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              يتم تحديد موعد هذه الجلسة مع المريض من خلال المحادثة بعد الاشتراك.
            </Text>
          </View>
        )}

        {item.itemType === "video" && (
          <>
            <Text style={styles.label}>رفع الفيديو</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => handlePickVideo(item.itemId)}
            >
              <Text style={styles.buttonText}>
                {selectedVideos[item.itemId]
                  ? "تم اختيار الفيديو"
                  : "اختيار فيديو"}
              </Text>
            </TouchableOpacity>

            {item.videoPath ? (
              <Text style={styles.itemText}>الفيديو محفوظ مسبقًا</Text>
            ) : null}
          </>
        )}

        {item.itemType === "activity" && (
          <>
            <Text style={styles.label}>تعليمات النشاط</Text>

            <TextInput
              value={
                forms[item.itemId]?.activityInstructions ??
                item.activityInstructions ??
                ""
              }
              onChangeText={(value) =>
                updateForm(item.itemId, "activityInstructions", value)
              }
              placeholder="اكتب تفاصيل النشاط"
              multiline
              style={[styles.input, styles.textArea]}
            />
          </>
        )}

        {!item.isCompleted && (
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleSave(item)}
          >
            <Text style={styles.buttonText}>حفظ المحتوى</Text>
          </TouchableOpacity>
        )}

        {item.isCompleted && !item.isAvailable && (
          <TouchableOpacity
            style={styles.unlockButton}
            onPress={() => handleUnlockItem(item)}
          >
            <Text style={styles.unlockButtonText}>فتح للمريض</Text>
          </TouchableOpacity>
        )}

        {item.isAvailable && (
          <Text style={styles.availableText}>✅ متاح للمريض</Text>
        )}
      </View>
    );
  };

  const renderSection = (title: string, items?: PlanItem[]) => {
    if (!items || items.length === 0) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {items.map(renderItem)}
      </View>
    );
  };

  const allItemsCompleted = (plan?.stages || []).every((stage: any) =>
    [...(stage.videos || []), ...(stage.activities || [])].every(
      (item: any) => item.isCompleted,
    ),
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <BackButton />
        <Text style={styles.loading}>جاري تحميل الخطة...</Text>

        <AppAlert
          visible={alertVisible}
          title={alertTitle}
          message={alertMessage}
          buttonText="حسنًا"
          onClose={closeAppAlert}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>إكمال محتوى الخطة</Text>

        <Text style={styles.planTitle}>{plan?.title}</Text>

        {(plan?.stages || []).map((stage: Stage) => (
          <View key={stage.stageId} style={styles.stageCard}>
            <Text style={styles.stageTitle}>
              المرحلة {stage.stageNumber}: {stage.stageTitle}
            </Text>

            {stage.expectedGoal ? (
              <Text style={styles.stageGoal}>الهدف: {stage.expectedGoal}</Text>
            ) : null}

            {renderSection("الجلسات الفردية", stage.individualSessions)}
            {renderSection("الفيديوهات", stage.videos)}
            {renderSection("الأنشطة", stage.activities)}
          </View>
        ))}

        {allItemsCompleted ? (
          <TouchableOpacity
            style={styles.publishButton}
            onPress={handlePublish}
          >
            <Text style={styles.publishButtonText}>نشر الخطة العلاجية</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.warningText}>
            أكمل جميع العناصر حتى تتمكن من نشر الخطة
          </Text>
        )}
      </ScrollView>

      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        buttonText="حسنًا"
        onClose={closeAppAlert}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  content: {
    padding: 20,
  },

  loading: {
    padding: 20,
    fontSize: 16,
    textAlign: "center",
    color: "#64748B",
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#7C3AED",
    textAlign: "right",
    marginBottom: 8,
  },

  planTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 24,
  },

  stageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  stageTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },

  stageGoal: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    marginBottom: 16,
    lineHeight: 22,
  },

  section: {
    marginTop: 14,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#4F46E5",
    textAlign: "right",
    marginBottom: 10,
  },

  itemCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  itemHeader: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  itemTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
    flex: 1,
    textAlign: "right",
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: "800",
    overflow: "hidden",
    marginRight: 8,
  },

  doneBadge: {
    backgroundColor: "#DCFCE7",
    color: "#166534",
  },

  pendingBadge: {
    backgroundColor: "#FEF3C7",
    color: "#92400E",
  },

  itemText: {
    fontSize: 13,
    color: "#475569",
    textAlign: "right",
    lineHeight: 20,
    marginBottom: 8,
    marginTop: 8,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 6,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    textAlign: "right",
  },

  textArea: {
    minHeight: 110,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "#7C3AED",
    padding: 13,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 14,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  unlockButton: {
    backgroundColor: "#2563EB",
    padding: 13,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  unlockButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  availableText: {
    color: "#15803D",
    fontSize: 13,
    fontWeight: "800",
    textAlign: "right",
    marginTop: 10,
  },

  infoBox: {
    backgroundColor: "#EEF2FF",
    borderRadius: 14,
    padding: 12,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#C7D2FE",
  },

  infoText: {
    color: "#3730A3",
    fontSize: 13,
    fontWeight: "700",
    textAlign: "right",
    lineHeight: 21,
  },

  publishButton: {
    backgroundColor: "#10B981",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },

  publishButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  warningText: {
    textAlign: "center",
    color: "#EF4444",
    marginTop: 24,
    fontSize: 14,
    fontWeight: "600",
  },
});
