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
    if (path.startsWith("http")) return path;
    return `${API_BASE_URL.replace("/api", "")}${path}`;
  };

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/Doctor`, {
          headers: { "ngrok-skip-browser-warning": "true" },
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

  const getDoctorId = (doctor: any) => doctor.doctorId ?? doctor.doctor_id;

  const getDoctorName = (doctor: any) =>
    doctor.fullNameAr ?? doctor.full_name_ar ?? "دكتور";

  const getDoctorSpecialty = (doctor: any) =>
    doctor.specialtyName ?? doctor.specialty ?? "أخصائي نفسي";

  const getDoctorImage = (doctor: any) =>
    getImageUrl(
      doctor.profileImage || doctor.ProfileImage || doctor.profile_image,
    );

  const goToPayment = (doctor: any) => {
    router.push({
      pathname: "/patient/payment" as any,
      params: {
        doctorId: String(getDoctorId(doctor)),
        doctorName: getDoctorName(doctor),
        specialty: getDoctorSpecialty(doctor),
      },
    });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}></View>
      <BackButton />
      <View style={styles.pageHeader}>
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
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 36,
  },

  headerRow: {
    marginTop: -5,
    marginBottom: 25,
    alignItems: "flex-start",
  },

  pageHeader: {
    marginTop: 0,
    marginBottom: 25,
    alignItems: "flex-start",
  },

  title: {
    width: "100%",
    fontSize: 30,
    fontWeight: "900",
    color: "#2E1065",
    textAlign: "left",
    marginBottom: 28,
  },

  subtitle: {
    width: "100%",
    fontSize: 15,
    color: "#6B5A8E",
    textAlign: "left",
    lineHeight: 20,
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
    width: "100%",
    fontSize: 18,
    fontWeight: "800",
    color: "#1F1147",
    marginBottom: 4,
    textAlign: "left",
  },

  doctorSpecialty: {
    width: "100%",
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
    textAlign: "left",
  },

  metaRow: {
    width: "100%",
    flexDirection: "row-reverse",
    marginBottom: 10,
  },

  metaText: {
    fontSize: 13,
    color: "#7C3AED",
    fontWeight: "700",
    textAlign: "left",
  },

  button: {
    backgroundColor: "#7C3AED",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignSelf: "flex-end",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
});
