import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import BackButton from "../../components/BackButton";

import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function RequestPlanDetailsScreen() {
  const { planTitle, planDescription, coverImage } = useLocalSearchParams<{
    planTitle?: string;
    planDescription?: string;
    coverImage?: string;
  }>();

  const [includeIndividualSessions, setIncludeIndividualSessions] =
    useState(false);
  const [includeVideos, setIncludeVideos] = useState(false);
  const [includeActivities, setIncludeActivities] = useState(false);

  const [individualSessionsCount, setIndividualSessionsCount] = useState("");
  const [videosCount, setVideosCount] = useState("");
  const [activitiesCount, setActivitiesCount] = useState("");
  const [stagesCount, setStagesCount] = useState("");

  const renderCountInput = (
    visible: boolean,
    label: string,
    value: string,
    setValue: (value: string) => void,
  ) => {
    if (!visible) return null;

    return (
      <View style={styles.inputContainer}>
        <Text style={styles.label}>{label}</Text>

        <TextInput
          style={styles.input}
          placeholder="مثال: 5"
          placeholderTextColor="#94A3B8"
          value={value}
          onChangeText={setValue}
          keyboardType="numeric"
        />
      </View>
    );
  };
  const renderToggle = (
    title: string,
    value: boolean,
    setValue: (value: boolean) => void,
  ) => {
    return (
      <View style={styles.toggleCard}>
        <Text style={styles.toggleTitle}>{title}</Text>

        <Switch
          value={value}
          onValueChange={setValue}
          trackColor={{
            false: "#CBD5E1",
            true: "#C7D2FE",
          }}
          thumbColor={value ? "#4F46E5" : "#F8FAFC"}
        />
      </View>
    );
  };

  const handleNext = () => {
    const selectedCount = [
      includeIndividualSessions,
      includeVideos,
      includeActivities,
    ].filter(Boolean).length;

    if (selectedCount < 2) {
      Alert.alert("تنبيه", "يجب اختيار عنصرين على الأقل داخل الخطة العلاجية");
      return;
    }

    if (
      (includeIndividualSessions && !individualSessionsCount.trim()) ||
      (includeVideos && !videosCount.trim()) ||
      (includeActivities && !activitiesCount.trim()) ||
      !stagesCount.trim()
    ) {
      Alert.alert("تنبيه", "يرجى تعبئة جميع الحقول المطلوبة");
      return;
    }

    router.push({
      pathname: "/doctor/request-plan-stages",
      params: {
        planTitle: String(planTitle || ""),
        planDescription: String(planDescription || ""),
        coverImage: String(coverImage || ""),

        includeIndividualSessions: String(includeIndividualSessions),
        includeVideos: String(includeVideos),
        includeActivities: String(includeActivities),

        individualSessionsCount,
        videosCount,
        activitiesCount,
        stagesCount,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>مكونات الخطة العلاجية</Text>

          <Text style={styles.subtitle}>
            اختر العناصر التي ستحتويها الخطة وحدد عددها الكلي
          </Text>
        </View>

        {renderToggle(
          "جلسات فردية",
          includeIndividualSessions,
          setIncludeIndividualSessions,
        )}

        {renderCountInput(
          includeIndividualSessions,
          "عدد الجلسات الفردية",
          individualSessionsCount,
          setIndividualSessionsCount,
        )}

        {renderToggle("فيديوهات", includeVideos, setIncludeVideos)}

        {renderCountInput(
          includeVideos,
          "عدد الفيديوهات",
          videosCount,
          setVideosCount,
        )}

        {renderToggle("أنشطة", includeActivities, setIncludeActivities)}

        {renderCountInput(
          includeActivities,
          "عدد الأنشطة",
          activitiesCount,
          setActivitiesCount,
        )}

        <View style={styles.inputContainer}>
          <Text style={styles.label}>عدد مراحل الخطة</Text>

          <TextInput
            style={styles.input}
            placeholder="مثال: 3"
            placeholderTextColor="#94A3B8"
            value={stagesCount}
            onChangeText={setStagesCount}
            keyboardType="numeric"
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.9}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>التالي</Text>
        </TouchableOpacity>
      </ScrollView>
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

  header: {
    marginBottom: 24,
    alignItems: "flex-start",
  },

  title: {
    width: "100%",
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
    textAlign: "left",
  },

  subtitle: {
    width: "100%",
    fontSize: 14,
    color: "#64748B",
    textAlign: "left",
    lineHeight: 22,
  },

  toggleCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  toggleTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  inputContainer: {
    marginBottom: 16,
    alignItems: "flex-start",
  },

  label: {
    width: "100%",
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 6,
    textAlign: "left",
  },

  input: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    textAlign: "right",
    color: "#0F172A",
  },

  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
