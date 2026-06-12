import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AppAlert from "../../components/AppAlert";
import BackButton from "../../components/BackButton";

import API_BASE_URL from "@/services/apiService";
import { createTreatmentPlanRequest } from "@/services/doctor";

export default function RequestPlanFinalScreen() {
  const params = useLocalSearchParams<{
    planTitle?: string;
    planDescription?: string;
    coverImage?: string;
    includeIndividualSessions?: string;
    includeVideos?: string;
    includeActivities?: string;
    individualSessionsCount?: string;
    videosCount?: string;
    activitiesCount?: string;
    stages?: string;
  }>();

  const [goals, setGoals] = useState("");
  const [price, setPrice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [goHomeAfterAlert, setGoHomeAfterAlert] = useState(false);

  const showAppAlert = (
    title: string,
    message: string,
    goHome: boolean = false,
  ) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setGoHomeAfterAlert(goHome);
    setAlertVisible(true);
  };

  const stages = useMemo(() => {
    try {
      return params.stages ? JSON.parse(String(params.stages)) : [];
    } catch {
      return [];
    }
  }, [params.stages]);

  const uploadPlanImage = async (planRequestId: number, imageUri: string) => {
    const token = await AsyncStorage.getItem("doctorToken");

    if (!token) {
      throw new Error("Token not found");
    }

    const formData = new FormData();

    const fileName = imageUri.split("/").pop() || "plan.jpg";
    const extension = fileName.split(".").pop()?.toLowerCase();

    const mimeType =
      extension === "png"
        ? "image/png"
        : extension === "webp"
          ? "image/webp"
          : "image/jpeg";

    formData.append("image", {
      uri: imageUri,
      name: fileName,
      type: mimeType,
    } as any);

    const response = await fetch(
      `${API_BASE_URL}/DoctorTreatmentPlanRequest/${planRequestId}/upload-image`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
        body: formData,
      },
    );

    const text = await response.text();

    console.log("UPLOAD PLAN IMAGE STATUS:", response.status);
    console.log("UPLOAD PLAN IMAGE RESPONSE:", text);

    if (!response.ok) {
      throw new Error(text || "فشل رفع صورة الخطة");
    }

    return text ? JSON.parse(text) : null;
  };

  const handleSubmit = async () => {
    if (submitting) return;

    if (!goals.trim() || !price.trim()) {
      showAppAlert("تنبيه", "يرجى تعبئة السعر والهدف النهائي");
      return;
    }

    try {
      setSubmitting(true);

      const doctorId = await AsyncStorage.getItem("doctorId");

      if (!doctorId) {
        showAppAlert("خطأ", "لم يتم العثور على بيانات الدكتور");
        return;
      }

      const cleanedStages = stages.map((stage: any) => {
        const individualSessions = stage.individualSessions || [];
        const videos = stage.videos || [];
        const activities = stage.activities || [];

        return {
          stageNumber: stage.stageNumber,
          stageTitle: stage.stageTitle || "",

          description: stage.description || "",
          expectedGoal: stage.description || "",
          stageDescription: stage.description || "",

          individualSessionsCount: individualSessions.length,
          videosCount: videos.length,
          activitiesCount: activities.length,

          individualSessions: individualSessions.map(
            (item: any, index: number) => ({
              itemType: "individual_session",
              itemNumber: index + 1,
              title: item.title || "",
              content: item.description || "",
              description: item.description || "",
              expectedEffect: item.expectedResult || "",
              expectedGoal: item.expectedResult || "",
              expectedResult: item.expectedResult || "",
            }),
          ),

          videos: videos.map((item: any, index: number) => ({
            itemType: "video",
            itemNumber: index + 1,
            title: item.title || "",
            content: item.description || "",
            description: item.description || "",
          })),

          activities: activities.map((item: any, index: number) => ({
            itemType: "activity",
            itemNumber: index + 1,
            title: item.title || "",
            content: item.description || "",
            description: item.description || "",
          })),
        };
      });

      const payload = {
        doctorId: Number(doctorId),

        title: params.planTitle || "",
        description: params.planDescription || "",

        coverImage: "",
        imagePath: "",

        goalsText: goals,
        price: Number(price),

        includeIndividualSessions: params.includeIndividualSessions === "true",
        includeVideos: params.includeVideos === "true",
        includeActivities: params.includeActivities === "true",

        totalIndividualSessions: cleanedStages.reduce(
          (sum: number, stage: any) => sum + stage.individualSessionsCount,
          0,
        ),

        totalVideos: cleanedStages.reduce(
          (sum: number, stage: any) => sum + stage.videosCount,
          0,
        ),

        totalActivities: cleanedStages.reduce(
          (sum: number, stage: any) => sum + stage.activitiesCount,
          0,
        ),

        stages: cleanedStages,
        phasesJson: JSON.stringify(cleanedStages),
      };

      console.log(
        "NEW TREATMENT PLAN PAYLOAD:",
        JSON.stringify(payload, null, 2),
      );

      const result = await createTreatmentPlanRequest(payload);

      if (!result) {
        showAppAlert("خطأ", "فشل إرسال الخطة العلاجية");
        return;
      }

      const planRequestId =
        Number(result.planRequestId) ||
        Number(result.PlanRequestId) ||
        Number(result.planId) ||
        Number(result.id);

      if (!planRequestId) {
        showAppAlert("خطأ", "تم إنشاء الخطة لكن لم يرجع رقم الطلب");
        return;
      }

      if (params.coverImage) {
        await uploadPlanImage(planRequestId, String(params.coverImage));
      }

      showAppAlert(
        "تم إرسال الطلب",
        "تم إرسال الخطة العلاجية بنجاح وهي الآن قيد المراجعة.",
        true,
      );
    } catch (error) {
      console.log("CREATE PLAN ERROR:", error);
      showAppAlert("خطأ", "حدث خطأ أثناء إرسال الخطة");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>السعر والهدف النهائي</Text>

          <Text style={styles.subtitle}>
            أضف الهدف النهائي من الخطة العلاجية وسعرها
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>الهدف النهائي من الخطة</Text>

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="اشرح النتائج المتوقعة من الخطة العلاجية"
            value={goals}
            onChangeText={setGoals}
            multiline
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>سعر الخطة</Text>

          <TextInput
            style={styles.input}
            placeholder="مثال: 25"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
          />
        </View>

        <TouchableOpacity
          style={[styles.button, submitting && styles.disabledButton]}
          activeOpacity={0.9}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.buttonText}>
            {submitting ? "جاري الإرسال..." : "إرسال الطلب"}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        buttonText="موافق"
        onClose={() => {
          setAlertVisible(false);

          if (goHomeAfterAlert) {
            router.replace("/doctor/home");
          }
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    marginBottom: 20,
    alignItems: "flex-start",
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
    textAlign: "left",
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
  },

  inputContainer: {
    marginBottom: 16,
    alignItems: "flex-start",
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 6,
  },

  input: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    textAlign: "right",
  },

  textArea: {
    minHeight: 180,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
