import API_BASE_URL from "@/services/apiService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import AppAlert from "../../../components/AppAlert";
import BackButton from "../../../components/BackButton";

function VideoBox({ videoPath }: { videoPath: string }) {
  const videoUrl =
    videoPath?.startsWith("http") || videoPath?.startsWith("file")
      ? videoPath
      : `${API_BASE_URL.replace("/api", "")}${
          videoPath.startsWith("/") ? videoPath : `/${videoPath}`
        }`;

  const player = useVideoPlayer(videoUrl, (player) => {
    player.loop = false;
  });

  return (
    <VideoView
      player={player}
      style={styles.video}
      nativeControls
      allowsFullscreen
      allowsPictureInPicture
    />
  );
}

export default function TreatmentPlanItemScreen() {
  const { id, planId, itemType, title, content, expectedEffect, videoPath } =
    useLocalSearchParams<{
      id: string;
      planId: string;
      itemType: string;
      title: string;
      content: string;
      expectedEffect: string;
      videoPath?: string;
    }>();

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [goBackAfterAlert, setGoBackAfterAlert] = useState(false);

  const showMessage = (
    title: string,
    message: string,
    goBack: boolean = false,
  ) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setGoBackAfterAlert(goBack);
    setAlertVisible(true);
  };

  const closeAlert = () => {
    setAlertVisible(false);

    if (goBackAfterAlert) {
      setGoBackAfterAlert(false);
      router.back();
    }
  };

  const completeItem = async () => {
    try {
      const patientId = await AsyncStorage.getItem("patientId");

      if (!patientId) {
        showMessage("خطأ", "لم يتم العثور على بيانات المريض");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/DoctorTreatmentPlanRequest/patient-complete-item/${planId}/${patientId}/${id}`,
        {
          method: "PUT",
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      const text = await response.text();

      console.log("COMPLETE ITEM STATUS:", response.status);
      console.log("COMPLETE ITEM RESPONSE:", text);

      if (!response.ok) {
        showMessage("خطأ", text || "فشل تسجيل الإنجاز");
        return;
      }

      showMessage("تم", "تم تسجيل الإنجاز بنجاح", true);
    } catch (error) {
      console.log("COMPLETE ITEM ERROR:", error);
      showMessage("خطأ", "حدث خطأ أثناء تسجيل الإنجاز");
    }
  };

  const typeLabel =
    itemType === "video"
      ? "فيديو علاجي"
      : itemType === "individual_session"
        ? "جلسة فردية"
        : itemType === "group_session"
          ? "جلسة جماعية"
          : itemType === "activity"
            ? "نشاط علاجي"
            : "عنصر علاجي";

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.type}>{typeLabel}</Text>
        <Text style={styles.title}>{title}</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>شرح العنصر</Text>
          <Text style={styles.paragraph}>{content || "لا يوجد وصف مضاف"}</Text>
        </View>

        {itemType === "video" && videoPath ? (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>الفيديو</Text>
            <VideoBox videoPath={String(videoPath)} />
          </View>
        ) : null}

        {itemType === "individual_session" ? (
          <>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>تعليمات الجلسة</Text>
              <Text style={styles.paragraph}>
                هذه جلسة فردية ضمن الخطة العلاجية. اقرأ تفاصيل الجلسة، ثم تابع
                مع الطبيب حسب الموعد أو التعليمات المحددة.
              </Text>
            </View>

            <View style={styles.noteBox}>
              <Text style={styles.noteTitle}>ملاحظة مهمة</Text>

              <Text style={styles.noteText}>
                الرجاء عدم الضغط على تم الإنجاز أو الانتقال إلى المرحلة التالية
                إلا بعد مراسلة الطبيب وحجز الجلسة الفردية وإتمامها.
              </Text>
            </View>
          </>
        ) : null}

        {itemType === "activity" ? (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>تعليمات النشاط</Text>
            <Text style={styles.paragraph}>
              نفّذ النشاط المطلوب بهدوء، ثم اضغط على زر تم الإنجاز بعد الانتهاء
              منه.
            </Text>
          </View>
        ) : null}

        {expectedEffect ? (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>الأثر المتوقع</Text>
            <Text style={styles.paragraph}>{expectedEffect}</Text>
          </View>
        ) : null}

        <TouchableOpacity style={styles.completeButton} onPress={completeItem}>
          <Text style={styles.completeButtonText}>تم الإنجاز</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>رجوع</Text>
        </TouchableOpacity>
      </ScrollView>

      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        buttonText="حسنًا"
        onClose={closeAlert}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    padding: 18,
    paddingBottom: 40,
  },
  type: {
    fontSize: 14,
    color: "#4F46E5",
    fontWeight: "800",
    textAlign: "right",
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 18,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 28,
    color: "#475569",
    textAlign: "right",
  },
  video: {
    width: "100%",
    height: 230,
    borderRadius: 16,
    backgroundColor: "#000",
  },
  completeButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 8,
  },
  completeButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
  backButton: {
    paddingVertical: 15,
    alignItems: "center",
  },
  backButtonText: {
    color: "#4F46E5",
    fontSize: 15,
    fontWeight: "800",
  },
  noteBox: {
    backgroundColor: "#FEF3C7",
    borderWidth: 1,
    borderColor: "#FCD34D",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },

  noteTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#92400E",
    textAlign: "right",
    marginBottom: 8,
  },

  noteText: {
    fontSize: 14,
    lineHeight: 24,
    color: "#78350F",
    textAlign: "right",
  },
});
