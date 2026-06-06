import BackButton from "@/components/BackButton";
import { router } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DoctorSafeSpaceScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => router.push("/doctor/home" as any)}
          >
            <Text style={styles.backIcon}>⌂</Text>
          </TouchableOpacity>

          <Text style={styles.smallText}>مساحة الطبيب</Text>
          <Text style={styles.title}>Safe Space</Text>

          <Text style={styles.description}>
            إدارة المحادثات والجلسات الفردية والجماعية في بيئة آمنة ومنظمة
          </Text>

          <View style={styles.line} />
        </View>

        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>💬</Text>
          </View>

          <Text style={styles.cardTitle}>محادثاتي</Text>

          <Text style={styles.cardDesc}>
            تابع محادثات المرضى وأرسل الرسائل واستقبل الطلبات الجديدة
          </Text>

          <TouchableOpacity
            style={styles.actionButton}
            activeOpacity={0.9}
            onPress={() => router.push("/doctor/chat" as any)}
          >
            <Text style={styles.actionButtonText}>فتح المحادثات</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>🎙️</Text>
          </View>

          <Text style={styles.cardTitle}>الجلسات الصوتية</Text>

          <Text style={styles.cardDesc}>
            إنشاء جلسات فردية أو جماعية وإرسال أكواد الانضمام للمرضى تلقائياً
          </Text>

          <TouchableOpacity
            style={styles.actionButton}
            activeOpacity={0.9}
            onPress={() => router.push("/doctor/create-session" as any)}
          >
            <Text style={styles.actionButtonText}>إنشاء جلسة</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quoteCard}>
          <Text style={styles.quoteMark}>”</Text>

          <Text style={styles.quoteText}>
            وجودك ودعمك قد يكونان بداية التغيير الحقيقي في حياة المريض.
          </Text>

          <Text style={styles.heart}>💜</Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>🔒</Text>
            <Text style={styles.infoTitle}>خصوصية</Text>
            <Text style={styles.infoText}>بيانات مشفرة وآمنة</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>🛡️</Text>
            <Text style={styles.infoTitle}>حماية</Text>
            <Text style={styles.infoText}>جلسات آمنة ومنظمة</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>❤️</Text>
            <Text style={styles.infoTitle}>دعم</Text>
            <Text style={styles.infoText}>تواصل مباشر مع المرضى</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#07153A",
  },

  container: {
    paddingHorizontal: 22,
    paddingTop: 50,
    paddingBottom: 36,
  },

  header: {
    alignItems: "center",
    marginBottom: 28,
    position: "relative",
  },

  homeButton: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#10204F",
    justifyContent: "center",
    alignItems: "center",
  },

  backIcon: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },

  smallText: {
    color: "#CBD5E1",
    fontSize: 14,
    marginBottom: 6,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900",
  },

  description: {
    marginTop: 10,
    color: "#CBD5E1",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 24,
  },

  line: {
    width: 42,
    height: 4,
    backgroundColor: "#8B5CF6",
    borderRadius: 999,
    marginTop: 18,
  },

  card: {
    backgroundColor: "#10204F",
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
  },

  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#1B2E68",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end",
    marginBottom: 14,
  },

  icon: {
    fontSize: 28,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    textAlign: "right",
    marginBottom: 8,
  },

  cardDesc: {
    color: "#CBD5E1",
    fontSize: 15,
    textAlign: "right",
    lineHeight: 24,
    marginBottom: 18,
  },

  actionButton: {
    backgroundColor: "#7B4DCC",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },

  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  quoteCard: {
    backgroundColor: "#10204F",
    borderRadius: 24,
    padding: 22,
    alignItems: "center",
    marginBottom: 18,
  },

  quoteMark: {
    color: "#A78BFA",
    fontSize: 34,
    fontWeight: "900",
  },

  quoteText: {
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 28,
    fontSize: 16,
    marginTop: 6,
  },

  heart: {
    fontSize: 22,
    marginTop: 12,
  },

  infoRow: {
    flexDirection: "row-reverse",
    gap: 10,
  },

  infoBox: {
    flex: 1,
    backgroundColor: "#10204F",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
  },

  infoIcon: {
    fontSize: 24,
    marginBottom: 8,
  },

  infoTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 4,
  },

  infoText: {
    color: "#CBD5E1",
    fontSize: 11,
    textAlign: "center",
  },
});
