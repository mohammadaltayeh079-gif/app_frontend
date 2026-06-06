import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../../components/BackButton";
import API_BASE_URL from "../../../services/apiService";

function VideoPlayer({ uri }: { uri: string }) {
  const videoUrl =
    uri?.startsWith("http") || uri?.startsWith("file")
      ? uri
      : `${API_BASE_URL.replace("/api", "")}${
          uri.startsWith("/") ? uri : `/${uri}`
        }`;

  const player = useVideoPlayer(videoUrl, (player) => {
    player.loop = false;
  });

  return (
    <VideoView
      player={player}
      style={{
        width: "100%",
        height: 220,
        borderRadius: 18,
        marginTop: 12,
      }}
      allowsFullscreen
      allowsPictureInPicture
      contentFit="contain"
      nativeControls
    />
  );
}
export default function CourseDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [course, setCourse] = useState<any>(null);
  const [videos, setVideos] = useState<any[]>([]);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourse();
    checkEnrollment();
  }, [id]);

  const loadCourse = async () => {
    try {
      setLoading(true);

      const courseResponse = await fetch(
        `${API_BASE_URL}/DoctorCourseRequest/published/${id}`,

        {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );
      console.log("COURSE STATUS:", courseResponse.status);

      const courseText = await courseResponse.text();

      console.log("COURSE RAW:", courseText);

      if (!courseResponse.ok) {
        throw new Error(`COURSE HTTP ERROR ${courseResponse.status}`);
      }

      if (!courseText) {
        setCourse(null);
        return;
      }

      const courseData = JSON.parse(courseText);
      setCourse(courseData);

      const videosResponse = await fetch(`${API_BASE_URL}/CourseVideo/${id}`, {
        headers: {
          "ngrok-skip-browser-warning": "true",
        },
      });

      const videosText = await videosResponse.text();
      console.log("VIDEOS STATUS:", videosResponse.status);
      console.log("VIDEOS RAW:", videosText);
      const videosData = videosText ? JSON.parse(videosText) : [];

      setVideos(videosData || []);
    } catch (error) {
      console.log("LOAD COURSE ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  const checkEnrollment = async () => {
    try {
      const patientId = await AsyncStorage.getItem("patientId");

      if (!patientId) {
        setIsEnrolled(false);
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/CourseEnrollment/check?patientId=${patientId}&courseId=${id}`,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      const data = await response.json();

      setIsEnrolled(data.isEnrolled || false);
    } catch (error) {
      console.log("CHECK ENROLLMENT ERROR:", error);
    }
  };

  const goToCoursePayment = () => {
    router.push({
      pathname: "/patient/payment" as any,
      params: {
        type: "course",
        courseId: String(id),
        title: course.title || course.Title,
        price: String(course.price || course.Price || 0),
      },
    });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#7C3AED" />
      </SafeAreaView>
    );
  }

  if (!course) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text>لم يتم العثور على الدورة</Text>
      </SafeAreaView>
    );
  }

  const rawImage =
    course.imagePath ||
    course.ImagePath ||
    course.coverImage ||
    course.CoverImage;

  const imageUrl =
    rawImage?.startsWith("http") || rawImage?.startsWith("file")
      ? rawImage
      : rawImage
        ? `${API_BASE_URL.replace("/api", "")}${
            rawImage.startsWith("/") ? rawImage : `/${rawImage}`
          }`
        : "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200&auto=format&fit=crop";

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: imageUrl }} style={styles.coverImage} />

        <View style={styles.content}>
          <Text style={styles.title}>{course.title || course.Title}</Text>

          <Text style={styles.price}>
            {course.price || course.Price || 0} JD
          </Text>

          <Text style={styles.sectionTitle}>وصف الدورة</Text>

          <Text style={styles.description}>
            {course.description || course.Description || "لا يوجد وصف"}
          </Text>

          <Text style={styles.sectionTitle}>أهداف الدورة</Text>

          <Text style={styles.description}>
            {course.goalsText || course.GoalsText || "لا توجد أهداف مضافة"}
          </Text>

          <Text style={styles.sectionTitle}>
            فيديوهات الدورة ({videos.length})
          </Text>

          {(course.stages || []).map((stage: any, stageIndex: number) => {
            const stageVideos = videos.filter(
              (video: any) => String(video.stageId) === String(stage.stageId),
            );

            return (
              <View key={stageIndex} style={styles.stageCard}>
                <Text style={styles.stageTitle}>
                  المرحلة {stage.stageNumber}: {stage.stageTitle}
                </Text>

                <Text style={styles.stageDescription}>
                  {stage.stageDescription}
                </Text>

                {(stage.videos || []).map(
                  (plannedVideo: any, videoIndex: number) => {
                    const uploadedVideo = stageVideos.find(
                      (v: any) => v.videoTitle === plannedVideo.videoTitle,
                    );

                    return (
                      <View key={videoIndex} style={styles.videoCard}>
                        <View style={styles.videoNumber}>
                          <Text style={styles.videoNumberText}>
                            {videoIndex + 1}
                          </Text>
                        </View>

                        <View style={styles.videoInfo}>
                          <Text style={styles.videoTitle}>
                            {plannedVideo.videoTitle}
                          </Text>

                          <Text style={styles.videoDescription}>
                            {plannedVideo.videoDescription}
                          </Text>

                          {!isEnrolled ? (
                            <Text style={styles.lockedText}>
                              🔒 اشترك بالدورة للمشاهدة
                            </Text>
                          ) : uploadedVideo ? (
                            <View style={styles.videoPlayerContainer}>
                              <VideoPlayer uri={uploadedVideo.videoPath} />
                            </View>
                          ) : (
                            <Text style={styles.lockedText}>
                              لم يتم رفع الفيديو بعد
                            </Text>
                          )}
                        </View>
                      </View>
                    );
                  },
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        {!isEnrolled ? (
          <TouchableOpacity
            style={styles.joinButton}
            activeOpacity={0.9}
            onPress={goToCoursePayment}
          >
            <Text style={styles.joinButtonText}>الانضمام للدورة</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.enrolledBadge}>
            <Text style={styles.enrolledText}>مشترك بالدورة</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>رجوع</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },

  coverImage: {
    width: "100%",
    height: 240,
    resizeMode: "cover",
  },

  content: {
    padding: 18,
    paddingBottom: 140,
  },

  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "right",
  },

  price: {
    marginTop: 10,
    fontSize: 22,
    fontWeight: "800",
    color: "#7C3AED",
    textAlign: "right",
  },

  sectionTitle: {
    marginTop: 26,
    marginBottom: 10,
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  description: {
    fontSize: 15,
    lineHeight: 28,
    color: "#475569",
    textAlign: "right",
  },

  emptyBox: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
  },

  emptyText: {
    color: "#64748B",
    fontSize: 14,
  },

  videoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    flexDirection: "row-reverse",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  videoNumber: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 14,
  },

  videoNumberText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },

  videoInfo: {
    flex: 1,
    alignItems: "flex-end",
  },

  videoTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  videoDescription: {
    marginTop: 6,
    fontSize: 13,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
  },

  joinButton: {
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  joinButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  enrolledBadge: {
    backgroundColor: "#DCFCE7",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  enrolledText: {
    color: "#166534",
    fontSize: 16,
    fontWeight: "800",
  },

  backButton: {
    marginTop: 12,
    alignItems: "center",
  },

  backButtonText: {
    color: "#7C3AED",
    fontSize: 15,
    fontWeight: "700",
  },
  stageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  stageTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "right",
  },

  stageDescription: {
    marginTop: 8,
    fontSize: 14,
    color: "#475569",
    lineHeight: 24,
    textAlign: "right",
  },

  lockedText: {
    marginTop: 8,
    fontSize: 13,
    color: "#DC2626",
    fontWeight: "700",
    textAlign: "right",
  },

  openText: {
    marginTop: 8,
    fontSize: 13,
    color: "#15803D",
    fontWeight: "700",
    textAlign: "right",
  },
  videoPlayerContainer: {
    width: "100%",
    marginTop: 10,
  },
});
