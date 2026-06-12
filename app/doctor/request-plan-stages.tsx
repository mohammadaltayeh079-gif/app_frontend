import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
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
import BackButton from "../../components/BackButton";

type ContentItem = {
  title: string;
  description: string;
  expectedResult?: string;
};

type StageItem = {
  id: number;
  stageNumber: number;
  stageTitle: string;
  description: string;
  individualSessionsCount: string;
  videosCount: string;
  activitiesCount: string;
  individualSessions: ContentItem[];
  videos: ContentItem[];
  activities: ContentItem[];
};

export default function RequestPlanStagesScreen() {
  const params = useLocalSearchParams<any>();

  const [stages, setStages] = useState<StageItem[]>([]);
  const [validationErrors, setValidationErrors] = useState({
    individualSessions: false,
    videos: false,
    activities: false,
  });

  useEffect(() => {
    const count = Number(params.stagesCount) || 0;

    setStages(
      Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        stageNumber: index + 1,
        stageTitle: "",
        description: "",
        individualSessionsCount: "",
        videosCount: "",
        activitiesCount: "",
        individualSessions: [],
        videos: [],
        activities: [],
      })),
    );
  }, []);

  const updateStage = (
    stageNumber: number,
    field: keyof StageItem,
    value: any,
  ) => {
    setStages((prev) =>
      prev.map((stage) =>
        stage.stageNumber === stageNumber
          ? { ...stage, [field]: value }
          : stage,
      ),
    );
  };

  const buildDynamicInputs = (
    stageNumber: number,
    field: "individualSessions" | "videos" | "activities",
    count: number,
  ) => {
    setStages((prev) =>
      prev.map((stage) => {
        if (stage.stageNumber !== stageNumber) return stage;

        return {
          ...stage,
          [field]: Array.from({ length: count }, (_, index) => ({
            title: stage[field][index]?.title || "",
            description: stage[field][index]?.description || "",
            expectedResult: stage[field][index]?.expectedResult || "",
          })),
        };
      }),
    );
  };

  const updateContent = (
    stageNumber: number,
    type: "individualSessions" | "videos" | "activities",
    index: number,
    field: "title" | "description" | "expectedResult",
    value: string,
  ) => {
    setStages((prev) =>
      prev.map((stage) => {
        if (stage.stageNumber !== stageNumber) return stage;

        const updated = [...stage[type]];

        updated[index] = {
          ...updated[index],
          [field]: value,
        };

        return {
          ...stage,
          [type]: updated,
        };
      }),
    );
  };

  const handleNext = () => {
    const hasEmptyStages = stages.some(
      (stage) => !stage.stageTitle.trim() || !stage.description.trim(),
    );

    if (hasEmptyStages) {
      Alert.alert("تنبيه", "يرجى تعبئة عنوان ووصف جميع المراحل");
      return;
    }

    const totalIndividualSessions = stages.reduce(
      (sum, stage) => sum + Number(stage.individualSessionsCount || 0),
      0,
    );

    const totalVideos = stages.reduce(
      (sum, stage) => sum + Number(stage.videosCount || 0),
      0,
    );

    const totalActivities = stages.reduce(
      (sum, stage) => sum + Number(stage.activitiesCount || 0),
      0,
    );

    const individualError =
      totalIndividualSessions > Number(params.individualSessionsCount || 0);

    const videosError = totalVideos > Number(params.videosCount || 0);

    const activitiesError =
      totalActivities > Number(params.activitiesCount || 0);

    if (individualError || videosError || activitiesError) {
      Alert.alert(
        "تنبيه",
        "تأكد أن أعداد المحتوى داخل المراحل لا تتجاوز العدد الكلي المحدد",
      );
      return;
    }

    const cleanedStages = stages.map((stage) => ({
      stageNumber: stage.stageNumber,
      stageTitle: stage.stageTitle,
      description: stage.description,

      individualSessions: stage.individualSessions.map((item) => ({
        title: item.title,
        description: item.description,
        content: item.description,
        expectedResult: item.expectedResult || "",
        expectedGoal: item.expectedResult || "",
      })),

      videos: stage.videos.map((item) => ({
        title: item.title,
        description: item.description,
        content: item.description,
      })),

      activities: stage.activities.map((item) => ({
        title: item.title,
        description: item.description,
        content: item.description,
      })),
    }));

    router.push({
      pathname: "/doctor/request-plan-final",
      params: {
        ...params,
        stages: JSON.stringify(cleanedStages),
      },
    });
  };

  const renderLabelInput = (
    label: string,
    value: string,
    onChangeText: (value: string) => void,
    placeholder: string,
    multiline = false,
    keyboardType: "default" | "numeric" = "default",
  ) => {
    return (
      <View style={styles.fieldBox}>
        <Text style={styles.inputLabel}>{label}</Text>

        <TextInput
          style={[styles.input, multiline && styles.textArea]}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          keyboardType={keyboardType}
        />
      </View>
    );
  };

  const renderDynamicSection = (
    stage: StageItem,
    title: string,
    countField: "individualSessionsCount" | "videosCount" | "activitiesCount",
    dataField: "individualSessions" | "videos" | "activities",
    showExpectedResult: boolean,
  ) => {
    const hasError =
      (countField === "individualSessionsCount" &&
        validationErrors.individualSessions) ||
      (countField === "videosCount" && validationErrors.videos) ||
      (countField === "activitiesCount" && validationErrors.activities);

    return (
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>{title}</Text>

        <View style={styles.fieldBox}>
          <Text style={styles.inputLabel}>العدد داخل هذه المرحلة</Text>

          <TextInput
            style={[styles.input, hasError ? styles.errorInput : null]}
            placeholder="مثال: 2"
            value={stage[countField]}
            onChangeText={(value) => {
              updateStage(stage.stageNumber, countField, value);
              buildDynamicInputs(
                stage.stageNumber,
                dataField,
                Number(value) || 0,
              );
            }}
            keyboardType="numeric"
          />
        </View>

        {hasError && (
          <Text style={styles.errorText}>تجاوزت العدد الكلي المحدد</Text>
        )}

        {(stage[dataField] || []).map((item, index) => (
          <View key={index} style={styles.dynamicBox}>
            <Text style={styles.dynamicTitle}>
              {title} {index + 1}
            </Text>

            {renderLabelInput(
              "العنوان",
              item.title,
              (value) =>
                updateContent(
                  stage.stageNumber,
                  dataField,
                  index,
                  "title",
                  value,
                ),
              `اكتب عنوان ${title}`,
            )}

            {renderLabelInput(
              "الوصف الذي سيظهر للمريض قبل الاشتراك",
              item.description,
              (value) =>
                updateContent(
                  stage.stageNumber,
                  dataField,
                  index,
                  "description",
                  value,
                ),
              "اكتب الوصف هنا",
              true,
            )}

            {showExpectedResult &&
              renderLabelInput(
                "ما المتوقع أن يستفيد المريض؟",
                item.expectedResult || "",
                (value) =>
                  updateContent(
                    stage.stageNumber,
                    dataField,
                    index,
                    "expectedResult",
                    value,
                  ),
                "اكتب الفائدة المتوقعة للمريض",
                true,
              )}
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>مراحل الخطة</Text>
          <Text style={styles.subtitle}>
            قم ببناء محتوى كل مرحلة كما سيظهر للمريض قبل الاشتراك
          </Text>
        </View>

        {stages.map((stage) => (
          <View key={stage.id} style={styles.stageCard}>
            <Text style={styles.stageTitle}>المرحلة {stage.stageNumber}</Text>

            {renderLabelInput(
              "عنوان المرحلة",
              stage.stageTitle,
              (value) => updateStage(stage.stageNumber, "stageTitle", value),
              "اكتب عنوان المرحلة",
            )}

            {renderLabelInput(
              "وصف المرحلة",
              stage.description,
              (value) => updateStage(stage.stageNumber, "description", value),
              "اكتب وصف المرحلة",
              true,
            )}

            {params.includeIndividualSessions === "true" &&
              renderDynamicSection(
                stage,
                "جلسة فردية",
                "individualSessionsCount",
                "individualSessions",
                true,
              )}

            {params.includeVideos === "true" &&
              renderDynamicSection(
                stage,
                "فيديو",
                "videosCount",
                "videos",
                false,
              )}

            {params.includeActivities === "true" &&
              renderDynamicSection(
                stage,
                "نشاط",
                "activitiesCount",
                "activities",
                false,
              )}
          </View>
        ))}

        <TouchableOpacity style={styles.button} onPress={handleNext}>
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
    paddingTop: 20,
  },

  header: {
    marginBottom: 20,
    alignItems: "flex-start",
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
    textAlign: "left",
  },

  subtitle: {
    color: "#64748B",
    fontSize: 14,
    textAlign: "left",
    lineHeight: 22,
  },

  stageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  stageTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 16,
  },

  sectionCard: {
    marginTop: 16,
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 14,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#4338CA",
    textAlign: "left",
    marginBottom: 12,
  },

  dynamicBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  dynamicTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 12,
  },

  fieldBox: {
    width: "100%",
    marginBottom: 12,
    alignItems: "flex-start",
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 7,
    textAlign: "right",
    alignSelf: "flex-start",
  },

  input: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    textAlign: "right",
  },

  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },

  errorInput: {
    borderColor: "#EF4444",
    borderWidth: 2,
  },

  errorText: {
    color: "#EF4444",
    fontSize: 13,
    fontWeight: "700",
    textAlign: "right",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 30,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
