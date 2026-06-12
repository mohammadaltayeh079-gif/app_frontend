import API_BASE_URL from "@/services/apiService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function MySessionsScreen() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const patientId = await AsyncStorage.getItem("patientId");

      if (!patientId) {
        setSessions([]);
        return;
      }

      const res = await fetch(`${API_BASE_URL}/Session/patient/${patientId}`, {
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
      });

      const data = await res.json();
      setSessions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log("Error loading sessions:", error);
      setSessions([]);
    } finally {
      setLoading(false);
    }
  };

  const joinVoiceSession = async (item: any) => {
    try {
      const patientId = await AsyncStorage.getItem("patientId");

      if (!patientId) {
        alert("لم يتم العثور على بيانات المريض");
        return;
      }

      const sessionId = String(
        item.sessionId ?? item.session_id ?? item.id ?? "",
      );

      if (!sessionId) {
        alert("لم يتم العثور على رقم الجلسة");
        return;
      }

      const res = await fetch(`${API_BASE_URL}/Session/join`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          sessionId,
          patientId: Number(patientId),
        }),
      });

      if (!res.ok) {
        alert("الجلسة غير متاحة أو غير مسموح لك بالدخول");
        return;
      }

      const data = await res.json();

      router.push({
        pathname: "/patient/individual_meeting/[code]" as any,
        params: {
          code: String(data.sessionCode),
          sessionId: String(data.sessionId),
        },
      });
    } catch (error) {
      console.log("Join session error:", error);
      alert("حدث خطأ أثناء محاولة الدخول للجلسة");
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>جاري تحميل الجلسات...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <BackButton />
        <Text style={styles.title}>جلساتي</Text>

        <FlatList
          data={sessions}
          keyExtractor={(item, index) =>
            String(item.sessionId ?? item.session_id ?? item.id ?? index)
          }
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.empty}>لا توجد جلسات حالياً</Text>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => joinVoiceSession(item)}
              activeOpacity={0.9}
            >
              <View style={styles.info}>
                <Text style={styles.doctorName}>
                  {item.doctorName ??
                    item.fullNameAr ??
                    item.full_name_ar ??
                    "دكتور غير معروف"}
                </Text>

                <Text style={styles.specialty}>
                  {item.specialty ?? "أخصائي نفسي"}
                </Text>

                <Text style={styles.details}>
                  موعد الجلسة: {item.date ?? item.sessionDate ?? "غير محدد"}
                </Text>

                <Text style={styles.details}>
                  الوقت: {item.time ?? item.sessionTime ?? "غير محدد"}
                </Text>

                <Text style={styles.joinText}>اضغط للانضمام للجلسة</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 24,
  },
  listContent: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 4,

    alignItems: "flex-end",
  },

  info: {
    width: "100%",
    alignItems: "flex-end",
  },
  doctorName: {
    width: "100%",
    color: "#0F172A",
    fontSize: 22,
    fontWeight: "800",
    textAlign: "left",
  },
  specialty: {
    width: "100%",
    color: "#64748B",
    fontSize: 15,
    marginTop: 4,
    marginBottom: 10,
    textAlign: "left",
  },
  details: {
    width: "100%",
    color: "#475569",
    fontSize: 15,
    textAlign: "left",
    marginBottom: 6,
  },
  joinText: {
    width: "100%",
    color: "#7C3AED",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 10,
    textAlign: "left",
  },
  empty: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 40,
    fontSize: 16,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#64748B",
  },
});
