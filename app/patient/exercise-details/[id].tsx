import { router, useLocalSearchParams } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../../components/BackButton";

const exercises = [
  {
    id: "1",
    title: "تحدي الأفكار السلبية",
    category: "CBT",
    duration: "5 دقائق",
    source: "CBT Techniques",
    description: "تمرين يساعدك على فحص الفكرة السلبية بدل تصديقها مباشرة.",
    steps: [
      "اكتب الفكرة السلبية التي تزعجك.",
      "اسأل نفسك: ما الدليل الحقيقي على هذه الفكرة؟",
      "اسأل نفسك: هل توجد طريقة أخرى للنظر للموقف؟",
      "اكتب فكرة بديلة أكثر واقعية وهدوءًا.",
    ],
  },
  {
    id: "2",
    title: "سجل المشاعر",
    category: "CBT",
    duration: "7 دقائق",
    source: "Cognitive Behavioral Therapy",
    description: "يساعدك على فهم العلاقة بين الحدث، الفكرة، والشعور.",
    steps: [
      "اكتب الموقف أو الحدث الذي حصل.",
      "اكتب الفكرة التي ظهرت في ذهنك.",
      "حدد الشعور الذي شعرت به.",
      "اسأل نفسك: هل يوجد تفسير آخر لهذا الموقف؟",
    ],
  },
  {
    id: "3",
    title: "إعادة صياغة التفكير",
    category: "CBT",
    duration: "5 دقائق",
    source: "CBT Reframing",
    description: "تمرين لتحويل التفكير السلبي إلى تفكير أكثر توازنًا.",
    steps: [
      "حدد الفكرة السلبية.",
      "لاحظ الجزء المبالغ أو غير الواقعي فيها.",
      "اكتب صياغة جديدة أكثر توازنًا.",
      "كرر الفكرة الجديدة بصوت هادئ.",
    ],
  },
  {
    id: "4",
    title: "تمرين الامتنان",
    category: "Positive Psychology",
    duration: "3 دقائق",
    source: "Positive Psychology",
    description: "يساعدك على ملاحظة الجوانب الإيجابية الصغيرة في يومك.",
    steps: [
      "اكتب ثلاثة أشياء تشعر بالامتنان لها.",
      "اكتب لماذا كانت هذه الأشياء مهمة لك.",
      "خذ نفسًا عميقًا أثناء تذكرها.",
      "حاول تكرار التمرين يوميًا.",
    ],
  },
  {
    id: "5",
    title: "إيقاف التفكير الزائد",
    category: "CBT",
    duration: "4 دقائق",
    source: "Stress Management",
    description: "يساعدك على التمييز بين ما تستطيع التحكم به وما لا تستطيع.",
    steps: [
      "اكتب الشيء الذي يشغل بالك.",
      "اسأل نفسك: هل هذا تحت سيطرتي؟",
      "إذا كان نعم، اكتب خطوة عملية صغيرة.",
      "إذا كان لا، ذكّر نفسك أن تركه الآن مسموح.",
    ],
  },
  {
    id: "6",
    title: "التشوهات المعرفية",
    category: "CBT",
    duration: "6 دقائق",
    source: "CBT Cognitive Distortions",
    description: "يساعدك على اكتشاف أنماط التفكير السلبية الشائعة.",
    steps: [
      "اكتب الفكرة المزعجة.",
      "اسأل: هل فيها تعميم؟",
      "اسأل: هل فيها مبالغة أو تفكير كارثي؟",
      "أعد كتابتها بطريقة واقعية.",
    ],
  },
  {
    id: "7",
    title: "مراقبة الأفكار",
    category: "Mindfulness",
    duration: "5 دقائق",
    source: "Mindfulness Techniques",
    description: "يساعدك على ملاحظة أفكارك بدون الحكم عليها.",
    steps: [
      "اجلس في مكان هادئ.",
      "لاحظ الفكرة عندما تظهر.",
      "قل لنفسك: هذه مجرد فكرة وليست حقيقة.",
      "دع الفكرة تمر بدون مقاومتها.",
    ],
  },
  {
    id: "8",
    title: "تقسيم المشاكل",
    category: "CBT",
    duration: "6 دقائق",
    source: "Problem Solving Therapy",
    description: "يساعدك على تحويل المشكلة الكبيرة إلى خطوات صغيرة.",
    steps: [
      "اكتب المشكلة بشكل واضح.",
      "قسّمها إلى أجزاء صغيرة.",
      "اختر أول خطوة بسيطة يمكن تنفيذها.",
      "ابدأ بهذه الخطوة فقط.",
    ],
  },
  {
    id: "9",
    title: "يومية المشاعر",
    category: "Self Reflection",
    duration: "8 دقائق",
    source: "Emotional Awareness",
    description: "يساعدك على فهم مشاعرك من خلال الكتابة.",
    steps: [
      "اكتب ماذا حدث اليوم.",
      "اكتب الشعور الذي شعرت به.",
      "اكتب الفكرة المرتبطة بهذا الشعور.",
      "اكتب شيئًا تعلمته من اليوم.",
    ],
  },
  {
    id: "10",
    title: "الفكرة ليست حقيقة",
    category: "CBT",
    duration: "5 دقائق",
    source: "CBT Thought Awareness",
    description: "يساعدك على الفصل بين الفكرة العابرة والحقيقة.",
    steps: [
      "اكتب الفكرة التي تزعجك.",
      "قل لنفسك: أنا ألاحظ أن لدي فكرة تقول...",
      "اسأل: هل هذه حقيقة أم مجرد تفسير؟",
      "اكتب تفسيرًا آخر أكثر هدوءًا.",
    ],
  },
];

