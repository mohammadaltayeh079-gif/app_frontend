import BackButton from "@/components/BackButton";
import API_BASE_URL from "@/services/apiService";
import { getDoctorById, uploadDoctorIntroVideo } from "@/services/doctor";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as DocumentPicker from "expo-document-picker";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type FAQItem = {
  id: string;
  question: string;
  answer: string;
};
export default function DoctorProfileScreen() {
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(null);
  const [doctor, setDoctor] = useState<any>(null);

  const [faqData, setFaqData] = useState<FAQItem[]>([]);
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [uploadingVideo, setUploadingVideo] = useState(false);

  const toggleQuestion = (id: string) => {
    setOpenQuestionId((prev) => (prev === id ? null : id));
  };
  const addFaq = async () => {
    if (!newQuestion.trim() || !newAnswer.trim()) {
      return;
    }

    try {
      const doctorId = await AsyncStorage.getItem("doctorId");

      await fetch(`${API_BASE_URL}/DoctorFaq`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          doctorId: Number(doctorId),
          question: newQuestion,
          answer: newAnswer,
        }),
      });

      setNewQuestion("");
      setNewAnswer("");

      await loadFaqs(Number(doctorId));
    } catch (error) {
      console.log("FAQ SAVE ERROR:", error);
    }
  };

  const getImageUrl = (path?: string) => {
    if (!path) return "";

    if (path.startsWith("http")) {
      return path;
    }

    return `${API_BASE_URL.replace("/api", "")}${path}`;
  };

  const loadFaqs = async (doctorId: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/DoctorFaq/${doctorId}`);
      const data = await response.json();

      setFaqData(
        data.map((item: any) => ({
          id: item.faqId.toString(),
          question: item.question,
          answer: item.answer,
        })),
      );
    } catch (error) {
      console.log("FAQ LOAD ERROR:", error);
    }
  };

  useEffect(() => {
    const loadDoctor = async () => {
      const doctorId = await AsyncStorage.getItem("doctorId");

      if (!doctorId) return;

      const data = await getDoctorById(Number(doctorId));

      console.log("PROFILE DATA:", data);

      if (data) {
        setDoctor(data);
      }

      await loadFaqs(Number(doctorId));
    };

    loadDoctor();
  }, []);

  const profileImageUrl = getImageUrl(
    doctor?.profileImage || doctor?.ProfileImage || doctor?.profile_image,
  );
  const introVideoPath = doctor?.introVideoPath || doctor?.intro_video_path;

  const introVideoUrl = introVideoPath ? getImageUrl(introVideoPath) : "";

  const player = useVideoPlayer(introVideoUrl, (player) => {
    player.loop = false;
  });
  const certificates: string[] = doctor?.certificates
    ? JSON.parse(doctor.certificates)
    : [];
  const handlePickIntroVideo = async () => {
    try {
      const doctorId = await AsyncStorage.getItem("doctorId");

      if (!doctorId) return;

      const result = await DocumentPicker.getDocumentAsync({
        type: "video/*",
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const video = result.assets[0];

      setUploadingVideo(true);

      const response = await uploadDoctorIntroVideo(
        Number(doctorId),
        video.uri,
      );

      if (!response) {
        alert("فشل رفع الفيديو");
        return;
      }

      alert("تم رفع الفيديو التعريفي بنجاح");

      const data = await getDoctorById(Number(doctorId));
      setDoctor(data);
    } catch (error) {
      console.log("INTRO VIDEO PICK ERROR:", error);
      alert("حدث خطأ أثناء رفع الفيديو");
    } finally {
      setUploadingVideo(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerCard}>
          <Image
            source={
              profileImageUrl
                ? { uri: profileImageUrl }
                : require("../../assets/images/doctor_photo.png")
            }
            style={styles.doctorImage}
          />

          <Text style={styles.name}>
            {doctor?.fullNameAr || "جاري التحميل..."}
          </Text>

          <Text style={styles.role}>{doctor?.specialty || "التخصص"}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>💼</Text>
              <Text style={styles.infoValue}>
                {doctor?.yearsOfExperience || doctor?.years_of_experience || 0}{" "}
                سنوات
              </Text>
              <Text style={styles.infoLabel}>الخبرة</Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>⭐</Text>
              <Text style={styles.infoValue}>0.0</Text>
              <Text style={styles.infoLabel}>التقييم</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>الشهادات</Text>
          {certificates.map((item, index) => (
            <View key={index} style={styles.certificateItem}>
              <Text style={styles.certificateBullet}>•</Text>
              <Text style={styles.certificateText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>الأسئلة الشائعة</Text>

          <TextInput
            style={styles.input}
            placeholder="اكتب السؤال"
            value={newQuestion}
            onChangeText={setNewQuestion}
            placeholderTextColor="#94A3B8"
            textAlign="right"
          />

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="اكتب الإجابة"
            value={newAnswer}
            onChangeText={setNewAnswer}
            placeholderTextColor="#94A3B8"
            multiline
            textAlign="right"
          />

          <TouchableOpacity style={styles.addButton} onPress={addFaq}>
            <Text style={styles.addButtonText}>+ إضافة سؤال</Text>
          </TouchableOpacity>

          {faqData.length === 0 ? (
            <Text style={styles.emptyText}>لا توجد أسئلة شائعة بعد</Text>
          ) : (
            faqData.map((item) => {
              const isOpen = openQuestionId === item.id;

              return (
                <View key={item.id} style={styles.faqItem}>
                  <TouchableOpacity
                    style={styles.faqQuestionRow}
                    activeOpacity={0.85}
                    onPress={() => toggleQuestion(item.id)}
                  >
                    <Text style={styles.faqArrow}>{isOpen ? "⌃" : "⌄"}</Text>
                    <Text style={styles.faqQuestion}>{item.question}</Text>
                  </TouchableOpacity>

                  {isOpen && (
                    <Text style={styles.faqAnswer}>{item.answer}</Text>
                  )}
                </View>
              );
            })
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>رسالة طمأنينة من الدكتور</Text>

          <View style={styles.videoBox}>
            {introVideoUrl ? (
              <VideoView
                style={styles.introVideo}
                player={player}
                allowsFullscreen
                allowsPictureInPicture
              />
            ) : (
              <>
                <Text style={styles.videoIcon}>▶️</Text>
                <Text style={styles.videoTitle}>لا يوجد فيديو تعريفي بعد</Text>
                <Text style={styles.videoDesc}>
                  يمكنك رفع فيديو قصير يعرّف المرضى بأسلوبك ويطمئنهم قبل التواصل
                  معك.
                </Text>
              </>
            )}

            <TouchableOpacity
              style={styles.addButton}
              onPress={handlePickIntroVideo}
              disabled={uploadingVideo}
            >
              <Text style={styles.addButtonText}>
                {uploadingVideo
                  ? "جاري الرفع..."
                  : introVideoUrl
                    ? "تعديل الفيديو"
                    : "رفع فيديو"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 36,
  },

  headerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 22,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },
  doctorImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 14,
    backgroundColor: "#E2E8F0",
  },
  name: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
    textAlign: "center",
  },
  role: {
    fontSize: 15,
    fontWeight: "700",
    color: "#4F46E5",
    marginBottom: 14,
    textAlign: "center",
  },
  bio: {
    fontSize: 14,
    lineHeight: 26,
    color: "#64748B",
    textAlign: "center",
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: "row-reverse",
    alignItems: "stretch",
  },
  infoItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  infoDivider: {
    width: 1,
    backgroundColor: "#E2E8F0",
    marginHorizontal: 8,
  },
  infoIcon: {
    fontSize: 22,
    marginBottom: 6,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "center",
  },
  infoLabel: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 14,
  },

  tagsContainer: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 10,
  },
  tag: {
    backgroundColor: "#EEF2FF",
    borderColor: "#C7D2FE",
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  tagText: {
    color: "#3730A3",
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
  },

  certificateItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: 10,
  },
  certificateBullet: {
    fontSize: 18,
    color: "#4F46E5",
    marginLeft: 8,
  },
  certificateText: {
    flex: 1,
    fontSize: 14,
    color: "#334155",
    textAlign: "right",
    lineHeight: 24,
  },

  faqItem: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    backgroundColor: "#F8FAFC",
  },
  faqQuestionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  faqArrow: {
    fontSize: 18,
    color: "#4F46E5",
    marginLeft: 10,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
    textAlign: "right",
  },
  faqAnswer: {
    marginTop: 10,
    fontSize: 14,
    color: "#64748B",
    lineHeight: 24,
    textAlign: "right",
  },

  videoBox: {
    backgroundColor: "#EEF2FF",
    borderRadius: 22,
    padding: 22,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#C7D2FE",
  },
  videoIcon: {
    fontSize: 34,
    color: "#4F46E5",
    marginBottom: 8,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#312E81",
    marginBottom: 8,
    textAlign: "center",
  },
  videoDesc: {
    fontSize: 13,
    color: "#4338CA",
    textAlign: "center",
    lineHeight: 22,
  },

  ratingCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
    alignItems: "center",
  },
  ratingRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
  },
  ratingNumber: {
    fontSize: 32,
    fontWeight: "900",
    color: "#0F172A",
  },
  ratingStars: {
    fontSize: 24,
    color: "#F59E0B",
  },
  ratingSubtext: {
    marginTop: 8,
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
  },

  reviewCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 12,
  },
  reviewTopRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  reviewRating: {
    fontSize: 14,
    fontWeight: "700",
    color: "#F59E0B",
  },
  reviewName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
  },
  reviewComment: {
    fontSize: 14,
    lineHeight: 24,
    color: "#475569",
    textAlign: "right",
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 14,
    padding: 12,
    fontSize: 14,
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 10,
  },

  textArea: {
    minHeight: 90,
    textAlignVertical: "top",
  },

  addButton: {
    backgroundColor: "#7C3AED",
    padding: 13,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 14,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  emptyText: {
    color: "#64748B",
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
  },
  introVideo: {
    width: "100%",
    height: 220,
    borderRadius: 18,
    marginBottom: 14,
    backgroundColor: "#0F172A",
  },
});
