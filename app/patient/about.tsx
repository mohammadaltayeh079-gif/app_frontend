import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import BackButton from "../../components/BackButton";
export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.appName}>احكِ</Text>

          <Text style={styles.version}>الإصدار 1.0</Text>

          <Text style={styles.description}>
            احكِ هو تطبيق يهدف إلى دعم الصحة النفسية وتسهيل الوصول إلى الخدمات
            النفسية بطريقة آمنة وسهلة.
          </Text>

          <Text style={styles.description}>
            يوفر التطبيق بيئة رقمية تساعد المستخدمين على التواصل مع المختصين
            النفسيين والاستفادة من المحتوى العلاجي والتوعوي في مكان واحد.
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>الخدمات المتوفرة</Text>

            <Text style={styles.item}>• التواصل مع المختصين النفسيين</Text>
            <Text style={styles.item}>• الجلسات الفردية </Text>
            <Text style={styles.item}>• الخطط العلاجية</Text>
            <Text style={styles.item}>• الدورات </Text>
            <Text style={styles.item}>• التمارين النفسية</Text>
            <Text style={styles.item}>• المساحة الآمنة</Text>
            <Text style={styles.item}>• المساعد الذكي أنيس</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>رسالتنا</Text>

            <Text style={styles.description}>
              نؤمن بأن الدعم النفسي يجب أن يكون متاحاً للجميع، لذلك تم تصميم
              احكِ ليكون منصة آمنة وسهلة الاستخدام تساعد الأفراد على الاهتمام
              بصحتهم النفسية وتحسين جودة حياتهم.
            </Text>
          </View>

          <Text style={styles.footer}>مشروع تخرج - جامعة الحسين بن طلال</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  card: {
    margin: 20,
    padding: 24,
    backgroundColor: "#1E293B",
    borderRadius: 24,
  },
  logo: {
    fontSize: 60,
    textAlign: "center",
  },
  appName: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginTop: 10,
  },
  version: {
    color: "#A78BFA",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 25,
    fontSize: 14,
  },
  description: {
    color: "#E2E8F0",
    fontSize: 16,
    lineHeight: 28,
    textAlign: "right",
    marginBottom: 12,
  },
  section: {
    marginTop: 25,
  },
  sectionTitle: {
    color: "#A78BFA",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "right",
  },
  item: {
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 10,
    textAlign: "right",
  },
  footer: {
    marginTop: 30,
    textAlign: "center",
    color: "#94A3B8",
    fontSize: 14,
  },
});
