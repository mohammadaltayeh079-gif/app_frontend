import BackButton from "@/components/BackButton";
import { router, useLocalSearchParams } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DoctorCourseManageScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const goToCourseDetails = () => {
    router.push({
      pathname: "/doctor/doctor-course-details/[id]" as any,
      params: { id: String(id) },
    });
  };

  const goToSubscriptions = () => {
    router.push({
      pathname: "/doctor/doctor-course-subscriptions/[id]" as any,
      params: { id: String(id) },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>إدارة الدورة</Text>

        <Text style={styles.subtitle}>اختر ما تريد متابعته داخل الدورة</Text>

        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.9}
          onPress={goToCourseDetails}
        >
          <View style={styles.iconBox}>
            <Text style={styles.icon}>📚</Text>
          </View>

          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>عرض الدورة</Text>
            <Text style={styles.optionDescription}>
              مشاهدة تفاصيل الدورة، المراحل، الفيديوهات، الوصف والسعر.
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.9}
          onPress={goToSubscriptions}
        >
          <View style={styles.iconBox}>
            <Text style={styles.icon}>👥</Text>
          </View>

          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>عرض الاشتراكات</Text>
            <Text style={styles.optionDescription}>
              متابعة المرضى المشتركين، تاريخ الاشتراك، والمرحلة التي وصلوا لها.
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Text style={styles.backButtonText}>العودة</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 22,
  },

  title: {
    marginTop: 24,
    fontSize: 30,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 24,
    marginBottom: 22,
  },

  optionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 14,
  },

  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    fontSize: 28,
  },

  optionContent: {
    flex: 1,
  },

  optionTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: "#312E81",
    textAlign: "right",
    marginBottom: 6,
  },

  optionDescription: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 23,
  },

  backButton: {
    marginTop: 8,
    alignItems: "center",
    paddingVertical: 14,
  },

  backButtonText: {
    color: "#475569",
    fontWeight: "800",
  },
});
