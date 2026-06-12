import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useState } from "react";

import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function RequestCourseScreen() {
  const [courseTitle, setCourseTitle] = useState("");
  const [courseSummary, setCourseSummary] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [acceptedAgreement, setAcceptedAgreement] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("تنبيه", "يجب السماح بالوصول إلى الصور أولاً");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"] as any,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setCoverImage(result.assets[0].uri);
    }
  };

  const handleAgreementNext = () => {
    if (!acceptedAgreement) {
      Alert.alert("تنبيه", "يجب الموافقة على اتفاقية اعتماد الدورة أولاً");
      return;
    }

    setShowForm(true);
  };

  const handleNext = () => {
    if (!courseTitle.trim() || !courseSummary.trim() || !coverImage) {
      Alert.alert("تنبيه", "يرجى تعبئة اسم الدورة وملخصها ورفع صورة العرض");
      return;
    }

    router.push({
      pathname: "/doctor/request-course-details",
      params: {
        courseTitle,
        courseSummary,
        coverImage,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        {!showForm ? (
          <View style={styles.agreementCard}>
            <Text style={styles.agreementTitle}>اتفاقية اعتماد الدورة</Text>

            <Text style={styles.agreementText}>
              أقر أن هذه الدورة من إعدادي، وأن جميع المعلومات والفيديوهات
              والمحتوى المرفق مناسب وموثوق، ولا يحتوي على أي محتوى مخالف أو
              مضلل.
            </Text>

            <Text style={styles.agreementText}>
              كما أتعهد بأن محتوى الدورة يعكس وصفها الحقيقي، وأني أتحمل مسؤولية
              المحتوى المقدم قبل إرساله للمراجعة من قبل الإدارة.
            </Text>

            <TouchableOpacity
              style={styles.checkRow}
              activeOpacity={0.8}
              onPress={() => setAcceptedAgreement(!acceptedAgreement)}
            >
              <View
                style={[
                  styles.checkbox,
                  acceptedAgreement && styles.checkboxActive,
                ]}
              >
                {acceptedAgreement && <Text style={styles.checkMark}>✓</Text>}
              </View>

              <Text style={styles.checkText}>
                أوافق على اتفاقية اعتماد الدورة
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.agreeButton,
                !acceptedAgreement && styles.agreeButtonDisabled,
              ]}
              activeOpacity={0.9}
              disabled={!acceptedAgreement}
              onPress={handleAgreementNext}
            >
              <Text style={styles.agreeButtonText}>موافق</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.header}>
              <Text style={styles.title}>طلب دورة</Text>
              <Text style={styles.noticeText}>
                تنبيه: جميع المعلومات والصور والمحتوى الذي يتم إدخاله في هذا
                الطلب يجب أن يكون حقيقيًا ودقيقًا، حيث سيتم عرضه للمريض بعد نشر
                الدورة، كما سيتم مراجعته من قبل الإدارة قبل الاعتماد. أي معلومات
                غير صحيحة قد تؤدي إلى رفض الطلب.
              </Text>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>اسم الدورة</Text>
              <TextInput
                style={styles.input}
                placeholder="اكتب اسم الدورة"
                value={courseTitle}
                onChangeText={setCourseTitle}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>صورة العرض</Text>

              <TouchableOpacity
                style={styles.imagePickerButton}
                activeOpacity={0.9}
                onPress={pickImage}
              >
                <Text style={styles.imagePickerButtonText}>رفع صورة العرض</Text>
              </TouchableOpacity>

              {coverImage ? (
                <Image
                  source={{ uri: coverImage }}
                  style={styles.previewImage}
                />
              ) : (
                <Text style={styles.helperText}>لم يتم اختيار صورة بعد</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>عن الدورة</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="اكتب ملخص الدورة"
                value={courseSummary}
                onChangeText={setCourseSummary}
                multiline
              />
            </View>

            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.9}
              onPress={handleNext}
            >
              <Text style={styles.buttonText}>التالي</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 50,
  },

  header: {
    marginTop: 10,
    marginBottom: 20,
    alignItems: "flex-start",
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
    textAlign: "right",
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
  },

  agreementCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginTop: 25,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  agreementTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 16,
  },

  agreementText: {
    fontSize: 14,
    lineHeight: 28,
    color: "#475569",
    textAlign: "left",
    marginBottom: 14,
  },

  checkRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginTop: 8,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: "#CBD5E1",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
    backgroundColor: "#F8FAFC",
  },

  checkboxActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },

  checkMark: {
    fontSize: 15,
    color: "#FFFFFF",
    fontWeight: "900",
  },

  checkText: {
    fontSize: 14,
    color: "#0F172A",
    fontWeight: "700",
    textAlign: "left",
    flex: 1,
  },

  agreeButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 20,
  },

  agreeButtonDisabled: {
    backgroundColor: "#CBD5E1",
  },

  agreeButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  inputContainer: {
    marginBottom: 18,
    alignItems: "flex-start",
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 8,
  },

  input: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    textAlign: "right",
  },

  textArea: {
    minHeight: 130,
    textAlignVertical: "top",
  },

  imagePickerButton: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },

  imagePickerButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#4F46E5",
  },

  previewImage: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    marginTop: 12,
  },

  helperText: {
    marginTop: 10,
    fontSize: 13,
    color: "#64748B",
    textAlign: "right",
    alignSelf: "flex-start",
  },

  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 30,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  noticeText: {
    backgroundColor: "#FEF3C7",
    color: "#92400E",
    padding: 14,
    borderRadius: 12,
    lineHeight: 24,
    textAlign: "left",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#FCD34D",
  },
});
