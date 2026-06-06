import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CreateSessionScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={["#7B4DCC", "#5E2B97"]} style={styles.header}>
          <Text style={styles.title}>إنشاء جلسة</Text>
          <Text style={styles.subtitle}>
            اختر نوع الجلسة التي تريد إنشاءها للمريض أو لمجموعة مرضى
          </Text>
        </LinearGradient>

        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.9}
          onPress={() => router.push("/doctor/individual-session" as any)}
        >
          <View style={styles.iconBox}>
            <Text style={styles.icon}>👤</Text>
          </View>

          <View style={styles.textBox}>
            <Text style={styles.cardTitle}>جلسة فردية</Text>
            <Text style={styles.cardDesc}>
              إنشاء جلسة صوتية خاصة بينك وبين مريض واحد مع إرسال كود الجلسة
              تلقائيًا للمريض داخل المحادثة.
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.9}
          onPress={() => router.push("/doctor/group-session" as any)}
        >
          <View style={styles.iconBox}>
            <Text style={styles.icon}>👥</Text>
          </View>

          <View style={styles.textBox}>
            <Text style={styles.cardTitle}>جلسة جماعية</Text>
            <Text style={styles.cardDesc}>
              إنشاء جلسة صوتية جماعية يستطيع أكثر من مريض الانضمام إليها
              باستخدام كود الجلسة.
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F3F8",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    borderRadius: 28,
    padding: 24,
    marginBottom: 22,
  },

  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "right",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    color: "#EEE7F8",
    textAlign: "right",
    lineHeight: 24,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2D8EF",
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 14,
  },

  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: "#F4EEFB",
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    fontSize: 28,
  },

  textBox: {
    flex: 1,
    alignItems: "flex-end",
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: "#33164F",
    textAlign: "right",
    marginBottom: 6,
  },

  cardDesc: {
    fontSize: 14,
    color: "#7A6B8E",
    textAlign: "right",
    lineHeight: 23,
  },
});
