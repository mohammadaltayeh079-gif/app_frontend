import { getDoctorCourseRequests } from "@/services/doctor";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function DoctorCoursesScreen() {
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const doctorId = await AsyncStorage.getItem("doctorId");

      if (!doctorId) return;

      const data = await getDoctorCourseRequests(Number(doctorId));

      const publishedCourses = Array.isArray(data)
        ? data.filter(
            (item: any) =>
              item.status?.toString().trim().toLowerCase() === "published",
          )
        : [];

      setCourses(publishedCourses);
    } catch (error) {
      console.log("LOAD COURSES ERROR:", error);
      setCourses([]);
    }
  };

  const goToManage = (courseRequestId: number) => {
    router.push({
      pathname: "/doctor/doctor-course-manage/[id]" as any,
      params: {
        id: String(courseRequestId),
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <Text style={styles.title}>الدورات</Text>

      <Text style={styles.subtitle}>
        عرض الدورات المنشورة ومتابعة تفاصيل كل دورة
      </Text>

      <View style={styles.countCard}>
        <Text style={styles.countNumber}>{courses.length}</Text>
        <Text style={styles.countLabel}>إجمالي الدورات المنشورة</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {courses.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>لا توجد دورات منشورة حاليًا</Text>
          </View>
        ) : (
          courses.map((course, index) => {
            const courseRequestId =
              course.courseRequestId ?? course.CourseRequestId ?? index;

            return (
              <View key={String(courseRequestId)} style={styles.card}>
                <View style={styles.cardTopRow}>
                  <View style={[styles.statusBadge, styles.openBadge]}>
                    <Text
                      style={[styles.statusBadgeText, styles.openBadgeText]}
                    >
                      منشورة
                    </Text>
                  </View>

                  <Text style={styles.courseName}>
                    {course.title || course.Title || "دورة"}
                  </Text>
                </View>

                <View style={styles.descriptionBox}>
                  <Text style={styles.descriptionLabel}>الوصف:</Text>
                  <Text style={styles.descriptionText}>
                    {course.description || course.Description || "لا يوجد وصف"}
                  </Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>عدد المشتركين:</Text>
                  <Text style={styles.infoValue}>
                    {course.subscribers || course.Subscribers || 0}
                  </Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>عدد المراحل:</Text>
                  <Text style={styles.infoValue}>
                    {course.stages?.length || course.Stages?.length || 0}
                  </Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>السعر:</Text>
                  <Text style={styles.infoValue}>
                    {course.price || course.Price || 0} JD
                  </Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>تاريخ الإنشاء:</Text>
                  <Text style={styles.infoValue}>
                    {(course.createdAt || course.CreatedAt)?.split("T")[0] ||
                      "-"}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.detailsButton}
                  activeOpacity={0.9}
                  onPress={() => goToManage(Number(courseRequestId))}
                >
                  <Text style={styles.detailsButtonText}>إدارة الدورة</Text>
                </TouchableOpacity>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 24,
  },

  title: {
    marginTop: 20,
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
    marginBottom: 16,
  },

  countCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    marginBottom: 16,
  },

  countNumber: {
    fontSize: 24,
    fontWeight: "800",
    color: "#4F46E5",
    marginBottom: 4,
  },

  countLabel: {
    fontSize: 13,
    color: "#475569",
    fontWeight: "600",
  },

  scrollContent: {
    paddingBottom: 20,
  },

  emptyBox: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
  },

  emptyText: {
    color: "#64748B",
    fontWeight: "700",
    textAlign: "center",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
  },

  cardTopRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },

  courseName: {
    flex: 1,
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  statusBadge: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
  },

  statusBadgeText: {
    fontSize: 12,
    fontWeight: "700",
  },

  openBadge: {
    backgroundColor: "#DCFCE7",
  },

  openBadgeText: {
    color: "#15803D",
  },

  descriptionBox: {
    marginBottom: 12,
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  descriptionLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#334155",
    textAlign: "right",
    marginBottom: 6,
  },

  descriptionText: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
  },

  infoRow: {
    flexDirection: "row-reverse",
    marginBottom: 8,
  },

  infoLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#334155",
    marginLeft: 6,
  },

  infoValue: {
    fontSize: 14,
    color: "#64748B",
  },

  detailsButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },

  detailsButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 14,
  },
});
