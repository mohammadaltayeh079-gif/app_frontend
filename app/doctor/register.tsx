import * as DocumentPicker from "expo-document-picker";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AppAlert from "../../components/AppAlert";
// const API_BASE_URL = "https://consensus-headrest-twelve.ngrok-free.dev/api";
import API_BASE_URL from "@/services/apiService";

type PickedFile = DocumentPicker.DocumentPickerAsset | null;

const specialties = [
  "علم النفس الإرشادي",
  "علم النفس الإكلينيكي",
  "الطب النفسي",
];

const clinicalMasterOptions = ["علم النفس السريري", "علم النفس العيادي"];
const psychiatryStudyPlaceOptions = ["داخل الأردن", "خارج الأردن"];

export default function DoctorRegisterScreen() {
  const [step, setStep] = useState(0);

  const [showEmailVerification, setShowEmailVerification] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [testVerificationCode, setTestVerificationCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const [specialty, setSpecialty] = useState("");

  // البيانات الشخصية المشتركة
  const [arabicName, setArabicName] = useState("");
  const [englishName, setEnglishName] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [idFrontFile, setIdFrontFile] = useState<PickedFile>(null);
  const [idBackFile, setIdBackFile] = useState<PickedFile>(null);
  const [profileImage, setProfileImage] = useState<PickedFile>(null);
  // معلومات الحساب المشتركة
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("");

  const [certificates, setCertificates] = useState<string[]>([""]);

  // علم النفس الإكلينيكي
  const [clinicalBachelorFile, setClinicalBachelorFile] =
    useState<PickedFile>(null);
  const [clinicalMasterType, setClinicalMasterType] = useState("");
  const [clinicalMasterFile, setClinicalMasterFile] =
    useState<PickedFile>(null);
  const [clinicalTrainingFile, setClinicalTrainingFile] =
    useState<PickedFile>(null);
  const [clinicalLicenseFile, setClinicalLicenseFile] =
    useState<PickedFile>(null);
  const [clinicalExperienceFile, setClinicalExperienceFile] =
    useState<PickedFile>(null);
  const [clinicalMembershipFile, setClinicalMembershipFile] =
    useState<PickedFile>(null);

  // علم النفس الإرشادي
  const [counselingBachelorFile, setCounselingBachelorFile] =
    useState<PickedFile>(null);
  const [counselingMasterFile, setCounselingMasterFile] =
    useState<PickedFile>(null);
  const [higherDiplomaFile, setHigherDiplomaFile] = useState<PickedFile>(null);
  const [counselingPracticeLicenseFile, setCounselingPracticeLicenseFile] =
    useState<PickedFile>(null);
  const [counselingTrainingFile, setCounselingTrainingFile] =
    useState<PickedFile>(null);
  const [professionPermitFile, setProfessionPermitFile] =
    useState<PickedFile>(null);

  // الطب النفسي
  const [psychiatryStudyPlace, setPsychiatryStudyPlace] = useState("");
  const [psychiatryBachelorFile, setPsychiatryBachelorFile] =
    useState<PickedFile>(null);
  const [psychiatryInternshipFile, setPsychiatryInternshipFile] =
    useState<PickedFile>(null);
  const [psychiatrySpecialtyFile, setPsychiatrySpecialtyFile] =
    useState<PickedFile>(null);
  const [psychiatryLicenseFile, setPsychiatryLicenseFile] =
    useState<PickedFile>(null);
  const [psychiatryAssociationFile, setPsychiatryAssociationFile] =
    useState<PickedFile>(null);

  // الطب النفسي - خارج الأردن
  const [psychiatryEquivalencyFile, setPsychiatryEquivalencyFile] =
    useState<PickedFile>(null);
  const [psychiatryForeignLicenseFile, setPsychiatryForeignLicenseFile] =
    useState<PickedFile>(null);
  const [psychiatrySubspecialtyFile, setPsychiatrySubspecialtyFile] =
    useState<PickedFile>(null);

  const isClinical = specialty === "علم النفس الإكلينيكي";
  const isCounseling = specialty === "علم النفس الإرشادي";
  const isPsychiatry = specialty === "الطب النفسي";
  const isPsychiatryJordan =
    isPsychiatry && psychiatryStudyPlace === "داخل الأردن";
  const isPsychiatryOutsideJordan =
    isPsychiatry && psychiatryStudyPlace === "خارج الأردن";

  const totalSteps = isClinical ? 7 : isCounseling ? 6 : isPsychiatry ? 7 : 1;

  const pickDocument = async (setter: (file: PickedFile) => void) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["application/pdf", "image/*"],
        multiple: false,
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setter(result.assets[0]);
      }
    } catch (error) {
      Alert.alert("خطأ", "حدثت مشكلة أثناء اختيار الملف");
    }
  };
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const isValidGmail = (value: string) => {
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(value.trim().toLowerCase());
  };

  const isValidJordanianPhone = (value: string) => {
    return /^07[789]\d{7}$/.test(value.trim());
  };

  const isValidPassword = (value: string) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?!.*[\u0600-\u06FF]).{8,}$/.test(
      value,
    );
  };

  const validateAccountInfo = () => {
    if (!email.trim() || !phoneNumber.trim() || !password || !confirmPassword) {
      Alert.alert("تنبيه", "يرجى تعبئة جميع معلومات الحساب");
      return false;
    }

    if (!isValidGmail(email)) {
      Alert.alert("تنبيه", "يجب استخدام بريد Gmail فقط مثل: example@gmail.com");
      return false;
    }

    if (!isValidJordanianPhone(phoneNumber)) {
      Alert.alert(
        "تنبيه",
        "يجب إدخال رقم أردني صحيح يبدأ بـ 077 أو 078 أو 079",
      );
      return false;
    }

    if (!isValidPassword(password)) {
      Alert.alert(
        "تنبيه",
        "كلمة المرور يجب أن تكون 8 خانات على الأقل وتحتوي على حرف كبير وحرف صغير ورقم، وممنوع استخدام اللغة العربية",
      );
      return false;
    }

    if (password !== confirmPassword) {
      Alert.alert("تنبيه", "كلمة المرور وتأكيد كلمة المرور غير متطابقتين");
      return false;
    }

    return true;
  };

  const validateStep = () => {
    if (step === 1) {
      if (!specialty) {
        showMessage("تنبيه", "يرجى اختيار التخصص");

        return false;
      }
    }

    if (step === 2) {
      if (
        !arabicName.trim() ||
        !englishName.trim() ||
        !nationalId.trim() ||
        !idFrontFile ||
        !idBackFile ||
        !profileImage
      ) {
        Alert.alert(
          "تنبيه",
          "يرجى تعبئة جميع البيانات الشخصية ورفع صور الهوية المطلوبة",
        );
        return false;
      }
    }

    if (step === 3) {
      if (isClinical) {
        if (!clinicalBachelorFile) {
          Alert.alert("تنبيه", "يرجى رفع صورة شهادة البكالوريوس");
          return false;
        }

        if (!clinicalMasterType) {
          Alert.alert("تنبيه", "يرجى اختيار شهادة الماجستير");
          return false;
        }

        if (!clinicalMasterFile) {
          Alert.alert("تنبيه", "يرجى رفع صورة شهادة الماجستير");
          return false;
        }

        if (!clinicalTrainingFile) {
          Alert.alert("تنبيه", "يرجى رفع شهادة التدريب العملي");
          return false;
        }
      }

      if (isCounseling) {
        if (
          !counselingBachelorFile ||
          !counselingMasterFile ||
          !higherDiplomaFile
        ) {
          Alert.alert(
            "تنبيه",
            "يرجى رفع شهادة البكالوريوس ودرجة الماجستير والدبلوم العالي",
          );
          return false;
        }
      }

      if (isPsychiatry) {
        if (!psychiatryStudyPlace) {
          Alert.alert("تنبيه", "يرجى تحديد مكان الدراسة");
          return false;
        }
      }
    }

    if (step === 4) {
      if (isClinical) {
        if (!clinicalLicenseFile) {
          Alert.alert("تنبيه", "يرجى رفع صورة ترخيص مزاولة المهنة");
          return false;
        }
      }

      if (isCounseling) {
        if (
          !counselingPracticeLicenseFile ||
          !counselingTrainingFile ||
          !professionPermitFile
        ) {
          Alert.alert(
            "تنبيه",
            "يرجى رفع رخصة مزاولة المهنة والتدريب العملي وتصريح مزاولة المهنة",
          );
          return false;
        }
      }

      if (isPsychiatryJordan) {
        if (
          !psychiatryBachelorFile ||
          !psychiatryInternshipFile ||
          !psychiatrySpecialtyFile
        ) {
          Alert.alert(
            "تنبيه",
            "يرجى رفع شهادة بكالوريوس الطب البشري وشهادة إنهاء فترة الامتياز وشهادة الاختصاص العالي في الطب النفسي",
          );
          return false;
        }
      }

      if (isPsychiatryOutsideJordan) {
        if (!psychiatryEquivalencyFile || !psychiatryForeignLicenseFile) {
          Alert.alert("تنبيه", "يرجى رفع معادلة الشهادات وترخيص المزاولة");
          return false;
        }
      }
    }

    if (step === 5) {
      if (isClinical) {
        if (!clinicalExperienceFile || !clinicalMembershipFile) {
          Alert.alert("تنبيه", "يرجى رفع إثبات الخبرة وإثبات العضوية");
          return false;
        }
      }

      if (isCounseling) {
        if (!validateAccountInfo()) {
          return false;
        }
      }

      if (isPsychiatryJordan) {
        if (!psychiatryLicenseFile || !psychiatryAssociationFile) {
          Alert.alert(
            "تنبيه",
            "يرجى رفع ترخيص مزاولة المهنة وعضوية نقابة الأطباء الأردنيين",
          );
          return false;
        }
      }

      if (isPsychiatryOutsideJordan) {
        if (!validateAccountInfo()) {
          return false;
        }
      }
    }

    if (step === 6) {
      if (isClinical || isPsychiatryJordan) {
        if (!validateAccountInfo()) {
          return false;
        }
      }
    }

    return true;
  };
  const showMessage = (title: string, message: string) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  };
  const nextStep = () => {
    if (!validateStep()) return;

    if (step < totalSteps) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  };

  const uploadDoctorFile = async (
    requestId: number,
    fileType: string,
    file: PickedFile,
  ) => {
    if (!file) return true;

    const formData = new FormData();

    formData.append("requestId", String(requestId));
    formData.append("fileType", fileType);

    formData.append("file", {
      uri: file.uri,
      name: file.name,
      type: file.mimeType || "application/octet-stream",
    } as any);

    const response = await fetch(`${API_BASE_URL}/DoctorRequestFile/upload`, {
      method: "POST",
      body: formData,
    });

    const text = await response.text();

    console.log("UPLOAD DOCTOR FILE:", fileType, response.status, text);

    return response.ok;
  };

  const handleFinish = async () => {
    if (!validateStep()) return;

    try {
      setIsSubmitting(true);
      const formData = new FormData();

      formData.append("Specialty", specialty);

      formData.append(
        "StudyPlace",
        isPsychiatry ? psychiatryStudyPlace : "غير مطلوب",
      );

      formData.append("FullNameAr", arabicName);

      formData.append("FullNameEn", englishName);

      formData.append("NationalId", nationalId);

      formData.append("Email", email);

      formData.append("PhoneNumber", phoneNumber);

      formData.append("Password", password);
      formData.append("YearsOfExperience", yearsOfExperience);

      formData.append(
        "Certificates",
        JSON.stringify(certificates.filter((c) => c.trim() !== "")),
      );

      if (profileImage) {
        formData.append("ProfileImage", {
          uri: profileImage.uri,
          name: profileImage.name,
          type: profileImage.mimeType || "image/jpeg",
        } as any);
      }

      const response = await fetch(
        `${API_BASE_URL}/DoctorRegistrationRequest`,
        {
          method: "POST",
          body: formData,
        },
      );

      const text = await response.text();

      console.log("CREATE DOCTOR REQUEST:", response.status, text);

      if (!response.ok) {
        let errorMessage = "فشل إرسال طلب التسجيل";

        try {
          const errorData = JSON.parse(text);
          errorMessage = errorData.message || errorMessage;
        } catch {}

        showMessage("خطأ", errorMessage);
        return;
      }

      const data = JSON.parse(text);
      const requestId = data.requestId;

      const filesToUpload: { fileType: string; file: PickedFile }[] = [
        { fileType: "الهوية من الأمام", file: idFrontFile },
        { fileType: "الهوية من الخلف", file: idBackFile },
      ];

      if (isClinical) {
        filesToUpload.push(
          { fileType: "شهادة البكالوريوس", file: clinicalBachelorFile },
          { fileType: "شهادة الماجستير", file: clinicalMasterFile },
          { fileType: "شهادة التدريب العملي", file: clinicalTrainingFile },
          { fileType: "ترخيص مزاولة المهنة", file: clinicalLicenseFile },
          { fileType: "إثبات الخبرة", file: clinicalExperienceFile },
          { fileType: "إثبات العضوية", file: clinicalMembershipFile },
        );
      }

      if (isCounseling) {
        filesToUpload.push(
          { fileType: "شهادة البكالوريوس", file: counselingBachelorFile },
          { fileType: "شهادة الماجستير", file: counselingMasterFile },
          { fileType: "الدبلوم العالي", file: higherDiplomaFile },
          {
            fileType: "رخصة مزاولة المهنة",
            file: counselingPracticeLicenseFile,
          },
          { fileType: "التدريب العملي", file: counselingTrainingFile },
          { fileType: "تصريح مزاولة المهنة", file: professionPermitFile },
        );
      }

      if (isPsychiatryJordan) {
        filesToUpload.push(
          {
            fileType: "شهادة بكالوريوس الطب البشري",
            file: psychiatryBachelorFile,
          },
          {
            fileType: "شهادة إنهاء فترة الامتياز",
            file: psychiatryInternshipFile,
          },
          { fileType: "شهادة الاختصاص العالي", file: psychiatrySpecialtyFile },
          { fileType: "ترخيص مزاولة المهنة", file: psychiatryLicenseFile },
          {
            fileType: "عضوية نقابة الأطباء الأردنيين",
            file: psychiatryAssociationFile,
          },
        );
      }

      if (isPsychiatryOutsideJordan) {
        filesToUpload.push(
          { fileType: "معادلة الشهادات", file: psychiatryEquivalencyFile },
          { fileType: "ترخيص المزاولة", file: psychiatryForeignLicenseFile },
          {
            fileType: "شهادات التخصص الفرعي",
            file: psychiatrySubspecialtyFile,
          },
        );
      }

      for (const item of filesToUpload) {
        const ok = await uploadDoctorFile(requestId, item.fileType, item.file);

        if (!ok) {
          Alert.alert(
            "تنبيه",
            `تم إنشاء الطلب، لكن فشل رفع ملف: ${item.fileType}`,
          );
          return;
        }
      }
      console.log("ALL FILES UPLOADED SUCCESSFULLY");
      console.log("SHOW EMAIL VERIFICATION NOW");
      setTestVerificationCode(
        data.verificationCode ? String(data.verificationCode) : "",
      );

      setShowEmailVerification(true);
    } catch (error) {
      console.log("REGISTER ERROR:", error);
      Alert.alert("خطأ", "تعذر الاتصال بالسيرفر");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyEmail = async () => {
    if (!verificationCode.trim()) {
      Alert.alert("تنبيه", "يرجى إدخال كود التحقق");
      return;
    }

    try {
      setIsVerifying(true);

      const response = await fetch(
        `${API_BASE_URL}/DoctorRegistrationRequest/verify-email`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            code: verificationCode.trim(),
          }),
        },
      );

      const text = await response.text();
      console.log("VERIFY EMAIL:", response.status, text);

      if (!response.ok) {
        let errorMessage = "فشل التحقق من البريد الإلكتروني";

        try {
          const errorData = JSON.parse(text);
          errorMessage = errorData.message || errorMessage;
        } catch {}

        showMessage("خطأ", errorMessage);
        return;
      }

      Alert.alert(
        "تم التحقق",
        "تم التحقق من البريد الإلكتروني، تم إرسال طلبك للإدارة وبانتظار الموافقة",
        [
          {
            text: "حسنًا",
            onPress: () => router.replace("/doctor/login" as any),
          },
        ],
      );
    } catch (error) {
      console.log("VERIFY EMAIL ERROR:", error);
      Alert.alert("خطأ", "تعذر الاتصال بالسيرفر");
    } finally {
      setIsVerifying(false);
    }
  };

  const renderFilePicker = (
    title: string,
    file: PickedFile,
    onPick: () => void,
    note?: string,
  ) => (
    <View style={styles.fileCard}>
      <Text style={styles.fileTitle}>{title}</Text>
      {note ? <Text style={styles.fileNote}>{note}</Text> : null}

      <TouchableOpacity style={styles.uploadButton} onPress={onPick}>
        <Text style={styles.uploadButtonText}>
          {file ? "تغيير الملف" : "اختيار ملف"}
        </Text>
      </TouchableOpacity>

      {file ? <Text style={styles.fileName}>{file.name}</Text> : null}
    </View>
  );

  const renderSpecialtyOption = (item: string) => {
    const isSelected = specialty === item;

    return (
      <TouchableOpacity
        key={item}
        style={[styles.optionCard, isSelected && styles.optionCardSelected]}
        onPress={() => setSpecialty(item)}
      >
        <Text
          style={[styles.optionText, isSelected && styles.optionTextSelected]}
        >
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderClinicalMasterOption = (item: string) => {
    const isSelected = clinicalMasterType === item;

    return (
      <TouchableOpacity
        key={item}
        style={[styles.optionCard, isSelected && styles.optionCardSelected]}
        onPress={() => setClinicalMasterType(item)}
      >
        <Text
          style={[styles.optionText, isSelected && styles.optionTextSelected]}
        >
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderPsychiatryStudyPlaceOption = (item: string) => {
    const isSelected = psychiatryStudyPlace === item;

    return (
      <TouchableOpacity
        key={item}
        style={[styles.optionCard, isSelected && styles.optionCardSelected]}
        onPress={() => setPsychiatryStudyPlace(item)}
      >
        <Text
          style={[styles.optionText, isSelected && styles.optionTextSelected]}
        >
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderAccountStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>معلومات الحساب</Text>

      <TextInput
        style={[styles.input, { textAlign: "right", writingDirection: "rtl" }]}
        placeholder="سنوات الخبرة"
        value={yearsOfExperience}
        onChangeText={setYearsOfExperience}
        keyboardType="numeric"
        placeholderTextColor="#9CA3AF"
      />

      <Text
        style={{
          textAlign: "right",
          writingDirection: "rtl",
          fontWeight: "700",
          marginBottom: 10,
          alignSelf: "flex-start",
        }}
      >
        الشهادات
      </Text>

      {certificates.map((certificate, index) => (
        <TextInput
          key={index}
          style={[
            styles.input,
            { textAlign: "right", writingDirection: "rtl" },
          ]}
          placeholder={`الشهادة ${index + 1}`}
          value={certificate}
          onChangeText={(text) => {
            const updated = [...certificates];
            updated[index] = text;
            setCertificates(updated);
          }}
          placeholderTextColor="#9CA3AF"
        />
      ))}

      <TouchableOpacity
        style={styles.uploadButton}
        onPress={() => setCertificates([...certificates, ""])}
      >
        <Text style={styles.uploadButtonText}>+ إضافة شهادة</Text>
      </TouchableOpacity>
      <Text style={styles.fieldHint}>
        يجب استخدام بريد Gmail فقط مثل: example@gmail.com
      </Text>

      <TextInput
        style={styles.input}
        placeholder="البريد الإلكتروني"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholderTextColor="#9CA3AF"
      />
      <Text style={styles.fieldHint}>
        يجب استخدام رقم أردني يبدأ بـ 077 أو 078 أو 079
      </Text>

      <TextInput
        style={styles.input}
        placeholder="رقم الهاتف"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        keyboardType="phone-pad"
        placeholderTextColor="#9CA3AF"
      />
      <Text style={styles.fieldHint}>
        كلمة المرور يجب أن تكون 8 خانات على الأقل وتحتوي على حرف إنجليزي كبير
        وحرف إنجليزي صغير ورقم، وممنوع استخدام اللغة العربية
      </Text>

      <TextInput
        style={styles.input}
        placeholder="كلمة المرور"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor="#9CA3AF"
      />

      <TextInput
        style={styles.input}
        placeholder="تأكيد كلمة المرور"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        placeholderTextColor="#9CA3AF"
      />
    </View>
  );

  const renderEmailVerificationStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>التحقق من البريد الإلكتروني</Text>

      <Text style={styles.stepSubtitle}>
        أدخل رمز التحقق الذي تم إرساله إلى بريدك الإلكتروني
      </Text>

      <Text style={styles.reviewText}>{email}</Text>

      {testVerificationCode ? (
        <Text style={styles.reviewText}>
          رمز الاختبار: {testVerificationCode}
        </Text>
      ) : null}

      <TextInput
        style={styles.input}
        placeholder="رمز التحقق"
        value={verificationCode}
        onChangeText={setVerificationCode}
        keyboardType="number-pad"
        placeholderTextColor="#9CA3AF"
      />

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={handleVerifyEmail}
        disabled={isVerifying}
      >
        <Text style={styles.primaryButtonText}>
          {isVerifying ? "جاري التحقق..." : "تأكيد الرمز"}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderFinalReview = () => {
    if (isClinical) {
      return (
        <View style={styles.reviewBox}>
          <Text style={styles.reviewTitle}>مراجعة الطلب</Text>
          <Text style={styles.reviewText}>
            الاسم الرباعي بالعربي: {arabicName || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الاسم الرباعي بالإنجليزي: {englishName || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الرقم الوطني: {nationalId || "-"}
          </Text>
          <Text style={styles.reviewText}>التخصص: {specialty || "-"}</Text>
          <Text style={styles.reviewText}>
            شهادة الماجستير: {clinicalMasterType || "-"}
          </Text>
          <Text style={styles.reviewText}>
            البريد الإلكتروني: {email || "-"}
          </Text>
          <Text style={styles.reviewText}>
            رقم الهاتف: {phoneNumber || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الهوية من الأمام: {idFrontFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            الهوية من الخلف: {idBackFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            شهادة البكالوريوس: {clinicalBachelorFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            شهادة الماجستير: {clinicalMasterFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            شهادة التدريب العملي: {clinicalTrainingFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            ترخيص مزاولة المهنة: {clinicalLicenseFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            إثبات الخبرة: {clinicalExperienceFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            إثبات العضوية: {clinicalMembershipFile?.name || "غير مرفوعة"}
          </Text>
        </View>
      );
    }

    if (isCounseling) {
      return (
        <View style={styles.reviewBox}>
          <Text style={styles.reviewTitle}>مراجعة الطلب</Text>
          <Text style={styles.reviewText}>
            الاسم الرباعي بالعربي: {arabicName || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الاسم الرباعي بالإنجليزي: {englishName || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الرقم الوطني: {nationalId || "-"}
          </Text>
          <Text style={styles.reviewText}>التخصص: {specialty || "-"}</Text>
          <Text style={styles.reviewText}>
            البريد الإلكتروني: {email || "-"}
          </Text>
          <Text style={styles.reviewText}>
            رقم الهاتف: {phoneNumber || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الهوية من الأمام: {idFrontFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            الهوية من الخلف: {idBackFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            شهادة البكالوريوس: {counselingBachelorFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            درجة الماجستير في الإرشاد النفسي:{" "}
            {counselingMasterFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            الدبلوم العالي: {higherDiplomaFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            رخصة مزاولة المهنة:{" "}
            {counselingPracticeLicenseFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            التدريب العملي: {counselingTrainingFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            تصريح مزاولة المهنة: {professionPermitFile?.name || "غير مرفوعة"}
          </Text>
        </View>
      );
    }

    if (isPsychiatryJordan) {
      return (
        <View style={styles.reviewBox}>
          <Text style={styles.reviewTitle}>مراجعة الطلب</Text>
          <Text style={styles.reviewText}>
            الاسم الرباعي بالعربي: {arabicName || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الاسم الرباعي بالإنجليزي: {englishName || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الرقم الوطني: {nationalId || "-"}
          </Text>
          <Text style={styles.reviewText}>التخصص: {specialty || "-"}</Text>
          <Text style={styles.reviewText}>
            مكان الدراسة: {psychiatryStudyPlace || "-"}
          </Text>
          <Text style={styles.reviewText}>
            البريد الإلكتروني: {email || "-"}
          </Text>
          <Text style={styles.reviewText}>
            رقم الهاتف: {phoneNumber || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الهوية من الأمام: {idFrontFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            الهوية من الخلف: {idBackFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            شهادة بكالوريوس الطب البشري:{" "}
            {psychiatryBachelorFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            شهادة إنهاء فترة الامتياز:{" "}
            {psychiatryInternshipFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            شهادة الاختصاص العالي في الطب النفسي:{" "}
            {psychiatrySpecialtyFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            ترخيص مزاولة المهنة: {psychiatryLicenseFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            عضوية نقابة الأطباء الأردنيين:{" "}
            {psychiatryAssociationFile?.name || "غير مرفوعة"}
          </Text>
        </View>
      );
    }

    if (isPsychiatryOutsideJordan) {
      return (
        <View style={styles.reviewBox}>
          <Text style={styles.reviewTitle}>مراجعة الطلب</Text>
          <Text style={styles.reviewText}>
            الاسم الرباعي بالعربي: {arabicName || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الاسم الرباعي بالإنجليزي: {englishName || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الرقم الوطني: {nationalId || "-"}
          </Text>
          <Text style={styles.reviewText}>التخصص: {specialty || "-"}</Text>
          <Text style={styles.reviewText}>
            مكان الدراسة: {psychiatryStudyPlace || "-"}
          </Text>
          <Text style={styles.reviewText}>
            البريد الإلكتروني: {email || "-"}
          </Text>
          <Text style={styles.reviewText}>
            رقم الهاتف: {phoneNumber || "-"}
          </Text>
          <Text style={styles.reviewText}>
            الهوية من الأمام: {idFrontFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            الهوية من الخلف: {idBackFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            معادلة الشهادات: {psychiatryEquivalencyFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            ترخيص المزاولة: {psychiatryForeignLicenseFile?.name || "غير مرفوعة"}
          </Text>
          <Text style={styles.reviewText}>
            شهادات التخصص الفرعي:{" "}
            {psychiatrySubspecialtyFile?.name || "غير مرفوعة"}
          </Text>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {showEmailVerification ? (
          renderEmailVerificationStep()
        ) : (
          <>
            {step === 0 && (
              <View style={styles.welcomeCard}>
                <Text style={styles.welcomeTitle}>مرحبًا بك</Text>
                <Text style={styles.welcomeSubtitle}>طلب إنشاء حساب معالج</Text>

                <Text style={styles.welcomeText}>
                  يرجى تعبئة المتطلبات والبيانات بدقة، والتأكد من صحة جميع
                  الوثائق المرفقة، حيث سيتم مراجعة الطلب من قبل الإدارة قبل
                  اعتماده.
                </Text>

                <View style={styles.infoBox}>
                  <Text style={styles.infoBoxText}>
                    الرجاء إدخال المعلومات الرسمية كما هي في الوثائق المعتمدة.
                  </Text>
                </View>
              </View>
            )}

            {step !== 0 && (
              <>
                <Text style={styles.header}>تسجيل المعالج</Text>
                <Text style={styles.stepIndicator}>
                  الخطوة {step} من {totalSteps}
                </Text>
              </>
            )}

            {step === 1 && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>ما هو تخصصك؟</Text>
                <Text style={styles.stepSubtitle}>
                  يرجى اختيار تخصص واحد من الخيارات التالية
                </Text>

                <View style={styles.optionsWrapper}>
                  {specialties.map(renderSpecialtyOption)}
                </View>
              </View>
            )}

            {step === 2 && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>البيانات الشخصية</Text>

                <TextInput
                  style={[
                    styles.input,
                    { textAlign: "right", writingDirection: "rtl" },
                  ]}
                  placeholder="الاسم الرباعي بالعربي"
                  value={arabicName}
                  onChangeText={setArabicName}
                  placeholderTextColor="#9CA3AF"
                />

                <TextInput
                  style={[
                    styles.input,
                    { textAlign: "right", writingDirection: "ltr" },
                  ]}
                  placeholder="الاسم الرباعي بالإنجليزي"
                  value={englishName}
                  onChangeText={setEnglishName}
                  placeholderTextColor="#9CA3AF"
                />

                <TextInput
                  style={[
                    styles.input,
                    { textAlign: "right", writingDirection: "rtl" },
                  ]}
                  placeholder="الرقم الوطني"
                  value={nationalId}
                  onChangeText={setNationalId}
                  keyboardType="number-pad"
                  placeholderTextColor="#9CA3AF"
                />

                {renderFilePicker(
                  "صورة الهوية المدنية من الأمام",
                  idFrontFile,
                  () => pickDocument(setIdFrontFile),
                )}

                {renderFilePicker(
                  "صورة الهوية المدنية من الخلف",
                  idBackFile,
                  () => pickDocument(setIdBackFile),
                )}
                {renderFilePicker(
                  "الصورة الشخصية للطبيب",
                  profileImage,
                  () => pickDocument(setProfileImage),
                  "سيتم عرض هذه الصورة داخل التطبيق بعد موافقة الإدارة",
                )}
              </View>
            )}

            {step === 3 && isClinical && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>الشهادات الأكاديمية</Text>

                {renderFilePicker(
                  "صورة شهادة البكالوريوس",
                  clinicalBachelorFile,
                  () => pickDocument(setClinicalBachelorFile),
                )}

                <Text style={styles.sectionLabel}>
                  ما هي شهادة الماجستير التي حصلت عليها؟
                </Text>

                <View style={styles.optionsWrapper}>
                  {clinicalMasterOptions.map(renderClinicalMasterOption)}
                </View>

                {clinicalMasterType ? (
                  <>
                    {renderFilePicker(
                      "صورة شهادة الماجستير",
                      clinicalMasterFile,
                      () => pickDocument(setClinicalMasterFile),
                    )}

                    {renderFilePicker(
                      "شهادة التدريب العملي",
                      clinicalTrainingFile,
                      () => pickDocument(setClinicalTrainingFile),
                      "شهادات تدريب ميداني موثقة (ساعات تدريب إكلينيكي) ضمن برنامج الماجستير",
                    )}
                  </>
                ) : null}
              </View>
            )}

            {step === 3 && isCounseling && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>
                  الشهادات الأكاديمية (المؤهلات العلمية)
                </Text>

                {renderFilePicker(
                  "رفع صورة شهادة البكالوريوس",
                  counselingBachelorFile,
                  () => pickDocument(setCounselingBachelorFile),
                )}

                {renderFilePicker(
                  "رفع صورة درجة الماجستير في الإرشاد النفسي",
                  counselingMasterFile,
                  () => pickDocument(setCounselingMasterFile),
                )}

                {renderFilePicker(
                  "رفع صورة الدبلوم العالي",
                  higherDiplomaFile,
                  () => pickDocument(setHigherDiplomaFile),
                  "الشهادات في الدبلوم العالي في الإرشاد التربوي أو التعليم الدامج",
                )}
              </View>
            )}

            {step === 3 && isPsychiatry && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>مكان الدراسة</Text>
                <Text style={styles.stepSubtitle}>
                  يرجى تحديد ما إذا كانت الدراسة داخل الأردن أو خارجها
                </Text>

                <View style={styles.optionsWrapper}>
                  {psychiatryStudyPlaceOptions.map(
                    renderPsychiatryStudyPlaceOption,
                  )}
                </View>
              </View>
            )}

            {step === 4 && isClinical && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>إثباتات ممارسة المهنة</Text>

                {renderFilePicker(
                  "صورة عن ترخيص مزاولة المهنة",
                  clinicalLicenseFile,
                  () => pickDocument(setClinicalLicenseFile),
                )}
              </View>
            )}

            {step === 4 && isCounseling && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>
                  إثباتات الممارسة والتدريب (الترخيص)
                </Text>

                {renderFilePicker(
                  "رخصة مزاولة المهنة",
                  counselingPracticeLicenseFile,
                  () => pickDocument(setCounselingPracticeLicenseFile),
                )}

                {renderFilePicker(
                  "التدريب العملي",
                  counselingTrainingFile,
                  () => pickDocument(setCounselingTrainingFile),
                  "يجب ألا تقل مدة التدريب عن سنة في مؤسسة معتمدة لدى الوزارة",
                )}

                {renderFilePicker(
                  "صورة تصريح مزاولة المهنة",
                  professionPermitFile,
                  () => pickDocument(setProfessionPermitFile),
                )}
              </View>
            )}

            {step === 4 && isPsychiatryJordan && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>
                  الشهادات الأكاديمية والتدريبية
                </Text>

                {renderFilePicker(
                  "صورة عن شهادة بكالوريوس في الطب البشري (MBBS / MD)",
                  psychiatryBachelorFile,
                  () => pickDocument(setPsychiatryBachelorFile),
                )}

                {renderFilePicker(
                  "شهادة إنهاء فترة الامتياز",
                  psychiatryInternshipFile,
                  () => pickDocument(setPsychiatryInternshipFile),
                  "تدريب سنة الامتياز المعتمدة لدى المجلس الطبي الأردني",
                )}

                {renderFilePicker(
                  "صورة عن شهادة الاختصاص العالي في الطب النفسي",
                  psychiatrySpecialtyFile,
                  () => pickDocument(setPsychiatrySpecialtyFile),
                  "شهادة بورد أردني (أو ما يعادلها) بعد فترة تدريب إقامة لا تقل عن أربع سنوات في برنامج معتمد",
                )}
              </View>
            )}

            {step === 4 && isPsychiatryOutsideJordan && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>المعادلة والترخيص</Text>

                {renderFilePicker(
                  "معادلة الشهادات",
                  psychiatryEquivalencyFile,
                  () => pickDocument(setPsychiatryEquivalencyFile),
                  "تصديق ومعادلة الشهادات من وزارة التعليم العالي والبحث العلمي الأردنية",
                )}

                {renderFilePicker(
                  "ترخيص المزاولة",
                  psychiatryForeignLicenseFile,
                  () => pickDocument(setPsychiatryForeignLicenseFile),
                )}

                {renderFilePicker(
                  "شهادات التخصص الفرعي إن وجد",
                  psychiatrySubspecialtyFile,
                  () => pickDocument(setPsychiatrySubspecialtyFile),
                )}
              </View>
            )}

            {step === 5 && isClinical && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>الخبرة العملية والعضوية</Text>

                <View style={styles.noteCard}>
                  <Text style={styles.noteCardText}>
                    يجب أن تكون الخبرة بين 1 - 3 سنوات
                  </Text>
                </View>

                {renderFilePicker(
                  "صور لإثبات الخبرة العملية",
                  clinicalExperienceFile,
                  () => pickDocument(setClinicalExperienceFile),
                )}

                <View style={[styles.noteCard, { marginTop: 4 }]}>
                  <Text style={styles.noteCardText}>
                    الانتساب لنقابة الأخصائيين النفسيين والاجتماعيين الأردنيين
                  </Text>
                </View>

                {renderFilePicker(
                  "صورة تثبت العضوية",
                  clinicalMembershipFile,
                  () => pickDocument(setClinicalMembershipFile),
                )}
              </View>
            )}

            {step === 5 && isCounseling && renderAccountStep()}

            {step === 5 && isPsychiatryJordan && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>إثباتات ومزاولة المهنة</Text>

                {renderFilePicker(
                  "ترخيص مزاولة المهنة صادر عن وزارة الصحة الأردنية",
                  psychiatryLicenseFile,
                  () => pickDocument(setPsychiatryLicenseFile),
                )}

                {renderFilePicker(
                  "عضوية نقابة الأطباء الأردنيين",
                  psychiatryAssociationFile,
                  () => pickDocument(setPsychiatryAssociationFile),
                )}
              </View>
            )}

            {step === 5 && isPsychiatryOutsideJordan && renderAccountStep()}

            {step === 6 && isClinical && renderAccountStep()}

            {step === 6 && isCounseling && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>مراجعة الطلب</Text>

                {renderFinalReview()}

                <View style={styles.finalMessageBox}>
                  <Text style={styles.finalMessageText}>
                    بعد إرسال الطلب سيتم مراجعته من قبل الإدارة والتأكد من صحة
                    البيانات والوثائق قبل اعتماد الحساب.
                  </Text>
                </View>
              </View>
            )}

            {step === 6 && isPsychiatryJordan && renderAccountStep()}

            {step === 6 && isPsychiatryOutsideJordan && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>مراجعة الطلب</Text>

                {renderFinalReview()}

                <View style={styles.finalMessageBox}>
                  <Text style={styles.finalMessageText}>
                    بعد إرسال الطلب سيتم مراجعته من قبل الإدارة والتأكد من صحة
                    البيانات والوثائق قبل اعتماد الحساب.
                  </Text>
                </View>
              </View>
            )}

            {step === 7 && isClinical && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>مراجعة الطلب</Text>

                {renderFinalReview()}

                <View style={styles.finalMessageBox}>
                  <Text style={styles.finalMessageText}>
                    بعد إرسال الطلب سيتم مراجعته من قبل الإدارة والتأكد من صحة
                    البيانات والوثائق قبل اعتماد الحساب.
                  </Text>
                </View>
              </View>
            )}

            {step === 7 && isPsychiatryJordan && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>مراجعة الطلب</Text>

                {renderFinalReview()}

                <View style={styles.finalMessageBox}>
                  <Text style={styles.finalMessageText}>
                    بعد إرسال الطلب سيتم مراجعته من قبل الإدارة والتأكد من صحة
                    البيانات والوثائق قبل اعتماد الحساب.
                  </Text>
                </View>
              </View>
            )}
            <View style={styles.buttonRow}>
              {step > 0 && (
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={prevStep}
                >
                  <Text style={styles.secondaryButtonText}>السابق</Text>
                </TouchableOpacity>
              )}

              {step === 0 ? (
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={nextStep}
                >
                  <Text style={styles.primaryButtonText}>ابدأ</Text>
                </TouchableOpacity>
              ) : step < totalSteps ? (
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={nextStep}
                >
                  <Text style={styles.primaryButtonText}>التالي</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={handleFinish}
                  disabled={isSubmitting}
                >
                  <Text style={styles.primaryButtonText}>
                    {isSubmitting ? "جاري الإرسال..." : "إرسال الطلب"}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </>
        )}
      </ScrollView>
      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        buttonText="حسنًا"
        onClose={() => setAlertVisible(false)}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FC",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    flexGrow: 1,
  },
  header: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1E1E2D",
    textAlign: "left",
    marginTop: 8,
    marginBottom: 8,
  },
  stepIndicator: {
    textAlign: "left",
    fontSize: 15,
    color: "#6B7280",
    marginBottom: 20,
  },
  welcomeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    marginTop: 30,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  welcomeTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: "#1E1E2D",
    textAlign: "center",
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#6C63FF",
    textAlign: "left",
    marginBottom: 18,
  },
  welcomeText: {
    fontSize: 16,
    color: "#4B5563",
    lineHeight: 28,
    textAlign: "left",
    marginBottom: 16,
  },
  infoBox: {
    backgroundColor: "#F3F0FF",
    borderRadius: 14,
    padding: 14,
  },
  infoBoxText: {
    fontSize: 14,
    color: "#5B50E6",
    textAlign: "left",
    lineHeight: 22,
    fontWeight: "600",
  },
  stepContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
    alignItems: "stretch",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  stepTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#1F2937",
    textAlign: "left",
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "right",
    alignSelf: "flex-start",
    marginBottom: 18,
    lineHeight: 22,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "left",
    marginTop: 8,
    marginBottom: 12,
  },
  input: {
    height: 54,
    width: "100%",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingHorizontal: 15,
    marginBottom: 14,
    backgroundColor: "#FAFAFA",
    fontSize: 16,
    color: "#111827",
    textAlign: "right",
    writingDirection: "rtl",
  },
  optionsWrapper: {
    gap: 12,
  },
  optionCard: {
    backgroundColor: "#FAFAFA",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 14,
  },
  optionCardSelected: {
    backgroundColor: "#F3F0FF",
    borderColor: "#6C63FF",
  },
  optionText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    textAlign: "left",
  },
  optionTextSelected: {
    color: "#5B50E6",
    fontWeight: "800",
  },
  fileCard: {
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },
  fileTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "left",
    marginBottom: 10,
  },
  fileNote: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "left",
    lineHeight: 21,
    marginBottom: 12,
    backgroundColor: "#F9FAFB",
    padding: 10,
    borderRadius: 10,
  },
  uploadButton: {
    backgroundColor: "#6C63FF",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
  },
  uploadButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  fileName: {
    marginTop: 10,
    fontSize: 13,
    color: "#4B5563",
    textAlign: "right",
    lineHeight: 20,
  },
  noteCard: {
    backgroundColor: "#FFF7ED",
    borderWidth: 1,
    borderColor: "#FED7AA",
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
  },
  noteCardText: {
    fontSize: 14,
    color: "#9A3412",
    textAlign: "right",
    lineHeight: 22,
    fontWeight: "600",
  },
  reviewBox: {
    backgroundColor: "#FAFAFA",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 14,
    marginTop: 6,
    marginBottom: 14,
  },
  reviewTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#1F2937",
    textAlign: "left",
    marginBottom: 12,
  },
  reviewText: {
    fontSize: 14,
    color: "#374151",
    textAlign: "left",
    lineHeight: 22,
    marginBottom: 8,
  },
  finalMessageBox: {
    backgroundColor: "#EEF2FF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#C7D2FE",
  },
  finalMessageText: {
    fontSize: 14,
    color: "#4338CA",
    textAlign: "left",
    lineHeight: 24,
    fontWeight: "600",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#6C63FF",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "#EDEDF5",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#374151",
    fontSize: 16,
    fontWeight: "800",
  },
  fieldHint: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "right",
    writingDirection: "rtl",
    alignSelf: "flex-end",
    lineHeight: 20,
    marginBottom: 8,
    fontWeight: "600",
  },
});
