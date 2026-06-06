import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../../components/BackButton";
import { getSessionById } from "../../../services/sessions";

function getCountdownText(date?: string, time?: string) {
  if (!date || !time) return "لم يتم تحديد موعد الجلسة";

  const sessionDate = new Date(`${date.split("T")[0]}T${time}`);
  const now = new Date();

  const diff = sessionDate.getTime() - now.getTime();

  if (diff <= 0) {
    return "بدأت الجلسة أو انتهى موعدها";
  }

  const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (totalDays > 0) {
    return `باقي ${totalDays} يوم للجلسة`;
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return `باقي ${hours} ساعة و ${minutes} دقيقة`;
}

export default function SessionDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    const loadSession = async () => {
      try {
        const data = await getSessionById(String(id));

        console.log("✅ SESSION DETAILS:", data);

        setSession(data);
      } catch (error) {
        console.log("❌ SESSION DETAILS ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadSession();
    }
  }, [id]);

  useEffect(() => {
    if (!session) return;

    const updateCountdown = () => {
      setCountdown(getCountdownText(session.sessionDate, session.sessionTime));
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 60000);

    return () => clearInterval(interval);
  }, [session]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (!session) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.errorText}>لم يتم العثور على تفاصيل الجلسة</Text>
        </View>
      </SafeAreaView>
    );
  }

  const goToVoiceSession = () => {
    if (!session.sessionCode) {
      return;
    }

    router.push({
      pathname: "/patient/individual_meeting/[code]" as any,
      params: {
        code: session.sessionCode,
        sessionId: session.sessionId,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />
      <View style={styles.container}>
        <Text style={styles.pageTitle}>تفاصيل الجلسة</Text>

        <View style={styles.card}>
          <Text style={styles.doctorName}>رقم الدكتور: {session.doctorId}</Text>

          <Text style={styles.specialty}>
            نوع الجلسة: {session.sessionType}
          </Text>

          <View style={styles.infoBox}>
            <Text style={styles.label}>كود الجلسة</Text>
            <Text style={styles.value}>
              {session.sessionCode || "غير متوفر"}
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>حالة الجلسة</Text>
            <Text style={styles.value}>{session.status || "غير معروفة"}</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>مدة الجلسة</Text>
            <Text style={styles.value}>{session.duration || 0} دقيقة</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>تاريخ الجلسة</Text>
            <Text style={styles.value}>
              {session.sessionDate
                ? String(session.sessionDate).split("T")[0]
                : "غير محدد"}
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>وقت الجلسة</Text>
            <Text style={styles.value}>
              {session.sessionTime || "غير محدد"}
            </Text>
          </View>

          <View style={styles.countdownBox}>
            <Text style={styles.countdownTitle}>العداد</Text>
            <Text style={styles.countdownValue}>{countdown}</Text>
          </View>

          <TouchableOpacity
            style={[
              styles.joinButton,
              !session.sessionCode && styles.disabledButton,
            ]}
            onPress={goToVoiceSession}
            disabled={!session.sessionCode}
          >
            <Text style={styles.joinButtonText}>دخول الجلسة الصوتية</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    color: "#FFFFFF",
    fontSize: 18,
  },

  safeArea: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
  },

  pageTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 24,
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
  },

  doctorName: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 6,
    textAlign: "center",
  },

  specialty: {
    color: "#CBD5E1",
    fontSize: 15,
    marginBottom: 24,
    textAlign: "center",
  },

  infoBox: {
    width: "100%",
    backgroundColor: "#0F172A",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },

  label: {
    color: "#94A3B8",
    fontSize: 14,
    marginBottom: 6,
    textAlign: "right",
  },

  value: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
    textAlign: "right",
  },

  countdownBox: {
    width: "100%",
    backgroundColor: "#312E81",
    borderRadius: 16,
    padding: 18,
    marginTop: 10,
    alignItems: "center",
  },

  countdownTitle: {
    color: "#C7D2FE",
    fontSize: 15,
    marginBottom: 8,
  },

  countdownValue: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },

  joinButton: {
    width: "100%",
    backgroundColor: "#6366F1",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },

  disabledButton: {
    backgroundColor: "#475569",
  },

  joinButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },

  errorText: {
    color: "#FFFFFF",
    fontSize: 18,
    textAlign: "center",
    marginTop: 80,
  },
});
