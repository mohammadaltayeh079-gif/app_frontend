import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import AppAlert from "../../components/AppAlert";
import API_BASE_URL from "../../services/api";

WebBrowser.maybeCompleteAuthSession();

export default function PaymentScreen() {
  const {
    doctorId,
    doctorName,
    specialty,
    type,
    courseId,
    planId,
    title,
    price,
  } = useLocalSearchParams<{
    doctorId?: string;
    doctorName?: string;
    specialty?: string;
    type?: string;
    courseId?: string;
    planId?: string;
    title?: string;
    price?: string;
  }>();

  const [loading, setLoading] = useState(false);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [alertAction, setAlertAction] = useState<(() => void) | null>(null);

  const showMessage = (
    title: string,
    message: string,
    onClose?: () => void,
  ) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertAction(() => onClose || null);
    setAlertVisible(true);
  };

  const closeAlert = () => {
    setAlertVisible(false);

    if (alertAction) {
      const action = alertAction;
      setAlertAction(null);
      action();
    }
  };

  const goHome = () => {
    router.replace("/patient/home" as any);
  };

  const getPaymentAmount = () => {
    const parsedPrice = Number(price);
    return parsedPrice && !Number.isNaN(parsedPrice) ? parsedPrice : 10;
  };

  const completeRealActionAfterPayment = async () => {
    const savedPatientId = await AsyncStorage.getItem("patientId");

    if (!savedPatientId) {
      showMessage("خطأ", "لم يتم العثور على بيانات المريض");
      return;
    }

    if (type === "course") {
      const finalCourseId = Number(courseId);

      if (!finalCourseId || Number.isNaN(finalCourseId)) {
        showMessage("خطأ", "رقم الدورة غير موجود");
        return;
      }

      const response = await fetch(`${API_BASE_URL}/CourseEnrollment/enroll`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          patientId: Number(savedPatientId),
          courseId: finalCourseId,
        }),
      });

      const text = await response.text();

      if (!response.ok) {
        showMessage("خطأ", text || "فشل الاشتراك بالدورة");
        return;
      }

      showMessage("تم الدفع بنجاح", "تم الاشتراك بالدورة بنجاح", goHome);
      return;
    }

    if (type === "plan") {
      const finalPlanId = Number(planId);

      if (!finalPlanId || Number.isNaN(finalPlanId)) {
        showMessage("خطأ", "رقم الخطة غير موجود");
        return;
      }

      const response = await fetch(`${API_BASE_URL}/TreatmentPlan/subscribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          patientId: Number(savedPatientId),
          planId: finalPlanId,
        }),
      });

      const text = await response.text();

      if (!response.ok) {
        showMessage("خطأ", text || "فشل الاشتراك بالخطة");
        return;
      }

      showMessage(
        "تم الدفع بنجاح",
        "تم الاشتراك بالخطة العلاجية بنجاح",
        goHome,
      );
      return;
    }

    const finalDoctorId = Number(doctorId);

    if (!finalDoctorId || Number.isNaN(finalDoctorId)) {
      showMessage("خطأ", "رقم الدكتور غير موجود");
      return;
    }

    const response = await fetch(`${API_BASE_URL}/Chat/open`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify({
        patientId: Number(savedPatientId),
        doctorId: finalDoctorId,
      }),
    });

    const text = await response.text();

    if (!response.ok) {
      showMessage("خطأ", text || "فشل فتح المحادثة");
      return;
    }

    showMessage(
      "تم الدفع بنجاح",
      "تم اختيار الدكتور بنجاح.\n\nيرجى التوجه إلى Safe Space ثم الدخول إلى الشات للتواصل مع الدكتور وتحديد موعد الجلسة.",
      () => router.replace("/patient/safe-space" as any),
    );
  };

  const handlePayment = async () => {
    try {
      setLoading(true);

      const createResponse = await fetch(
        `${API_BASE_URL}/Payment/create-order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "true",
          },
          body: JSON.stringify({
            amount: getPaymentAmount(),
            currency: "USD",
            returnUrl: "ahkiapp54://paypal-success",
            cancelUrl: "ahkiapp54://paypal-cancel",
          }),
        },
      );

      const createData = await createResponse.json();

      if (
        !createResponse.ok ||
        !createData.approvalUrl ||
        !createData.orderId
      ) {
        showMessage("خطأ", "فشل إنشاء عملية الدفع");
        return;
      }

      const result = await WebBrowser.openAuthSessionAsync(
        createData.approvalUrl,
        "ahkiapp54://paypal-success",
      );

      if (result.type !== "success") {
        showMessage("تنبيه", "تم إلغاء عملية الدفع");
        return;
      }

      const captureResponse = await fetch(
        `${API_BASE_URL}/Payment/capture-order/${createData.orderId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      const captureText = await captureResponse.text();

      if (!captureResponse.ok) {
        console.log("CAPTURE ERROR:", captureText);
        showMessage("خطأ", "فشل تأكيد الدفع");
        return;
      }

      await completeRealActionAfterPayment();
    } catch (error) {
      console.log("PAYPAL PAYMENT ERROR:", error);
      showMessage("خطأ", "حدث خطأ أثناء الدفع");
    } finally {
      setLoading(false);
    }
  };

  const isCoursePayment = type === "course";
  const isPlanPayment = type === "plan";

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>الدفع</Text>

        {isCoursePayment ? (
          <>
            <Text style={styles.label}>الدورة</Text>
            <Text style={styles.value}>{title}</Text>

            <Text style={styles.label}>السعر</Text>
            <Text style={styles.value}>{price} USD</Text>
          </>
        ) : isPlanPayment ? (
          <>
            <Text style={styles.label}>الخطة العلاجية</Text>
            <Text style={styles.value}>{title}</Text>

            <Text style={styles.label}>السعر</Text>
            <Text style={styles.value}>{price} USD</Text>
          </>
        ) : (
          <>
            <Text style={styles.label}>الدكتور</Text>
            <Text style={styles.value}>{doctorName}</Text>

            <Text style={styles.label}>التخصص</Text>
            <Text style={styles.value}>{specialty}</Text>

            <Text style={styles.label}>السعر</Text>
            <Text style={styles.value}>{price || "10"} USD</Text>
          </>
        )}

        <TouchableOpacity
          style={[styles.payButton, loading && styles.payButtonDisabled]}
          onPress={handlePayment}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.payText}>الدفع عبر PayPal</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()} disabled={loading}>
          <Text style={styles.backText}>رجوع</Text>
        </TouchableOpacity>
      </View>

      <AppAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        buttonText="حسنًا"
        onClose={closeAlert}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#2E1065",
    textAlign: "center",
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    marginTop: 12,
  },
  value: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginTop: 4,
  },
  payButton: {
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 28,
  },
  payButtonDisabled: {
    opacity: 0.7,
  },
  payText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  backText: {
    color: "#7C3AED",
    fontSize: 15,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 18,
  },
});
