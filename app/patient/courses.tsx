import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";
import API_BASE_URL from "../../services/apiService";
export default function CoursesScreen() {
  const [courses, setCourses] = useState<any[]>([]);
  const [myCourses, setMyCourses] = useState<any[]>([]);
  const [selectedTab, setSelectedTab] = useState<"all" | "my">("all");

  const loadCourses = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/DoctorCourseRequest/published`,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      const data = await response.json();

      console.log("PUBLISHED COURSES:", data);

      setCourses(data);
    } catch (error) {
      console.log("LOAD COURSES ERROR:", error);
    }
  };
  const loadMyCourses = async () => {
    try {
      const patientId = await AsyncStorage.getItem("patientId");

      if (!patientId) return;

      const response = await fetch(
        `${API_BASE_URL}/CourseEnrollment/patient/${patientId}`,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      const data = await response.json();

      console.log("MY COURSES:", data);

      setMyCourses(data);
    } catch (error) {
      console.log("LOAD MY COURSES ERROR:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadCourses();
      loadMyCourses();
    }, []),
  );

  const openCourse = (id: string) => {
    console.log("OPEN COURSE ID:", id);

    router.push({
      pathname: "/patient/course-details/[id]" as any,
      params: { id },
    });
  };
  const getCourseId = (item: any) =>
    String(
      item.courseRequestId ||
        item.CourseRequestId ||
        item.course_request_id ||
        item.courseId ||
        item.CourseId ||
        item.course_id ||
        item.id ||
        item.Id,
    );

  const myCourseIds = myCourses.map(getCourseId);

  const availableCourses = courses.filter(
    (item) => !myCourseIds.includes(getCourseId(item)),
  );
  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />
      <View style={styles.container}>
        <Text style={styles.headerTitle}>الدورات العلاجية</Text>

        <Text style={styles.headerSubtitle}>
          اكتشف دورات متخصصة تساعدك على فهم نفسك وتحسين صحتك النفسية
        </Text>
        <View style={styles.tabsRow}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={[
              styles.tabCard,
              selectedTab === "my" && styles.activeTabCard,
            ]}
            onPress={() => setSelectedTab("my")}
          >
            <Text
              style={[
                styles.tabTitle,
                selectedTab === "my" && styles.activeTabTitle,
              ]}
            >
              كورساتي
            </Text>

            <Text
              style={[
                styles.tabSubtitle,
                selectedTab === "my" && styles.activeTabSubtitle,
              ]}
            >
              الكورسات المشترَك بها
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            style={[
              styles.tabCard,
              selectedTab === "all" && styles.activeTabCard,
            ]}
            onPress={() => setSelectedTab("all")}
          >
            <Text
              style={[
                styles.tabTitle,
                selectedTab === "all" && styles.activeTabTitle,
              ]}
            >
              اختر كورس
            </Text>

            <Text
              style={[
                styles.tabSubtitle,
                selectedTab === "all" && styles.activeTabSubtitle,
              ]}
            >
              جميع الكورسات المتوفرة
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={selectedTab === "all" ? availableCourses : myCourses}
          keyExtractor={(item, index) =>
            String(
              item.courseRequestId ||
                item.CourseRequestId ||
                item.course_request_id ||
                index,
            )
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const rawImage = item.imagePath || item.ImagePath;

            const image =
              !rawImage || String(rawImage).startsWith("file:")
                ? "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200&auto=format&fit=crop"
                : String(rawImage).startsWith("http")
                  ? String(rawImage)
                  : `${API_BASE_URL.replace("/api", "")}${
                      String(rawImage).startsWith("/")
                        ? rawImage
                        : `/${rawImage}`
                    }`;

            return (
              <TouchableOpacity
                activeOpacity={0.92}
                style={styles.card}
                onPress={() =>
                  openCourse(
                    String(
                      item.courseRequestId ||
                        item.CourseRequestId ||
                        item.course_request_id ||
                        item.courseId ||
                        item.CourseId ||
                        item.course_id,
                    ),
                  )
                }
              >
                <ImageBackground
                  source={{ uri: image }}
                  style={styles.cardImage}
                  imageStyle={styles.cardImageStyle}
                >
                  <View style={styles.overlay} />

                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {item.price || item.Price} JD
                    </Text>
                  </View>
                </ImageBackground>

                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>
                    {item.title || item.Title}
                  </Text>

                  <Text style={styles.cardSubtitle}>
                    {item.description || item.Description}
                  </Text>

                  <TouchableOpacity
                    style={styles.detailsButton}
                    onPress={() =>
                      openCourse(
                        String(
                          item.courseRequestId ||
                            item.CourseRequestId ||
                            item.course_request_id ||
                            item.courseId ||
                            item.CourseId ||
                            item.course_id,
                        ),
                      )
                    }
                  >
                    <Text style={styles.detailsButtonText}>عرض الدورة</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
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
    paddingHorizontal: 16,
    paddingTop: 45,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginTop: 30,
    marginBottom: 6,
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "left",
    lineHeight: 22,
    marginBottom: 24,
  },

  listContent: {
    paddingBottom: 30,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  cardImage: {
    height: 185,
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  cardImageStyle: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15,23,42,0.18)",
  },

  badge: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    margin: 14,
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  cardContent: {
    padding: 16,
  },

  cardTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 8,
  },

  cardSubtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: "#64748B",
    textAlign: "left",
    marginBottom: 16,
  },

  detailsButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },

  detailsButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  tabsRow: {
    flexDirection: "row-reverse",
    gap: 12,
    marginBottom: 22,
  },

  tabCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 22,
    paddingVertical: 18,
    paddingHorizontal: 14,
  },

  activeTabCard: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },

  tabTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 6,
  },

  activeTabTitle: {
    color: "#FFFFFF",
  },

  tabSubtitle: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "left",
    lineHeight: 20,
  },

  activeTabSubtitle: {
    color: "#E0E7FF",
  },
});
