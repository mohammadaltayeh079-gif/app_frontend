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
import BackButton from "../../components/BackButton";

export default function RequestCourseDetailsScreen() {
  const { courseTitle, courseSummary, coverImage } = useLocalSearchParams<{
    courseTitle?: string;
    courseSummary?: string;
    coverImage?: string;
  }>();

  const [goalsText, setGoalsText] = useState("");
  const [price, setPrice] = useState("");
  const [stagesCount, setStagesCount] = useState("1");

  const handleNext = () => {
    if (!goalsText.trim() || !price.trim() || !stagesCount.trim()) {
      Alert.alert("تنبيه", "يرجى تعبئة أهداف الدورة والسعر وعدد المراحل");
      return;
    }
    console.log("COURSE DETAILS NEXT:", {
      courseTitle,
      courseSummary,
      coverImage,
      goalsText,
      price,
      stagesCount,
    });
    router.push({
      pathname: "/doctor/request-course-stages" as any,
      params: {
        courseTitle: String(courseTitle || ""),
        courseSummary: String(courseSummary || ""),
        coverImage: String(coverImage || ""),
        goalsText,
        price,
        stagesCount,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>تفاصيل الدورة</Text>

        <Text style={styles.subtitle}>
          أضف أهداف الدورة والسعر وعدد المراحل قبل بناء المحتوى
        </Text>

        <View style={styles.noticeBox}>
          <Text style={styles.noticeText}>
            تنبيه: جميع المعلومات التي يتم إدخالها هنا يجب أن تكون صحيحة
            وحقيقية، لأنها ستظهر للمريض بعد اعتماد الدورة، كما سيتم مراجعتها من
            قبل الإدارة قبل النشر.
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>أهداف الدورة</Text>

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="مثال: مساعدة المريض على فهم أساسيات إدارة القلق"
            placeholderTextColor="#94A3B8"
            value={goalsText}
            onChangeText={setGoalsText}
            multiline
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>السعر</Text>

          <TextInput
            style={styles.input}
            placeholder="مثال: 20"
            placeholderTextColor="#94A3B8"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>عدد مراحل الدورة</Text>

          <View style={styles.counterRow}>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => {
                const current = Number(stagesCount) || 1;
                if (current <= 1) return;
                setStagesCount(String(current - 1));
              }}
            >
              <Text style={styles.counterButtonText}>-</Text>
            </TouchableOpacity>

            <View style={styles.counterValueBox}>
              <Text style={styles.counterValue}>{stagesCount}</Text>
            </View>

            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => {
                const current = Number(stagesCount) || 1;
                setStagesCount(String(current + 1));
              }}
            >
              <Text style={styles.counterButtonText}>+</Text>
            </TouchableOpacity>
          </View>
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

  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "left",
    lineHeight: 22,
    marginBottom: 18,
  },

  noticeBox: {
    backgroundColor: "#FEF3C7",
    borderWidth: 1,
    borderColor: "#FCD34D",
    borderRadius: 14,
    padding: 14,
    marginBottom: 22,
  },

  noticeText: {
    fontSize: 13,
    color: "#92400E",
    lineHeight: 24,
    textAlign: "left",
    fontWeight: "600",
  },

  inputContainer: {
    marginBottom: 20,
    width: "100%",
  },

  label: {
    fontSize: 15,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 9,
    textAlign: "left",
    alignSelf: "flex-start",
  },

  input: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    textAlign: "right",
    fontSize: 14,
    color: "#0F172A",
  },

  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },

  counterRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },

  counterButton: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#4F46E5",
    alignItems: "center",
    justifyContent: "center",
  },

  counterButtonText: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
  },

  counterValueBox: {
    width: 90,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },

  counterValue: {
    fontSize: 20,
    fontWeight: "900",
    color: "#0F172A",
  },

  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
});
