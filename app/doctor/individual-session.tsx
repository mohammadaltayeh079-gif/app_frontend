import API_BASE_URL from "@/services/apiService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Patient = {
  id: number;
  name: string;
  age: number;
};

export default function DoctorIndividualSessionScreen() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      const doctorId = await AsyncStorage.getItem("doctorId");
      const token =
        (await AsyncStorage.getItem("doctorToken")) ||
        (await AsyncStorage.getItem("token"));

      if (!doctorId) {
        Alert.alert("خطأ", "لم يتم العثور على الدكتور");
        setLoading(false);
        return;
      }

      const headers: any = {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      };

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const [courseRes, planRes, sessionRes, chatRes] = await Promise.all([
        fetch(`${API_BASE_URL}/Doctor/${doctorId}/course-patients`, {
          headers,
        }),
        fetch(`${API_BASE_URL}/Doctor/${doctorId}/plan-patients`, { headers }),
        fetch(`${API_BASE_URL}/Doctor/${doctorId}/session-patients`, {
          headers,
        }),
        fetch(`${API_BASE_URL}/Chat/doctor/${doctorId}`, {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        }),
      ]);

      const coursePatients = courseRes.ok ? await courseRes.json() : [];
      const planPatients = planRes.ok ? await planRes.json() : [];
      const sessionPatients = sessionRes.ok ? await sessionRes.json() : [];
      const chatPatients = chatRes.ok ? await chatRes.json() : [];

      const normalizedChatPatients = chatPatients.map((x: any) => ({
        patientId: x.patientId ?? x.PatientId,
        patientName: x.patientName ?? x.PatientName ?? "مريض",
        age: 0,
      }));

      const allPatients = [
        ...coursePatients,
        ...planPatients,
        ...sessionPatients,
        ...normalizedChatPatients,
      ];

      const uniquePatientsMap: any = {};

      allPatients.forEach((item: any) => {
        const id = item.patientId ?? item.PatientId ?? item.id;

        if (!id) return;

        if (!uniquePatientsMap[id]) {
          uniquePatientsMap[id] = {
            id: Number(id),
            name:
              item.patientName ??
              item.PatientName ??
              item.fullName ??
              item.FullName ??
              item.name ??
              item.Name ??
              item.nickname ??
              item.Nickname ??
              "مريض",
            age: item.age ?? item.Age ?? 0,
          };
        }
      });

      setPatients(Object.values(uniquePatientsMap));
    } catch (error) {
      console.log("FETCH REAL PATIENTS ERROR:", error);
      Alert.alert("خطأ", "فشل تحميل المرضى الحقيقيين");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleStartSession = async () => {
    try {
      if (!selectedPatient) {
        Alert.alert("تنبيه", "يرجى اختيار المريض أولاً");
        return;
      }

      console.log("SELECTED PATIENT:", selectedPatient);
      console.log("PATIENT ID:", selectedPatient.id);

      const doctorId = await AsyncStorage.getItem("doctorId");
      if (!doctorId) {
        Alert.alert("خطأ", "لم يتم العثور على الدكتور");
        return;
      }

      const response = await fetch(`${API_BASE_URL}/Session/individual`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          doctorId: Number(doctorId),
          patientId: selectedPatient.id,
        }),
      });

      console.log("STATUS:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log("CREATE SESSION ERROR:", errorText);
        Alert.alert("خطأ", "فشل إنشاء الجلسة");
        return;
      }

      const createResult = await response.json();
      console.log("CREATE SESSION RESULT:", createResult);

      const createdSessionId =
        createResult.sessionId ??
        createResult.SessionId ??
        createResult.id ??
        createResult.Id;

      if (!createdSessionId) {
        Alert.alert("خطأ", "لم يتم إرجاع رقم الجلسة من الباك");
        return;
      }

      const detailsResponse = await fetch(
        `${API_BASE_URL}/Session/${createdSessionId}`,
      );

      if (!detailsResponse.ok) {
        const errorText = await detailsResponse.text();
        console.log("GET SESSION DETAILS ERROR:", errorText);
        Alert.alert("خطأ", "تم إنشاء الجلسة لكن فشل جلب الكود");
        return;
      }

      const sessionDetails = await detailsResponse.json();
      console.log("SESSION DETAILS:", sessionDetails);

      const realSessionCode =
        sessionDetails.sessionCode ?? sessionDetails.SessionCode;

      const realSessionId =
        sessionDetails.sessionId ??
        sessionDetails.SessionId ??
        createdSessionId;

      if (!realSessionCode) {
        Alert.alert("خطأ", "لم يتم العثور على كود الجلسة الحقيقي");
        return;
      }

      const chatsResponse = await fetch(
        `${API_BASE_URL}/Chat/doctor/${doctorId}`,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      if (!chatsResponse.ok) {
        Alert.alert("خطأ", "تم إنشاء الجلسة لكن فشل الوصول للشات");
        return;
      }

      const chats = await chatsResponse.json();

      console.log("ALL CHATS:", chats);
      console.log("SEARCHING CHAT FOR PATIENT ID:", selectedPatient.id);
      const patientChat = chats.find((chat: any) => {
        const chatPatientId =
          chat.PatientId ?? chat.patientId ?? chat.patient_id;

        return Number(chatPatientId) === Number(selectedPatient.id);
      });

      console.log("FOUND PATIENT CHAT:", patientChat);

      let roomId =
        patientChat?.RoomId ?? patientChat?.roomId ?? patientChat?.room_id;

      if (!roomId) {
        const openChatResponse = await fetch(`${API_BASE_URL}/Chat/open`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "true",
          },
          body: JSON.stringify({
            doctorId: Number(doctorId),
            patientId: Number(selectedPatient.id),
          }),
        });

        if (!openChatResponse.ok) {
          const errorText = await openChatResponse.text();

          Alert.alert("خطأ", "تم إنشاء الجلسة لكن فشل فتح المحادثة");
          return;
        }

        const openChatResult = await openChatResponse.json();

        roomId =
          openChatResult.roomId ??
          openChatResult.RoomId ??
          openChatResult.id ??
          openChatResult.Id;

        if (!roomId) {
          Alert.alert("خطأ", "تم فتح المحادثة لكن لم يتم إرجاع رقم الغرفة");
          return;
        }
      }

      const autoMessage = `تم إنشاء جلسة صوتية فردية لك.\nكود الجلسة: ${realSessionCode}`;

      const sendMessageResponse = await fetch(
        `${API_BASE_URL}/Chat/${roomId}/messages`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "true",
          },
          body: JSON.stringify({
            senderId: Number(doctorId),
            senderType: "doctor",
            messageText: autoMessage,
          }),
        },
      );

      if (!sendMessageResponse.ok) {
        const errorText = await sendMessageResponse.text();
        console.log("SEND SESSION CODE MESSAGE ERROR:", errorText);
        Alert.alert("خطأ", "تم إنشاء الجلسة لكن فشل إرسال الكود للمريض");
        return;
      }

      router.push({
        pathname: "/doctor/voice-session-room" as any,
        params: {
          code: String(realSessionCode),
          sessionId: String(realSessionId),
          patientName: selectedPatient.name,
        },
      });
    } catch (error) {
      console.log("START SESSION ERROR:", error);
      Alert.alert("خطأ", "فشل بدء الجلسة");
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#7B4DCC" />
          <Text style={styles.loadingText}>جاري تحميل المرضى...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={["#7B4DCC", "#5E2B97"]} style={styles.header}>
          <Text style={styles.title}>الجلسة الفردية الصوتية</Text>
          <Text style={styles.subtitle}>
            اختر المريض ثم ابدأ جلسة صوتية آمنة
          </Text>
        </LinearGradient>

        <TouchableOpacity activeOpacity={0.9} onPress={handleStartSession}>
          <LinearGradient
            colors={["#7B4DCC", "#5E2B97"]}
            style={styles.startButton}
          >
            <Text style={styles.startButtonText}>ابدأ الجلسة</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>المرضى</Text>

        {patients.length === 0 ? (
          <Text style={styles.emptyText}>لا يوجد مرضى حالياً</Text>
        ) : (
          patients.map((patient) => {
            const isSelected = selectedPatient?.id === patient.id;

            return (
              <TouchableOpacity
                key={patient.id}
                style={[styles.patientCard, isSelected && styles.selectedCard]}
                onPress={() => setSelectedPatient(patient)}
                activeOpacity={0.9}
              >
                <View style={styles.patientInfo}>
                  <Text style={styles.patientName}>{patient.name}</Text>
                  <Text style={styles.patientAge}>العمر: {patient.age}</Text>
                </View>

                <View
                  style={[styles.radio, isSelected && styles.radioSelected]}
                >
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const rtlText = {
  textAlign: "left" as const,
  writingDirection: "rtl" as const,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F3F8",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    borderRadius: 28,
    padding: 24,
    marginBottom: 22,
  },

  title: {
    fontSize: 25,
    fontWeight: "800",
    color: "#FFFFFF",
    ...rtlText,
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    color: "#EEE7F8",
    lineHeight: 24,
    ...rtlText,
  },

  startButton: {
    borderRadius: 20,
    minHeight: 56,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 26,
  },

  startButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  sectionTitle: {
    color: "#33164F",
    fontSize: 19,
    fontWeight: "800",

    marginBottom: 12,
    ...rtlText,
  },

  patientCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2D8EF",
  },

  selectedCard: {
    borderColor: "#7B4DCC",
    borderWidth: 2,
    backgroundColor: "#F4EEFB",
  },

  patientInfo: {
    alignItems: "flex-end",
  },

  patientName: {
    color: "#33164F",
    fontSize: 16,
    fontWeight: "800",
  },

  patientAge: {
    color: "#7A6B8E",
    fontSize: 13,
    marginTop: 4,
  },

  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#B8A8CC",
    justifyContent: "center",
    alignItems: "center",
  },

  radioSelected: {
    borderColor: "#7B4DCC",
  },

  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#7B4DCC",
  },

  loadingBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 12,
    color: "#5E2B97",
    fontSize: 14,
    fontWeight: "700",
  },

  emptyText: {
    color: "#7A6B8E",
    fontSize: 15,
    textAlign: "center",
    marginTop: 30,
  },
});
