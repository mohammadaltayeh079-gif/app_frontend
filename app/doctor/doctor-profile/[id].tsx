import BackButton from "@/components/BackButton";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import API_BASE_URL from "../../../services/apiService";

export default function DoctorProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [openQuestionId, setOpenQuestionId] = useState<string | null>(null);

  const [doctor, setDoctor] = useState<any>(null);
  const [faqs, setFaqs] = useState<any[]>([]);

  useEffect(() => {
    const loadDoctor = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/Doctor/${id}`, {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        });

        const data = await response.json();

        setDoctor(data);
      } catch (error) {
        console.log("GET DOCTOR PROFILE ERROR:", error);
      }
    };

    if (id) {
      loadDoctor();
    }
  }, [id]);

  const toggleQuestion = (questionId: string) => {
    setOpenQuestionId((prev) => (prev === questionId ? null : questionId));
  };

  if (!doctor) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <BackButton />

        <View style={styles.headerCard}>
          <Image
            source={require("../../../assets/images/doctor_photo.png")}
            style={styles.doctorImage}
          />

          <Text style={styles.name}>{doctor.fullNameAr}</Text>

          <Text style={styles.role}>{doctor.specialty || "أخصائي نفسي"}</Text>

          <Text style={styles.bio}>طبيب متخصص في الدعم والصحة النفسية.</Text>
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

            <View style={styles.infoDivider} />

            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>⭐</Text>
              <Text style={styles.infoValue}>{doctor?.averageRating || 0}</Text>
              <Text style={styles.infoLabel}>التقييم</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}></View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>الشهادات</Text>

          {(doctor?.certificates || "")
            .split(",")
            .filter((x: string) => x.trim())
            .map((item: string, index: number) => (
              <View key={index} style={styles.certificateItem}>
                <Text style={styles.certificateBullet}>•</Text>

                <Text style={styles.certificateText}>{item}</Text>
              </View>
            ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>الأسئلة الشائعة</Text>

          {faqs.map((item: any) => {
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

                {isOpen && <Text style={styles.faqAnswer}>{item.answer}</Text>}
              </View>
            );
          })}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>رسالة طمأنينة من الدكتور</Text>

          <View style={styles.videoBox}>
            <Text style={styles.videoIcon}>▶</Text>

            <Text style={styles.videoTitle}>فيديو تعريفي قصير</Text>

            <Text style={styles.videoDesc}>
              يمكن هنا عرض فيديو قصير يطمئن فيه الدكتور المرضى ويعرّفهم بأسلوبه.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.bookButton}
          activeOpacity={0.9}
          onPress={() =>
            router.push({
              pathname: "/patient/payment" as any,
              params: {
                doctorId: String(doctor.doctorId),
                doctorName: doctor.fullNameAr,
                specialty: doctor.specialty,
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
    fontWeight: "800",
  },
});
