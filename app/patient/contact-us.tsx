import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import BackButton from "../../components/BackButton";

export default function ContactUsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <View style={styles.header}>
        <Text style={styles.title}>تواصل معنا</Text>
        <Text style={styles.subtitle}>
          نحن سعداء باستقبال استفساراتكم وملاحظاتكم
        </Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.value}>mohammadaltayeh@gmail.com</Text>
          <Ionicons name="mail" size={22} color="#7C3AED" />
        </View>

        <View style={styles.row}>
          <Text style={styles.value}>0798422978</Text>
          <Ionicons name="call" size={22} color="#7C3AED" />
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.value}>ibrahimalbeshtawi@gmail.com</Text>
          <Ionicons name="mail" size={22} color="#7C3AED" />
        </View>

        <View style={styles.row}>
          <Text style={styles.value}>0798267262</Text>
          <Ionicons name="call" size={22} color="#7C3AED" />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>فريق احكِ جاهز دائماً لمساعدتك</Text>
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
    marginTop: 50,
    marginBottom: 30,
    alignItems: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 10,
  },

  subtitle: {
    color: "#CBD5E1",
    fontSize: 15,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#334155",
  },

  row: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "right",
    flex: 1,
    marginRight: 12,
  },

  footer: {
    marginTop: "auto",
    marginBottom: 30,
    alignItems: "center",
  },

  footerText: {
    color: "#94A3B8",
    fontSize: 14,
  },
});
