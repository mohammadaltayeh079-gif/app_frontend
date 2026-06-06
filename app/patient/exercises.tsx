import { router } from "expo-router";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

const exercises = [
  {
    id: "breathing",
    title: "تمرين التنفس ",
    category: "تنفس واسترخاء",
    duration: "2 دقائق",
    description: "تمرين يساعد على تهدئة التوتر وتنظيم النفس.",
    source: "WHO Stress Guide",
  },
  {
    id: "1",
    title: "تحدي الأفكار السلبية",
    category: "CBT",
    duration: "5 دقائق",
    description: "إعادة التفكير بالأفكار السلبية بطريقة أكثر واقعية.",
    source: "CBT Techniques",
  },
  {
    id: "2",
    title: "سجل المشاعر",
    category: "CBT",
    duration: "7 دقائق",
    description: "فهم العلاقة بين الحدث والفكرة والشعور.",
    source: "Cognitive Behavioral Therapy",
  },
  {
    id: "3",
    title: "إعادة صياغة التفكير",
    category: "CBT",
    duration: "5 دقائق",
    description: "تحويل التفكير السلبي إلى تفكير أكثر توازنًا.",
    source: "CBT Reframing",
  },
  {
    id: "4",
    title: "تمرين الامتنان",
    category: "Positive Psychology",
    duration: "3 دقائق",
    description: "التركيز على الجوانب الإيجابية الصغيرة في يومك.",
    source: "Positive Psychology",
  },
  {
    id: "5",
    title: "إيقاف التفكير الزائد",
    category: "CBT",
    duration: "4 دقائق",
    description: "التمييز بين ما يمكنك التحكم به وما لا يمكنك التحكم به.",
    source: "Stress Management",
  },
  {
    id: "6",
    title: "التشوهات المعرفية",
    category: "CBT",
    duration: "6 دقائق",
    description: "التعرف على أنماط التفكير السلبية الشائعة.",
    source: "CBT Cognitive Distortions",
  },
  {
    id: "7",
    title: "مراقبة الأفكار",
    category: "Mindfulness",
    duration: "5 دقائق",
    description: "ملاحظة الأفكار دون الحكم عليها أو تصديقها مباشرة.",
    source: "Mindfulness Techniques",
  },
  {
    id: "8",
    title: "تقسيم المشاكل",
    category: "CBT",
    duration: "6 دقائق",
    description: "تحويل المشكلة الكبيرة إلى خطوات صغيرة قابلة للتنفيذ.",
    source: "Problem Solving Therapy",
  },
  {
    id: "9",
    title: "يومية المشاعر",
    category: "Self Reflection",
    duration: "8 دقائق",
    description: "كتابة ما حدث وما شعرت به لفهم المشاعر بشكل أوضح.",
    source: "Emotional Awareness",
  },
  {
    id: "10",
    title: "الفكرة ليست حقيقة",
    category: "CBT",
    duration: "5 دقائق",
    description: "تعلّم التمييز بين الفكرة العابرة والحقيقة الواقعية.",
    source: "CBT Thought Awareness",
  },
];

export default function ExercisesScreen() {
  const openExercise = (id: string) => {
    if (id === "breathing") {
      router.push("/patient/breathing" as any);
      return;
    }

    router.push({
      pathname: "/patient/exercise-details/[id]" as any,
      params: { id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>التمارين النفسية</Text>
      </View>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => openExercise(item.id)}
          >
            <View style={styles.cardTopRow}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.duration}>{item.duration}</Text>
            </View>

            <Text style={styles.title}>{item.title}</Text>

            <Text style={styles.description}>{item.description}</Text>

            <View style={styles.footerRow}>
              <Text style={styles.source}>المصدر: {item.source}</Text>
              <Text style={styles.tapHint}>ابدأ التمرين</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  header: {
    paddingTop: 18,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 22,
    textAlign: "right",
  },

  container: {
    padding: 16,
    paddingTop: 10,
    paddingBottom: 30,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E9D5FF",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },

  cardTopRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  category: {
    backgroundColor: "#F3E8FF",
    color: "#7C3AED",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: "800",
    overflow: "hidden",
  },

  duration: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "700",
  },

  title: {
    color: "#1E1B4B",
    fontSize: 20,
    fontWeight: "900",
    textAlign: "right",
    marginBottom: 8,
  },

  description: {
    color: "#64748B",
    fontSize: 14,
    lineHeight: 22,
    textAlign: "right",
    marginBottom: 14,
  },

  footerRow: {
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: 12,
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },

  source: {
    flex: 1,
    color: "#94A3B8",
    fontSize: 11,
    textAlign: "right",
  },

  tapHint: {
    color: "#7C3AED",
    fontSize: 13,
    fontWeight: "900",
  },
});
