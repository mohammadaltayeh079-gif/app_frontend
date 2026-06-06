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

export default function SafeSpaceScreen() {
  const handleMyChats = () => {
    router.push("/patient/patient-chats" as any);
  };

  const handleIndividualSession = () => {
    router.push("/patient/individual-session" as any);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <BackButton />
          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => router.push("/patient/home" as any)}
            activeOpacity={0.8}
          >
            <Text style={styles.homeIcon}>⌂</Text>
          </TouchableOpacity>

          <Text style={styles.smallText}>مرحبًا بك في</Text>
          <Text style={styles.title}>Safe Space</Text>

          <Text style={styles.description}>
            مساحتك الآمنة للتحدث بحرية والحصول على الدعم بسرية وخصوصية
          </Text>

          <View style={styles.line} />
        </View>

        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>💬</Text>
          </View>

          <Text style={styles.cardTitle}>محادثاتي</Text>

          <Text style={styles.cardDesc}>
            تابع محادثاتك الخاصة مع الطبيب واطلب الدعم في أي وقت
          </Text>

          <TouchableOpacity
            style={styles.actionButton}
            activeOpacity={0.9}
            onPress={handleMyChats}
          >
            <Text style={styles.actionButtonText}>فتح المحادثات</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>🎙️</Text>
          </View>

          <Text style={styles.cardTitle}>الجلسة الفردية</Text>

          <Text style={styles.cardDesc}>
            أدخل كود الجلسة الذي أرسله الطبيب للانضمام إلى جلستك الصوتية
          </Text>

          <TouchableOpacity
            style={styles.actionButton}
            activeOpacity={0.9}
            onPress={handleIndividualSession}
          >
            <Text style={styles.actionButtonText}>الدخول إلى الجلسة</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quoteCard}>
          <Text style={styles.quoteMark}>”</Text>

          <Text style={styles.quoteText}>
            لا بأس أن تطلب المساعدة، أنت لا تواجه هذا وحدك.
          </Text>

          <Text style={styles.heart}>💜</Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>🔒</Text>
            <Text style={styles.infoTitle}>خصوصية</Text>
            <Text style={styles.infoText}>محادثاتك سرية</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>🛡️</Text>
            <Text style={styles.infoTitle}>أمان</Text>
            <Text style={styles.infoText}>بيئة داعمة</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>❤️</Text>
            <Text style={styles.infoTitle}>دعم</Text>
            <Text style={styles.infoText}>مختصون مؤهلون</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#05070D",
  },

  container: {
    paddingHorizontal: 22,
    paddingTop: 50,
    paddingBottom: 36,
    backgroundColor: "#05070D",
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
    backgroundColor: "#10131B",
    borderWidth: 1,
    borderColor: "#1F2430",
    justifyContent: "center",
    alignItems: "center",
  },

  homeIcon: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },

  smallText: {
    color: "#D1D5DB",
    fontSize: 14,
    marginBottom: 6,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  description: {
    marginTop: 10,
    color: "#D1D5DB",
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
    backgroundColor: "#10131B",
    borderRadius: 26,
    padding: 24,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#1F2430",
    shadowColor: "#8B5CF6",
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },

  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#24163B",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end",
    marginBottom: 14,
  },

  icon: {
    fontSize: 26,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    textAlign: "right",
    marginBottom: 8,
  },

  cardDesc: {
    color: "#D1D5DB",
    fontSize: 15,
    textAlign: "right",
    marginBottom: 18,
    lineHeight: 24,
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
    backgroundColor: "#10131B",
    borderRadius: 26,
    padding: 24,
    marginTop: 4,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#1F2430",
    alignItems: "center",
  },

  quoteMark: {
    color: "#8B5CF6",
    fontSize: 34,
    fontWeight: "900",
  },

  quoteText: {
    color: "#FFFFFF",
    fontSize: 17,
    lineHeight: 30,
    textAlign: "center",
    fontWeight: "600",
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
    backgroundColor: "#10131B",
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: "#1F2430",
    alignItems: "center",
  },

  infoIcon: {
    fontSize: 24,
    marginBottom: 8,
  },

  infoTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 6,
  },

  infoText: {
    color: "#A1A1AA",
    fontSize: 11,
    textAlign: "center",
    lineHeight: 17,
  },
});
