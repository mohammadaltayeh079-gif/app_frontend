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

export default function RequestPlanScreen() {
  const [planTitle, setPlanTitle] = useState("");
  const [planDescription, setPlanDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");

  const [agreementAccepted, setAgreementAccepted] = useState(false);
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

  const handleNext = () => {
    if (!planTitle.trim() || !planDescription.trim() || !coverImage) {
      Alert.alert("تنبيه", "يرجى تعبئة عنوان الخطة وشرحها ورفع صورة العرض");
      return;
    }

    router.push({
      pathname: "/doctor/request-plan-details",
      params: {
        planTitle,
        planDescription,
        coverImage,
      },
    });
  };

  if (!showForm) {
    return (
      <SafeAreaView style={styles.container}>
        <BackButton />

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.agreementCard}>
            <Text style={styles.agreementTitle}>
              اتفاقية اعتماد الخطة العلاجية
            </Text>

            <Text style={styles.agreementText}>
              أقر أن هذه الخطة العلاجية من إعدادي، وأن جميع المعلومات والمراحل
              والأنشطة العلاجية المرفقة مناسبة ومهنية، ولا تحتوي على أي محتوى
              مخالف أو مضلل.
            </Text>

            <Text style={styles.agreementText}>
              كما أتعهد أن محتوى الخطة يعكس وصفها الحقيقي، وأنني أتحمل مسؤولية
              المحتوى المرفق قبل إرساله للمراجعة من قبل الإدارة.
            </Text>

            <TouchableOpacity
              style={styles.checkboxRow}
              activeOpacity={0.8}
              onPress={() => setAgreementAccepted(!agreementAccepted)}
            >
              <View
                style={[
                  styles.checkbox,
                  agreementAccepted && styles.checkboxActive,
                ]}
              >
                {agreementAccepted && <Text style={styles.checkmark}>✓</Text>}
              </View>

              <Text style={styles.checkboxText}>
                أوافق على اتفاقية اعتماد الخطة العلاجية
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.agreeButton,
                !agreementAccepted && styles.agreeButtonDisabled,
              ]}
              activeOpacity={0.9}
              disabled={!agreementAccepted}
              onPress={() => setShowForm(true)}
            >
              <Text style={styles.agreeButtonText}>موافق</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>طلب خطة علاجية</Text>
          <Text style={styles.subtitle}>
            أدخل البيانات الأساسية الخاصة بالخطة العلاجية
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>عنوان الخطة العلاجية</Text>
          <TextInput
            style={styles.input}
            placeholder="اكتب عنوان الخطة العلاجية"
            value={planTitle}
            onChangeText={setPlanTitle}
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
            <Image source={{ uri: coverImage }} style={styles.previewImage} />
          ) : (
            <Text style={styles.helperText}>لم يتم اختيار صورة بعد</Text>
          )}
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>عن الخطة العلاجية</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="اكتب شرحًا مبسطًا عن الخطة العلاجية"
            value={planDescription}
            onChangeText={setPlanDescription}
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

  agreementCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginTop: 10,
  },

  agreementTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    marginBottom: 18,
  },

  agreementText: {
    fontSize: 13,
    color: "#475569",
    textAlign: "left",
    lineHeight: 26,
    marginBottom: 12,
  },

  checkboxRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 16,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
    backgroundColor: "#FFFFFF",
  },

  checkboxActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },

  checkmark: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },

  checkboxText: {
    flex: 1,
    fontSize: 13,
    color: "#0F172A",
    fontWeight: "700",
    textAlign: "left",
  },

  agreeButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  agreeButtonDisabled: {
    backgroundColor: "#CBD5E1",
  },

  agreeButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  header: {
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
});
