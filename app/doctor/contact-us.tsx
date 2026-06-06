import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import BackButton from "../../components/BackButton";
export default function ContactUsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <Text style={styles.title}>تواصل معنا</Text>

      <View style={styles.card}>
        <Text style={styles.item}>📧 mohammadaltayeh@gmail.com</Text>
        <Text style={styles.item}>📱 0798422978</Text>
      </View>

      <View style={[styles.card, { marginTop: 20 }]}>
        <Text style={styles.item}>📧 ibrahimalbeshtawi@gmail.com</Text>
        <Text style={styles.item}>📱 0798267262</Text>
      </View>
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
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#1E293B",
    padding: 25,
    borderRadius: 18,
  },
  item: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 15,
  },
});
