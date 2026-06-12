import { router } from "expo-router";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function AccountEntryScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>مرحباً بك</Text>
        <Text style={styles.subtitle}>اختر الطريقة المناسبة للمتابعة</Text>
      </View>

      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.9}
        onPress={() => router.push("/patient/guest-setup" as any)}
      >
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>👤</Text>
        </View>

        <Text style={styles.cardTitle}>إنشاء حساب جديد</Text>
        <Text style={styles.cardDescription}>
          ابدأ باستخدام منصة احكِ على هذا الجهاز
        </Text>

        <View style={styles.button}>
          <Text style={styles.buttonText}>إنشاء الحساب</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.9}
        onPress={() => router.push("/recover-account" as any)}
      >
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>🔑</Text>
        </View>

        <Text style={styles.cardTitle}>استعادة حساب</Text>
        <Text style={styles.cardDescription}>
          استعادة حسابك باستخدام رمز الاستعادة وكلمة المرور
        </Text>

        <View style={styles.button}>
          <Text style={styles.buttonText}>استعادة الحساب</Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.footerText}>خصوصيتك وأمان بياناتك هي أولويتنا</Text>
    </SafeAreaView>
  );
}

const PRIMARY = "#6F3DBA";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 22,
    justifyContent: "center",
  },

  header: {
    marginBottom: 28,
    alignItems: "center",
  },

  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#111827",
    marginBottom: 8,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 24,
  },

  card: {
    backgroundColor: "#F8FAFC",
    borderRadius: 26,
    padding: 22,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#b29ad5",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 16,
  },

  icon: {
    fontSize: 29,
  },

  cardTitle: {
    fontSize: 21,
    fontWeight: "900",
    color: "#111827",
    textAlign: "center",
    marginBottom: 8,
  },

  cardDescription: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 18,
  },

  button: {
    backgroundColor: PRIMARY,
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
    textAlign: "center",
  },

  footerText: {
    marginTop: 8,
    textAlign: "center",
    color: "#111827",
    fontSize: 13,
    fontWeight: "700",
  },
});
