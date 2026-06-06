import API_BASE_URL from "@/services/apiService";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function ChooseDoctorScreen() {
  const [doctors, setDoctors] = useState<any[]>([]);

  const getImageUrl = (path?: string) => {
    if (!path) return "";

    if (path.startsWith("http")) {
      return path;
    }

    return `${API_BASE_URL.replace("/api", "")}${path}`;
  };

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/Doctor`, {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        });

        const data = await response.json();

        console.log("DOCTORS DATA:", data);

        setDoctors(data);
      } catch (error) {
        console.log("GET DOCTORS ERROR:", error);
      }
    };

    loadDoctors();
  }, []);

  const getDoctorId = (doctor: any) => {
    return doctor.doctorId ?? doctor.doctor_id;
  };

  const getDoctorName = (doctor: any) => {
    return doctor.fullNameAr ?? doctor.full_name_ar ?? "دكتور";
  };

  const getDoctorSpecialty = (doctor: any) => {
    return doctor.specialtyName ?? doctor.specialty ?? "أخصائي نفسي";
  };

  const getDoctorImage = (doctor: any) => {
    return getImageUrl(
      doctor.profileImage || doctor.ProfileImage || doctor.profile_image,
    );
  };

  const goToPayment = (doctor: any) => {
    const selectedDoctorId = getDoctorId(doctor);
    const selectedDoctorName = getDoctorName(doctor);
    const selectedSpecialty = getDoctorSpecialty(doctor);

    router.push({
      pathname: "/patient/payment" as any,
      params: {
        doctorId: String(selectedDoctorId),
        doctorName: selectedDoctorName,
        specialty: selectedSpecialty,
      },
    });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <BackButton />
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.8}>
          <Text style={styles.backText}>↩ العودة</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.heroCard}>
        <Text style={styles.title}>اختيار دكتور</Text>

        <Text style={styles.subtitle}>
          اختر المعالج الأنسب لك وابدأ رحلتك في بيئة آمنة ومريحة
        </Text>
      </View>

      {doctors.length === 0 ? (
        <Text style={styles.emptyText}>لا يوجد أطباء متاحون حاليًا</Text>
      ) : (
        doctors.map((doctor) => {
          const doctorId = getDoctorId(doctor);
          const doctorName = getDoctorName(doctor);
          const specialty = getDoctorSpecialty(doctor);
          const doctorImageUrl = getDoctorImage(doctor);

          return (
            <TouchableOpacity
              key={String(doctorId)}
              style={styles.doctorCard}
              activeOpacity={0.9}
              onPress={() =>
                router.push({
                  pathname: "/patient/doctor-profile/[id]" as any,
                  params: { id: String(doctorId) },
                })
              }
            >
              <Image
                source={
                  doctorImageUrl
                    ? { uri: doctorImageUrl }
                    : require("../../assets/images/doctor_photo.png")
                }
                style={styles.doctorImage}
              />

              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>{doctorName}</Text>

                <Text style={styles.doctorSpecialty}>{specialty}</Text>

                <View style={styles.metaRow}>
                  <Text style={styles.metaText}>
                    ⭐{" "}
                    {Number(
                      doctor.averageRating ||
                        doctor.AverageRating ||
                        doctor.rating ||
                        0,
                    ).toFixed(1)}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.button}
                  activeOpacity={0.9}
                  onPress={() => goToPayment(doctor)}
                >
                  <Text style={styles.buttonText}>اختيار هذا الدكتور</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFFFFF",
    padding: 24,
  },

  headerRow: {
    marginTop: 10,
    marginBottom: 16,
    alignItems: "flex-end",
  },

  backText: {
    fontSize: 14,
    color: "#7C3AED",
    fontWeight: "800",
  },

  heroCard: {
    backgroundColor: "#F8F5FF",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E9DDFC",
    marginBottom: 22,
  },

  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#2E1065",
    textAlign: "right",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#6B5A8E",
    textAlign: "right",
    lineHeight: 24,
  },

  emptyText: {
    textAlign: "center",
    color: "#6B7280",
    fontSize: 15,
    marginTop: 40,
  },

  doctorCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E9DDFC",
    marginBottom: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
  },

  doctorImage: {
    width: 82,
    height: 82,
    borderRadius: 20,
    marginLeft: 14,
    backgroundColor: "#F3EDFC",
  },

  doctorInfo: {
    flex: 1,
    alignItems: "flex-end",
  },

  doctorName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1F1147",
    marginBottom: 4,
    textAlign: "right",
  },

  doctorSpecialty: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
    textAlign: "right",
  },

  metaRow: {
    flexDirection: "row-reverse",
    gap: 12,
    marginBottom: 10,
  },

  metaText: {
    fontSize: 13,
    color: "#7C3AED",
    fontWeight: "700",
  },

  button: {
    backgroundColor: "#7C3AED",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
});
