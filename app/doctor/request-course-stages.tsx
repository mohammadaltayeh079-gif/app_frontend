import AppAlert from "@/components/AppAlert";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { createCourseRequest, uploadCourseImage } from "@/services/doctor";
import BackButton from "../../components/BackButton";

export default function RequestCourseStagesScreen() {
  const params = useLocalSearchParams<{
    courseTitle?: string;
    courseSummary?: string;
    coverImage?: string;
    goalsText?: string;
    price?: string;
    stagesCount?: string;
  }>();

  const stagesCount = Number(params.stagesCount || 1);
  const [loading, setLoading] = useState(false);
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  const [stages, setStages] = useState(
    Array.from({ length: stagesCount }, (_, index) => ({
      stageNumber: index + 1,
      stageTitle: "",
      stageDescription: "",
      stageBenefit: "",
      videosCount: "1",
      videos: [
        {
          videoNumber: 1,
          videoTitle: "",
          videoDescription: "",
          videoPlan: "",
        },
      ],
    })),
  );

  const updateStage = (index: number, field: string, value: string) => {
    const copy = [...stages];
    copy[index] = { ...copy[index], [field]: value };
    setStages(copy);
  };

  const updateVideosCount = (index: number, value: string) => {
    const count = Math.max(Number(value) || 1, 1);
    const copy = [...stages];

    copy[index].videosCount = value;
    copy[index].videos = Array.from({ length: count }, (_, videoIndex) => ({
      videoNumber: videoIndex + 1,
      videoTitle: copy[index].videos[videoIndex]?.videoTitle || "",
      videoDescription: copy[index].videos[videoIndex]?.videoDescription || "",
      videoPlan: copy[index].videos[videoIndex]?.videoPlan || "",
    }));

    setStages(copy);
  };

  const updateVideo = (
    stageIndex: number,
    videoIndex: number,
    field: string,
    value: string,
  ) => {
    const copy = [...stages];

    copy[stageIndex].videos[videoIndex] = {
      ...copy[stageIndex].videos[videoIndex],
      [field]: value,
    };

    setStages(copy);
  };

  const handleSubmit = async () => {
    if (loading) return;

    for (const stage of stages) {
      if (!stage.stageTitle.trim() || !stage.stageDescription.trim()) {
        Alert.alert("تنبيه", "يرجى تعبئة عنوان ووصف كل مرحلة");
        return;
      }

      for (const video of stage.videos) {
        if (!video.videoTitle.trim() || !video.videoDescription.trim()) {
          Alert.alert("تنبيه", "يرجى تعبئة عنوان ووصف كل فيديو");
          return;
        }
      }
    }

    try {
      setLoading(true);

      const doctorIdValue = await AsyncStorage.getItem("doctorId");

      if (!doctorIdValue) {
        Alert.alert(
          "خطأ",
          "لم يتم العثور على رقم الدكتور، يرجى تسجيل الدخول مرة أخرى",
        );
        return;
      }

      const doctorId = Number(doctorIdValue);

      if (!doctorId || Number.isNaN(doctorId)) {
        Alert.alert("خطأ", "رقم الدكتور غير صالح، يرجى تسجيل الدخول مرة أخرى");
        return;
      }

      const payload = {
        doctorId,
        title: String(params.courseTitle || ""),
        description: String(params.courseSummary || ""),
        goalsText: String(params.goalsText || ""),
        price: Number(params.price || 0),
        imagePath: "",
        stages: stages.map((stage) => ({
          stageNumber: stage.stageNumber,
          stageTitle: stage.stageTitle,
          stageDescription: stage.stageDescription,
          stageBenefit: stage.stageBenefit,
          videosCount: Number(stage.videosCount || stage.videos.length),
          videos: stage.videos.map((video) => ({
            videoNumber: video.videoNumber,
            videoTitle: video.videoTitle,
            videoDescription: video.videoDescription,
            videoPlan: video.videoPlan,
          })),
        })),
      };

      const result = await createCourseRequest(payload);

      if (!result?.courseRequestId) {
        Alert.alert("خطأ", "فشل إرسال طلب الدورة");
        return;
      }

      if (params.coverImage) {
        await uploadCourseImage(
          result.courseRequestId,
          String(params.coverImage),
        );
      }

      setSuccessModalVisible(true);
    } catch (error) {
      console.log("CREATE COURSE ERROR:", error);
      Alert.alert("خطأ", "حدث خطأ أثناء إرسال طلب الدورة");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>مراحل الدورة</Text>

        <Text style={styles.subtitle}>
          أضف مراحل الدورة والفيديوهات المطلوبة داخل كل مرحلة
        </Text>

        <View style={styles.noticeBox}>
          <Text style={styles.noticeText}>
            تنبيه: جميع معلومات المراحل والفيديوهات يجب أن تكون صحيحة وواضحة،
            لأنها ستظهر للمريض بعد اعتماد الدورة وستتم مراجعتها من قبل الإدارة.
          </Text>
        </View>

        {stages.map((stage, stageIndex) => (
          <View key={stage.stageNumber} style={styles.stageCard}>
            <Text style={styles.stageTitle}>المرحلة {stage.stageNumber}</Text>

            <Text style={styles.label}>عنوان المرحلة</Text>
            <TextInput
              style={styles.input}
              placeholder="اكتب عنوان المرحلة"
              placeholderTextColor="#94A3B8"
              value={stage.stageTitle}
              onChangeText={(value) =>
                updateStage(stageIndex, "stageTitle", value)
              }
            />

            <Text style={styles.label}>وصف المرحلة</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="اكتب وصف المرحلة"
              placeholderTextColor="#94A3B8"
              value={stage.stageDescription}
              onChangeText={(value) =>
                updateStage(stageIndex, "stageDescription", value)
              }
              multiline
            />

            <Text style={styles.label}>فائدة المرحلة</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="اكتب الفائدة المتوقعة من هذه المرحلة"
              placeholderTextColor="#94A3B8"
              value={stage.stageBenefit}
              onChangeText={(value) =>
                updateStage(stageIndex, "stageBenefit", value)
              }
              multiline
            />

            <Text style={styles.label}>عدد فيديوهات هذه المرحلة</Text>
            <TextInput
              style={styles.input}
              placeholder="مثال: 2"
              placeholderTextColor="#94A3B8"
              value={stage.videosCount}
              onChangeText={(value) => updateVideosCount(stageIndex, value)}
              keyboardType="numeric"
            />

            {stage.videos.map((video, videoIndex) => (
              <View key={video.videoNumber} style={styles.videoCard}>
                <Text style={styles.videoTitle}>فيديو {video.videoNumber}</Text>

                <Text style={styles.label}>عنوان الفيديو</Text>
                <TextInput
                  style={styles.input}
                  placeholder="اكتب عنوان الفيديو"
                  placeholderTextColor="#94A3B8"
                  value={video.videoTitle}
                  onChangeText={(value) =>
                    updateVideo(stageIndex, videoIndex, "videoTitle", value)
                  }
                />

                <Text style={styles.label}>وصف الفيديو</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="اكتب وصف الفيديو"
                  placeholderTextColor="#94A3B8"
                  value={video.videoDescription}
                  onChangeText={(value) =>
                    updateVideo(
                      stageIndex,
                      videoIndex,
                      "videoDescription",
                      value,
                    )
                  }
                  multiline
                />

                <Text style={styles.label}>ملاحظات الفيديو</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="اكتب ملاحظات الفيديو"
                  placeholderTextColor="#94A3B8"
                  value={video.videoPlan}
                  onChangeText={(value) =>
                    updateVideo(stageIndex, videoIndex, "videoPlan", value)
                  }
                  multiline
                />
              </View>
            ))}
          </View>
        ))}

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={loading}
          activeOpacity={0.9}
        >
          <Text style={styles.submitButtonText}>
            {loading ? "جاري الإرسال..." : "إرسال طلب الدورة"}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <AppAlert
        visible={successModalVisible}
        title="تم بنجاح"
        message="تم إرسال طلب الدورة للإدارة وسيتم مراجعته قريباً."
        onClose={() => {
          setSuccessModalVisible(false);
          router.replace("/doctor/my-requests" as any);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 50,
  },

  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
    marginBottom: 18,
  },

  noticeBox: {
    backgroundColor: "#FEF3C7",
    borderWidth: 1,
    borderColor: "#FCD34D",
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },

  noticeText: {
    fontSize: 13,
    color: "#92400E",
    lineHeight: 24,
    textAlign: "right",
    fontWeight: "600",
  },

  stageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  stageTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#4F46E5",
    textAlign: "right",
    marginBottom: 16,
  },

  label: {
    fontSize: 15,
    color: "#0F172A",
    fontWeight: "900",
    textAlign: "right",
    alignSelf: "flex-end",
    marginBottom: 8,
  },

  input: {
    width: "100%",
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    padding: 14,
    marginBottom: 16,
    textAlign: "right",
    color: "#0F172A",
    fontSize: 14,
  },

  textArea: {
    minHeight: 90,
    textAlignVertical: "top",
  },

  videoCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  videoTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 16,
  },

  submitButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 30,
  },

  disabledButton: {
    opacity: 0.6,
  },

  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
});
