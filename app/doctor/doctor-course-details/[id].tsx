import BackButton from "@/components/BackButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import { useEffect, useState } from "react";
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import API_BASE_URL from "../../../services/apiService";
import { getCourseVideos } from "../../../services/doctor";

function CourseVideoPlayer({ uri }: { uri: string }) {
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
      style={styles.video}
      nativeControls
      allowsFullscreen
      contentFit="contain"
    />
  );
}

export default function CourseDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [course, setCourse] = useState<any>(null);
  const [uploadedVideos, setUploadedVideos] = useState<any[]>([]);

  useEffect(() => {
    loadCourseDetails();
    loadUploadedVideos();
  }, []);

  const loadCourseDetails = async () => {
    try {
      const token = await AsyncStorage.getItem("doctorToken");

      const response = await fetch(
        `${API_BASE_URL}/DoctorCourseRequest/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) return;

      const data = await response.json();
      setCourse(data);
    } catch (error) {
      console.log("LOAD COURSE DETAILS ERROR:", error);
    }
  };

  const loadUploadedVideos = async () => {
    try {
      const videos = await getCourseVideos(Number(id));
      setUploadedVideos(videos || []);
    } catch (error) {
      console.log("LOAD VIDEOS ERROR:", error);
    }
  };

  const totalVideos =
    course?.stages?.reduce(
      (count: number, stage: any) => count + (stage.videos?.length || 0),
      0,
    ) || 0;

  if (!course) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <BackButton />
        <Text style={styles.loading}>جاري تحميل تفاصيل الدورة...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={{
            uri: course.imagePath
              ? course.imagePath.startsWith("http")
                ? course.imagePath
                : `${API_BASE_URL.replace("/api", "")}${course.imagePath}`
              : "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop",
          }}
          style={styles.hero}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroOverlay} />
        </ImageBackground>

        <View style={styles.contentCard}>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>منشورة</Text>
          </View>

          <Text style={styles.title}>{course.title}</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoBadge}>
              <Text style={styles.infoBadgeNumber}>{totalVideos}</Text>
              <Text style={styles.infoBadgeLabel}>فيديو</Text>
            </View>

            <View style={styles.infoBadge}>
              <Text style={styles.infoBadgeNumber}>
                {course.stages?.length || 0}
              </Text>
              <Text style={styles.infoBadgeLabel}>مرحلة</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>عن الدورة</Text>
          <Text style={styles.paragraph}>
            {course.description || "لا يوجد وصف"}
          </Text>

          {course.goalsText ? (
            <>
              <Text style={styles.sectionTitle}>أهداف الدورة</Text>
              <View style={styles.objectiveItem}>
                <View style={styles.objectiveIcon}>
                  <Text style={styles.objectiveIconText}>✓</Text>
                </View>
                <Text style={styles.objectiveText}>{course.goalsText}</Text>
              </View>
            </>
          ) : null}

          <Text style={styles.sectionTitle}>محتوى الدورة</Text>

          {course.stages?.map((stage: any) => (
            <View key={stage.stageId} style={styles.stageCard}>
              <Text style={styles.stageTitle}>
                المرحلة {stage.stageNumber}: {stage.stageTitle}
              </Text>

              {stage.stageDescription ? (
                <Text style={styles.stageDescription}>
                  {stage.stageDescription}
                </Text>
              ) : null}

              {stage.stageBenefit ? (
                <Text style={styles.stageBenefit}>
                  الفائدة: {stage.stageBenefit}
                </Text>
              ) : null}

              {stage.videos?.map((video: any) => {
                const uploaded = uploadedVideos.find(
                  (item: any) =>
                    Number(item.stageId) === Number(stage.stageId) &&
                    Number(item.videoOrder) === Number(video.videoNumber),
                );

                return (
                  <View key={video.plannedVideoId} style={styles.videoCard}>
                    <Text style={styles.videoNumber}>
                      الفيديو {video.videoNumber}
                    </Text>

                    <Text style={styles.videoTitle}>{video.videoTitle}</Text>

                    {video.videoDescription ? (
                      <Text style={styles.videoDescription}>
                        {video.videoDescription}
                      </Text>
                    ) : null}

                    <View style={styles.uploadedBadge}>
                      <Text style={styles.uploadedText}>
                        {uploaded ? "✅ الفيديو مرفوع" : "⏳ غير مرفوع"}
                      </Text>
                    </View>

                    {uploaded ? (
                      <View style={styles.videoPlayerBox}>
                        <CourseVideoPlayer uri={uploaded.videoPath} />
                      </View>
                    ) : null}
                  </View>
                );
              })}
            </View>
          ))}

          <Text style={styles.sectionTitle}>السعر</Text>
          <Text style={styles.price}>{course.price || 0} JD</Text>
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

  loading: {
    marginTop: 60,
    textAlign: "center",
    color: "#64748B",
    fontWeight: "700",
  },

  hero: {
    height: 240,
    justifyContent: "flex-end",
  },

  heroImage: {
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },

  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15, 23, 42, 0.25)",
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },

  contentCard: {
    marginTop: -22,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 40,
  },

  statusBadge: {
    alignSelf: "flex-end",
    backgroundColor: "#DCFCE7",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    marginBottom: 14,
  },

  statusText: {
    color: "#15803D",
    fontWeight: "800",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    lineHeight: 40,
    marginBottom: 18,
  },

  infoRow: {
    flexDirection: "row-reverse",
    gap: 12,
    marginBottom: 24,
  },

  infoBadge: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 16,
    alignItems: "center",
  },

  infoBadgeNumber: {
    fontSize: 18,
    fontWeight: "800",
    color: "#4F46E5",
    marginBottom: 4,
  },

  infoBadgeLabel: {
    fontSize: 13,
    color: "#475569",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginTop: 10,
    marginBottom: 14,
  },

  paragraph: {
    fontSize: 15,
    color: "#475569",
    lineHeight: 28,
    textAlign: "right",
    marginBottom: 18,
  },

  stageCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
  },

  stageTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#4F46E5",
    textAlign: "right",
    marginBottom: 8,
  },

  stageDescription: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
    marginBottom: 6,
  },

  stageBenefit: {
    fontSize: 14,
    color: "#334155",
    textAlign: "right",
    fontWeight: "700",
    marginBottom: 10,
  },

  videoCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 14,
    marginTop: 10,
  },

  videoNumber: {
    textAlign: "right",
    color: "#64748B",
    fontWeight: "800",
    marginBottom: 4,
  },

  videoTitle: {
    fontSize: 16,
    color: "#0F172A",
    fontWeight: "800",
    textAlign: "right",
  },

  videoDescription: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
    marginTop: 6,
  },

  uploadedBadge: {
    marginTop: 10,
    backgroundColor: "#EEF2FF",
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  uploadedText: {
    color: "#4338CA",
    fontWeight: "800",
  },

  videoPlayerBox: {
    marginTop: 12,
    overflow: "hidden",
    borderRadius: 16,
  },

  video: {
    width: "100%",
    height: 220,
    backgroundColor: "#000",
  },

  objectiveItem: {
    flexDirection: "row-reverse",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 16,
  },

  objectiveIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },

  objectiveIconText: {
    color: "#4F46E5",
    fontWeight: "800",
    fontSize: 14,
  },

  objectiveText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 25,
    color: "#334155",
    textAlign: "right",
  },

  price: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 20,
  },
});
