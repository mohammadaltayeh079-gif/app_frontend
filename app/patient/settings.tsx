import { router } from "expo-router";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity } from "react-native";
import BackButton from "../../components/BackButton";
export default function PatientSettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <Text style={styles.title}>الإعدادات</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/patient/change-password" as any)}
      >
        <Text style={styles.cardTitle}>🔒 تغيير كلمة المرور</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/patient/about" as any)}
      >
        <Text style={styles.cardTitle}>ℹ️ عن التطبيق</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/patient/contact-us" as any)}
      >
        <Text style={styles.cardTitle}>📩 تواصل معنا</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#1E293B",
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
