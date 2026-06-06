import API_BASE_URL from "@/services/apiService";
import { router, useLocalSearchParams } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../../components/BackButton";

export default function DoctorProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [doctor, setDoctor] = useState<any>(null);
  const [certificates, setCertificates] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(null);

  const getFileUrl = (path?: string) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `${API_BASE_URL.replace("/api", "")}${path}`;
  };

  const videoUrl = getFileUrl(
    doctor?.introVideoPath ||
      doctor?.IntroVideoPath ||
      doctor?.intro_video_path,
  );

  const player = useVideoPlayer(videoUrl || null, (player) => {
    player.loop = false;
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const doctorRes = await fetch(`${API_BASE_URL}/Doctor/${id}`, {
          headers: { "ngrok-skip-browser-warning": "true" },
        });

        const doctorData = await doctorRes.json();
        setDoctor(doctorData);

        const faqRes = await fetch(`${API_BASE_URL}/DoctorFaq/${id}`, {
          headers: { "ngrok-skip-browser-warning": "true" },
        });

        if (faqRes.ok) {
          const faqData = await faqRes.json();
          setFaqs(Array.isArray(faqData) ? faqData : []);
        }
      } catch (error) {
        console.log("PATIENT DOCTOR PROFILE ERROR:", error);
      }
    };

    if (id) loadData();
  }, [id]);

  if (!doctor) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.loadingText}>جاري تحميل بيانات الدكتور...</Text>
      </SafeAreaView>
    );
  }

  const doctorId = doctor.doctorId || doctor.DoctorId || id;

  const profileImageUrl = getFileUrl(
    doctor.profileImage || doctor.ProfileImage || doctor.profile_image,
  );

  const doctorName =
    doctor.fullNameAr || doctor.FullNameAr || doctor.fullName || "دكتور نفسي";

  const specialty =
    doctor.specialty ||
    doctor.Specialty ||
    doctor.specialization ||
    "أخصائي نفسي";

  const yearsOfExperience =
    doctor.yearsOfExperience ||
    doctor.YearsOfExperience ||
    doctor.experienceYears ||
    0;

  const averageRating =
    doctor.averageRating || doctor.AverageRating || doctor.rating || 0;

  const toggleQuestion = (questionId: string) => {
    setOpenQuestionId((prev) => (prev === questionId ? null : questionId));
  };
  const certificatesText = doctor.certificates || doctor.Certificates || "";

  const certificatesList = certificatesText
    ? certificatesText
        .split(/\r?\n|،|,/)
        .map((item: string) => item.trim())
        .filter((item: string) => item.length > 0)
    : [];
  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>↩ العودة</Text>
        </TouchableOpacity>

        <View style={styles.headerCard}>
          <Image
            source={
              profileImageUrl
                ? { uri: profileImageUrl }
                : require("../../../assets/images/doctor_photo.png")
            }
            style={styles.doctorImage}
          />

          <Text style={styles.name}>{doctorName}</Text>
          <Text style={styles.role}>{specialty}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>💼</Text>
              <Text style={styles.infoValue}>{yearsOfExperience} سنوات</Text>
              <Text style={styles.infoLabel}>الخبرة</Text>
            </View>

            <View style={styles.infoDivider} />

            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>⭐</Text>
              <Text style={styles.infoValue}>
                {Number(averageRating).toFixed(1)}
              </Text>
              <Text style={styles.infoLabel}>التقييم</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>الشهادات</Text>

          {certificatesList.length > 0 ? (
            certificatesList.map((item: string, index: number) => (
              <View key={index} style={styles.certificateItem}>
                <Text style={styles.certificateBullet}>•</Text>
                <Text style={styles.certificateText}>{item}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>لا توجد شهادات مضافة حالياً</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>الأسئلة الشائعة</Text>

          {faqs.length > 0 ? (
            faqs.map((item: any, index: number) => {
              const faqId = String(item.id || item.faqId || index);
              const isOpen = openQuestionId === faqId;

              return (
                <View key={faqId} style={styles.faqItem}>
                  <TouchableOpacity
                    style={styles.faqQuestionRow}
                    onPress={() => toggleQuestion(faqId)}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.faqArrow}>{isOpen ? "⌃" : "⌄"}</Text>
                    <Text style={styles.faqQuestion}>
                      {item.question || item.Question}
                    </Text>
                  </TouchableOpacity>

                  {isOpen && (
                    <Text style={styles.faqAnswer}>
                      {item.answer || item.Answer}
                    </Text>
                  )}
                </View>
              );
            })
          ) : (
            <Text style={styles.emptyText}>لا توجد أسئلة شائعة حالياً</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>الفيديو التعريفي</Text>

          {videoUrl ? (
            <VideoView
              player={player}
              style={styles.video}
              allowsFullscreen
              allowsPictureInPicture
            />
          ) : (
            <View style={styles.videoBox}>
              <Text style={styles.videoIcon}>▶</Text>
              <Text style={styles.videoTitle}>لا يوجد فيديو تعريفي حالياً</Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.bookButton}
          activeOpacity={0.9}
          onPress={() =>
            router.push({
              pathname: "/patient/payment" as any,
              params: {
                doctorId: String(doctorId),
                doctorName,
                specialty,
              },
            })
          }
        >
          <Text style={styles.bookButtonText}>اختيار هذا الدكتور</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FAFC" },
  container: { flex: 1 },
  contentContainer: { padding: 20, paddingBottom: 36 },

  loadingText: {
    marginTop: 60,
    textAlign: "center",
    fontSize: 16,
    color: "#64748B",
    fontWeight: "700",
  },

  backButton: {
    marginBottom: 14,
    alignSelf: "flex-end",
  },

  backButtonText: {
    fontSize: 14,
    color: "#7C3AED",
    fontWeight: "800",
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
    width: 115,
    height: 115,
    borderRadius: 58,
    marginBottom: 14,
    backgroundColor: "#E2E8F0",
  },

  name: {
    fontSize: 24,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 6,
    textAlign: "center",
  },

  role: {
    fontSize: 15,
    fontWeight: "800",
    color: "#4F46E5",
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
    fontSize: 16,
    fontWeight: "900",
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
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 14,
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

  emptyText: {
    fontSize: 14,
    color: "#94A3B8",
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
    fontWeight: "800",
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

  video: {
    width: "100%",
    height: 210,
    borderRadius: 20,
    backgroundColor: "#000",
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
    textAlign: "center",
  },

  bookButton: {
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 6,
  },

  bookButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
});
