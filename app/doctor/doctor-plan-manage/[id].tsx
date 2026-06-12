import BackButton from "@/components/BackButton";
import { router, useLocalSearchParams } from "expo-router";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
} from "react-native";

export default function DoctorPlanManageScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const goToPlanDetails = () => {
    router.push({
      pathname: "/doctor/doctor-plan-details/[id]" as any,
      params: { id: String(id) },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>إدارة الخطة</Text>

        <Text style={styles.subtitle}>اختر ما تريد متابعته داخل الخطة</Text>

        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.9}
          onPress={goToPlanDetails}
        >
          <Text style={styles.icon}>📋</Text>

          <Text style={styles.optionTitle}>عرض الخطة</Text>

          <Text style={styles.optionDescription}>
            مشاهدة تفاصيل الخطة، المراحل، العناصر، الوصف والسعر.
          </Text>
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
    padding: 22,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
  },

  icon: {
    fontSize: 34,
    marginBottom: 12,
  },

  optionTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#312E81",
    textAlign: "center",
    marginBottom: 8,
  },

  optionDescription: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 23,
  },
});
