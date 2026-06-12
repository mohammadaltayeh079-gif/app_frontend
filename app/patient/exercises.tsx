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
    title: "تمرين التنفس",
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

  const getCategoryStyle = (category: string, id: string) => {
    if (id === "breathing") {
      return {
        tagBg: "#CCFBF1",
        tagText: "#0F766E",
      };
    }

    if (category === "Mindfulness") {
      return {
        tagBg: "#DBEAFE",
        tagText: "#2563EB",
      };
    }

    if (category === "Positive Psychology") {
      return {
        tagBg: "#DCFCE7",
        tagText: "#16A34A",
      };
    }

    if (category === "Self Reflection") {
      return {
        tagBg: "#FEF3C7",
        tagText: "#D97706",
      };
    }

    return {
      tagBg: "#F3E8FF",
      tagText: "#7C3AED",
    };
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <BackButton />

        <Text style={styles.headerTitle}>التمارين النفسية</Text>
        <Text style={styles.headerSubtitle}>
          تمارين قصيرة تساعدك على تحسين صحتك النفسية
        </Text>
      </View>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const colors = getCategoryStyle(item.category, item.id);

          return (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.9}
              onPress={() => openExercise(item.id)}
            >
              <View style={styles.cardContent}>
                <View style={styles.textContent}>
                  <View style={styles.categoryContainer}>
                    <Text
                      style={[
                        styles.category,
                        {
                          backgroundColor: colors.tagBg,
                          color: colors.tagText,
                        },
                      ]}
                    >
                      {item.category}
                    </Text>
                  </View>

                  <Text style={styles.title}>{item.title}</Text>

                  <Text style={styles.description}>{item.description}</Text>

                  <View style={styles.footerRow}>
                    <Text style={styles.startText}>ابدأ الآن</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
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
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "left",
    marginTop: 35,
  },
  headerSubtitle: {
    fontSize: 15,
    color: "#64748B",
    lineHeight: 24,
    textAlign: "left",
    marginTop: 8,
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E9D5FF",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  cardContent: {
    width: "100%",
  },

  exerciseIcon: {
    fontSize: 38,
  },
  textContent: {
    width: "100%",
    alignItems: "flex-end",
  },
  categoryContainer: {
    alignItems: "flex-end",
    marginBottom: 8,
  },
  category: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: "900",
    overflow: "hidden",
    textAlign: "left",
  },
  title: {
    width: "100%",
    color: "#0F172A",
    fontSize: 21,
    fontWeight: "900",
    textAlign: "left",
    marginBottom: 8,
  },
  description: {
    width: "100%",
    color: "#64748B",
    fontSize: 14,
    lineHeight: 22,
    textAlign: "left",
    marginBottom: 14,
  },
  footerRow: {
    width: "100%",
    alignItems: "flex-start",
  },
  startText: {
    backgroundColor: "#7C3AED",
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 14,
    overflow: "hidden",
    textAlign: "center",
  },
});
