import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function PatientSettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <View style={styles.header}>
        <Text style={styles.title}>الإعدادات</Text>
        <Text style={styles.subtitle}>
          تحكم في إعدادات حسابك وتجربة استخدامك
        </Text>
      </View>

      <View style={styles.cardsContainer}>
        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => router.push("/patient/change-password" as any)}
        >
          <Ionicons name="chevron-back" size={26} color="#FFFFFF" />

          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>تغيير كلمة المرور</Text>
            <Text style={styles.cardDesc}>
              قم بتحديث كلمة المرور الخاصة بحسابك
            </Text>
          </View>

          <View style={styles.iconCircle}>
            <Ionicons name="lock-closed" size={28} color="#5EEAD4" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => router.push("/patient/about" as any)}
        >
          <Ionicons name="chevron-back" size={26} color="#FFFFFF" />

          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>عن التطبيق</Text>
            <Text style={styles.cardDesc}>تعرف أكثر على تطبيق احكِ</Text>
          </View>

          <View style={styles.iconCircle}>
            <Ionicons name="information-circle" size={31} color="#60A5FA" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => router.push("/patient/contact-us" as any)}
        >
          <Ionicons name="chevron-back" size={26} color="#FFFFFF" />

          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>تواصل معنا</Text>
            <Text style={styles.cardDesc}>نحن هنا للإجابة على استفساراتك</Text>
          </View>

          <View style={styles.iconCircle}>
            <Ionicons name="mail" size={28} color="#2DD4BF" />
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.logo}>احكِ</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    marginTop: 45,
    marginBottom: 35,
    alignItems: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    color: "#CBD5E1",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
  },

  cardsContainer: {
    gap: 16,
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 24,
    paddingVertical: 18,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 6,
  },

  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },

  cardText: {
    flex: 1,
    alignItems: "flex-end",
    marginHorizontal: 14,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    textAlign: "right",
    marginBottom: 6,
  },

  cardDesc: {
    color: "#CBD5E1",
    fontSize: 14,
    textAlign: "right",
    lineHeight: 20,
  },

  footer: {
    marginTop: "auto",
    marginBottom: 28,
    alignItems: "center",
  },

  logo: {
    color: "#7C3AED",
    fontSize: 34,
    fontWeight: "900",
    marginBottom: 8,
  },

  version: {
    color: "#94A3B8",
    fontSize: 14,
  },
});