export default function ExerciseDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const exercise = exercises.find((item) => item.id === id) || exercises[0];

  const startExercise = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.category}>{exercise.category}</Text>
          <Text style={styles.title}>{exercise.title}</Text>
          <Text style={styles.duration}>{exercise.duration}</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>وصف التمرين</Text>
          <Text style={styles.description}>{exercise.description}</Text>

          <View style={styles.sourceBox}>
            <Text style={styles.sourceLabel}>المصدر العلمي</Text>
            <Text style={styles.sourceText}>{exercise.source}</Text>
          </View>

          <Text style={styles.sectionTitle}>خطوات التمرين</Text>

          {exercise.steps.map((step, index) => (
            <View key={index} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>

              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}

          <View style={styles.tipBox}>
            <Text style={styles.tipTitle}>تنبيه مهم</Text>
            <Text style={styles.tipText}>
              هذه التمارين مخصصة للدعم النفسي العام وتنظيم المشاعر، ولا تعتبر
              بديلًا عن الطبيب أو المعالج النفسي.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.startButton}
          activeOpacity={0.9}
          onPress={startExercise}
        >
          <Text style={styles.startText}>تم فهم التمرين</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  hero: {
    backgroundColor: "#7C3AED",
    paddingHorizontal: 20,
    paddingTop: 34,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  category: {
    alignSelf: "flex-end",
    backgroundColor: "rgba(255,255,255,0.18)",
    color: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: "hidden",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 14,
  },

  title: {
    fontSize: 26,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "right",
    marginBottom: 10,
  },

  duration: {
    fontSize: 14,
    color: "#EDE9FE",
    textAlign: "right",
    fontWeight: "700",
  },

  content: {
    padding: 18,
    paddingBottom: 120,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#1E1B4B",
    textAlign: "right",
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    color: "#475569",
    lineHeight: 26,
    textAlign: "right",
    marginBottom: 18,
  },

  sourceBox: {
    backgroundColor: "#F3E8FF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#E9D5FF",
  },

  sourceLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: "#7C3AED",
    textAlign: "right",
    marginBottom: 6,
  },

  sourceText: {
    fontSize: 14,
    color: "#4C1D95",
    textAlign: "right",
    fontWeight: "700",
  },

  stepCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
  },

  stepNumber: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#7C3AED",
    alignItems: "center",
    justifyContent: "center",
  },

  stepNumberText: {
    color: "#FFFFFF",
    fontWeight: "900",
  },

  stepText: {
    flex: 1,
    fontSize: 14,
    color: "#334155",
    lineHeight: 23,
    textAlign: "right",
  },

  tipBox: {
    backgroundColor: "#FEF3C7",
    padding: 16,
    borderRadius: 18,
    marginTop: 8,
  },

  tipTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#92400E",
    textAlign: "right",
    marginBottom: 6,
  },

  tipText: {
    fontSize: 14,
    color: "#92400E",
    textAlign: "right",
    lineHeight: 22,
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
  },

  startButton: {
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  startText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
});
