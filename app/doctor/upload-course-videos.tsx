import AppAlert from "@/components/AppAlert";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as DocumentPicker from "expo-document-picker";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import BackButton from "../../components/BackButton";

import API_BASE_URL from "@/services/apiService";

import {
  getCourseVideos,
  publishCourse,
  uploadCourseVideo,
} from "@/services/doctor";

export default function UploadCourseVideosScreen() {
  const { courseRequestId, title } = useLocalSearchParams<{
    courseRequestId?: string;
    title?: string;
  }>();

  const [selectedCourseRequestId] = useState(String(courseRequestId || ""));

  const [stageId, setStageId] = useState("");
  const [videoTitle, setVideoTitle] = useState("");
  const [videoDescription, setVideoDescription] = useState("");
  const [videoOrder, setVideoOrder] = useState("");
  const [videoUri, setVideoUri] = useState("");

  const [courseDetails, setCourseDetails] = useState<any>(null);
  const [uploadedVideos, setUploadedVideos] = useState<any[]>([]);
  const [publishModalVisible, setPublishModalVisible] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const loadCourseDetails = async () => {
    try {
      const token = await AsyncStorage.getItem("doctorToken");

      const response = await fetch(
        `${API_BASE_URL}/DoctorCourseRequest/${selectedCourseRequestId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.log("LOAD COURSE DETAILS ERROR BODY:", errorText);
        throw new Error("Failed to load course details");
      }

      const data = await response.json();
      setCourseDetails(data);
    } catch (error) {
      console.log("LOAD COURSE DETAILS ERROR:", error);
      showAlert("خطأ", "فشل تحميل تفاصيل الدورة");
    }
  };

  const loadUploadedVideos = async () => {
    try {
      const videos = await getCourseVideos(Number(selectedCourseRequestId));
      setUploadedVideos(videos || []);
    } catch (error) {
      console.log("LOAD UPLOADED VIDEOS ERROR:", error);
    }
  };
  const showAlert = (title: string, message: string) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  };
  useEffect(() => {
    loadCourseDetails();
    loadUploadedVideos();
  }, []);

  const pickVideo = async (
    selectedStageId: number,
    selectedVideoTitle: string,
    selectedVideoDescription: string,
    selectedVideoOrder: number,
  ) => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "video/*",
      copyToCacheDirectory: true,
    });

    if (!result.canceled) {
      setStageId(String(selectedStageId));
      setVideoTitle(selectedVideoTitle);
      setVideoDescription(selectedVideoDescription || "");
      setVideoOrder(String(selectedVideoOrder));
      setVideoUri(result.assets[0].uri);
    }
  };

  const handleUpload = async () => {
    if (
      !selectedCourseRequestId ||
      !stageId ||
      !videoTitle ||
      !videoOrder ||
      !videoUri
    ) {
      showAlert("تنبيه", "يرجى اختيار فيديو أولاً");
      return;
    }

    const result = await uploadCourseVideo({
      courseRequestId: Number(selectedCourseRequestId),
      stageId: Number(stageId),
      videoTitle,
      videoDescription,
      videoOrder: Number(videoOrder),
      videoUri,
    });

    if (!result) {
      showAlert("خطأ", "فشل رفع الفيديو");
      return;
    }

    showAlert("تم بنجاح", "تم رفع الفيديو بنجاح");

    await loadUploadedVideos();

    setStageId("");
    setVideoTitle("");
    setVideoDescription("");
    setVideoOrder("");
    setVideoUri("");
  };

  const totalVideos =
    courseDetails?.stages?.reduce(
      (count: number, stage: any) => count + (stage.videos?.length || 0),
      0,
    ) || 0;

  const allUploaded = uploadedVideos.length >= totalVideos && totalVideos > 0;

  const handlePublish = async () => {
    const result = await publishCourse(Number(selectedCourseRequestId));

    if (!result) {
      showAlert("خطأ", "فشل نشر الدورة");
      return;
    }

    await loadCourseDetails();
    setPublishModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>رفع فيديوهات الدورة</Text>

        <View style={styles.courseBox}>
          <Text style={styles.label}>الدورة المختارة</Text>

          <Text style={styles.courseTitle}>
            {courseDetails?.title || title}
          </Text>

          {courseDetails?.description ? (
            <Text style={styles.courseDescription}>
              {courseDetails.description}
            </Text>
          ) : null}

          <Text style={styles.progressText}>
            تم رفع {uploadedVideos.length} من {totalVideos} فيديو
          </Text>
        </View>

        {courseDetails?.stages?.map((stage: any) => (
          <View key={stage.stageId} style={styles.stageCard}>
            <Text style={styles.stageTitle}>
              المرحلة {stage.stageNumber}: {stage.stageTitle}
            </Text>

            {stage.stageDescription ? (
              <Text style={styles.stageText}>{stage.stageDescription}</Text>
            ) : null}

            {stage.videos?.map((video: any) => {
              const isUploaded = uploadedVideos.some(
                (uploaded: any) =>
                  Number(uploaded.stageId) === Number(stage.stageId) &&
                  Number(uploaded.videoOrder) === Number(video.videoNumber),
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

                  {isUploaded ? (
                    <View style={styles.uploadedBadge}>
                      <Text style={styles.uploadedBadgeText}>
                        ✅ تم رفع الفيديو
                      </Text>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.pickButton}
                      onPress={() =>
                        pickVideo(
                          stage.stageId,
                          video.videoTitle,
                          video.videoDescription || "",
                          video.videoNumber,
                        )
                      }
                    >
                      <Text style={styles.pickButtonText}>
                        اختيار فيديو لهذا الدرس
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </View>
        ))}

        {videoUri ? (
          <View style={styles.selectedBox}>
            <Text style={styles.selectedText}>
              تم اختيار فيديو: {videoTitle}
            </Text>

            <TouchableOpacity
              style={styles.uploadButton}
              onPress={handleUpload}
            >
              <Text style={styles.uploadButtonText}>رفع الفيديو</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {allUploaded && courseDetails?.status !== "published" ? (
          <TouchableOpacity
            style={styles.publishButton}
            onPress={handlePublish}
          >
            <Text style={styles.publishButtonText}>🚀 نشر الدورة</Text>
          </TouchableOpacity>
        ) : null}

        {courseDetails?.status === "published" ? (
          <View style={styles.publishedBox}>
            <Text style={styles.publishedText}>✅ تم نشر الدورة</Text>
          </View>
        ) : null}
      </ScrollView>
      <AppAlert
        visible={publishModalVisible}
        title="تم بنجاح"
        message="تم رفع فيديوهات الدورة ونشرها بنجاح."
        onClose={() => {
          setPublishModalVisible(false);
          router.replace("/doctor/home" as any);
        }}
      />
      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 24,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 8,
    textAlign: "right",
  },

  courseBox: {
    backgroundColor: "#EDE9FE",
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },

  courseTitle: {
    textAlign: "right",
    color: "#5B21B6",
    fontWeight: "800",
    fontSize: 18,
  },

  courseDescription: {
    textAlign: "right",
    color: "#6D28D9",
    marginTop: 8,
    lineHeight: 22,
  },

  progressText: {
    textAlign: "right",
    color: "#4C1D95",
    marginTop: 10,
    fontWeight: "700",
  },

  stageCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  stageTitle: {
    fontSize: 18,
    fontWeight: "800",
    textAlign: "right",
    marginBottom: 10,
    color: "#4F46E5",
  },

  stageText: {
    textAlign: "right",
    color: "#64748B",
    lineHeight: 22,
    marginBottom: 10,
  },

  videoCard: {
    backgroundColor: "#F8FAFC",
    padding: 14,
    borderRadius: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  videoNumber: {
    textAlign: "right",
    fontWeight: "800",
    color: "#0F172A",
  },

  videoTitle: {
    textAlign: "right",
    marginTop: 6,
    fontWeight: "700",
    color: "#111827",
  },

  videoDescription: {
    textAlign: "right",
    color: "#64748B",
    marginTop: 6,
    lineHeight: 21,
  },

  pickButton: {
    backgroundColor: "#EEF2FF",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },

  pickButtonText: {
    color: "#4338CA",
    fontWeight: "800",
    fontSize: 14,
  },

  uploadedBadge: {
    backgroundColor: "#DCFCE7",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },

  uploadedBadgeText: {
    color: "#15803D",
    fontWeight: "800",
  },

  selectedBox: {
    backgroundColor: "#ECFDF5",
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },

  selectedText: {
    textAlign: "center",
    color: "#16A34A",
    fontWeight: "800",
    marginBottom: 14,
  },

  uploadButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  uploadButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
  },

  publishButton: {
    backgroundColor: "#7C3AED",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 30,
  },

  publishButtonText: {
    color: "white",
    fontWeight: "800",
    fontSize: 16,
  },

  publishedBox: {
    backgroundColor: "#DCFCE7",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 30,
  },

  publishedText: {
    color: "#15803D",
    fontWeight: "800",
    fontSize: 16,
  },
});
