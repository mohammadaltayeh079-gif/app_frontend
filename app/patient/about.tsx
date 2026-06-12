import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import BackButton from "../../components/BackButton";
export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.appName}>احكِ</Text>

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

            <View style={styles.itemsContainer}>
              <Text style={styles.item}>• التواصل مع المختصين النفسيين</Text>
              <Text style={styles.item}>• الجلسات الفردية</Text>
              <Text style={styles.item}>• الخطط العلاجية</Text>
              <Text style={styles.item}>• الدورات التدريبية</Text>
              <Text style={styles.item}>• التمارين النفسية</Text>
              <Text style={styles.item}>• المساحة الآمنة</Text>
              <Text style={styles.item}>• المساعد الذكي أنيس</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>رسالتنا</Text>

            <View style={styles.itemsContainer}>
              <Text style={styles.description}>
                نؤمن بأن الدعم النفسي يجب أن يكون متاحاً للجميع، لذلك تم تصميم
                احكِ ليكون منصة آمنة وسهلة الاستخدام تساعد الأفراد على الاهتمام
                بصحتهم النفسية وتحسين جودة حياتهم.
              </Text>
            </View>
          </View>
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
    marginHorizontal: 20,
    marginTop: 70,
    marginBottom: 25,
    padding: 24,
    backgroundColor: "#1E293B",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#334155",
  },

  appName: {
    fontSize: 38,
    fontWeight: "900",
    color: "#7C3AED",
    textAlign: "center",
  },

  version: {
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 25,
    fontSize: 15,
  },

  description: {
    color: "#E2E8F0",
    fontSize: 16,
    lineHeight: 30,
    textAlign: "left",
    width: "100%",
    marginBottom: 12,
  },

  section: {
    marginTop: 28,
    backgroundColor: "#0F172A",
    borderRadius: 18,
    padding: 18,
    alignItems: "flex-end",
  },

  sectionTitle: {
    color: "#A78BFA",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 15,
    textAlign: "right",
    writingDirection: "rtl",
  },

  item: {
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 12,
    textAlign: "left",
    width: "100%",
    lineHeight: 26,
  },

  footer: {
    marginTop: 35,
    textAlign: "center",
    color: "#94A3B8",
    fontSize: 14,
  },
  itemsContainer: {
    width: "100%",
    alignItems: "flex-end",
  },
});
