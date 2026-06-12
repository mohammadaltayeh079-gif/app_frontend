import { router } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function MyRequestsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>طلباتي</Text>
          <Text style={styles.subtitle}>
            من هنا يمكنك إرسال طلب دورة أو طلب خطة علاجية للإدارة.
          </Text>
        </View>

        <View style={styles.cardContainer}>
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => router.push("/doctor/request-course")}
          >
            <Text style={styles.icon}>🎓</Text>
            <Text style={styles.cardTitle}>طلب دورة</Text>
            <Text style={styles.cardDesc}>
              إضافة طلب دورة تدريبية ليتم مراجعتها واعتمادها من قبل الإدارة
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => router.push("/doctor/request-plan")}
          >
            <Text style={styles.icon}>📋</Text>
            <Text style={styles.cardTitle}>طلب خطة علاجية</Text>
            <Text style={styles.cardDesc}>
              إرسال طلب خطة علاجية ليتم مراجعتها واعتمادها من قبل الادارة
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.noteBox}>
          <Text style={styles.noteTitle}>ملاحظة</Text>
          <Text style={styles.noteText}>
            لمتابعة حالة الطلبات، انتقل إلى صفحة طلبات قيد المراجعة.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const rtlText = {
  textAlign: "right" as const,
  writingDirection: "rtl" as const,
};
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
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
    textAlign: "right",
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
  },

  cardContainer: {
    gap: 16,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#0F172A",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  icon: {
    fontSize: 28,
    marginBottom: 10,
    textAlign: "left",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
    textAlign: "left",
  },

  cardDesc: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "left",
    lineHeight: 21,
  },

  noteBox: {
    marginTop: 22,
    backgroundColor: "#EEF2FF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#C7D2FE",
    alignItems: "flex-start",
  },

  noteTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#312E81",
    marginBottom: 4,
    textAlign: "right",
  },

  noteText: {
    fontSize: 13,
    color: "#4338CA",
    lineHeight: 21,
  },
});
