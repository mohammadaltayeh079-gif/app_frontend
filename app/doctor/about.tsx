import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import BackButton from "../../components/BackButton";
export default function DoctorAboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.appName}>احكِ</Text>

          <Text style={styles.version}>الإصدار 1.0</Text>

          <Text style={styles.description}>مرحباً بك في منصة احكِ.</Text>

          <Text style={styles.description}>
            تم تصميم احكِ لتكون منصة متخصصة تدعم المختصين في مجال الصحة النفسية
            وتساعدهم على تقديم خدماتهم بطريقة احترافية وآمنة من خلال بيئة رقمية
            متكاملة.
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>الخدمات المتوفرة للمختصين</Text>

            <Text style={styles.item}>• إدارة المرضى ومتابعة تقدمهم</Text>
            <Text style={styles.item}>• إنشاء ونشر الخطط العلاجية</Text>
            <Text style={styles.item}>• إنشاء ونشر الدورات </Text>
            <Text style={styles.item}>• إدارة الجلسات الفردية </Text>
            <Text style={styles.item}>• التواصل مع المرضى عبر المنصة</Text>
            <Text style={styles.item}>• متابعة الطلبات والمحتوى المنشور</Text>
            <Text style={styles.item}>• الاطلاع على الإحصائيات والتقارير</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>رسالتنا</Text>

            <Text style={styles.description}>
              نسعى في احكِ إلى تسهيل الوصول إلى خدمات الصحة النفسية، وتعزيز
              التواصل بين المختصين والأفراد، وتوفير تجربة رقمية آمنة وموثوقة
              تدعم جودة الرعاية النفسية.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>رؤيتنا</Text>

            <Text style={styles.description}>
              بناء منصة رقمية متكاملة تسهم في تطوير خدمات الصحة النفسية وتمكين
              المختصين من تقديم الدعم والعلاج بطرق أكثر سهولة وفعالية.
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
