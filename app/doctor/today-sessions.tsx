import { router } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function TodaySessionsScreen() {
  const sessions = [
    {
      id: 1,
      sessionCode: "ABC123",
      patientName: "أحمد محمد",
      time: "10:00 صباحاً",
      type: "فردية",
    },
    {
      id: 2,
      sessionCode: "XYZ789",
      patientName: "سارة علي",
      time: "12:30 مساءً",
      type: "جماعية",
    },
    {
      id: 3,
      sessionCode: "LMN456",
      patientName: "محمد خالد",
      time: "3:00 مساءً",
      type: "فردية",
    },
  ];

  const startSession = (sessionCode: string, sessionId: number) => {
    router.push({
      pathname: "/doctor/individual_meeting/[code]" as any,
      params: {
        code: sessionCode,
        sessionId: String(sessionId),
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>جلسات اليوم</Text>
          <Text style={styles.subtitle}>جميع الجلسات المجدولة لليوم</Text>
        </View>

        {sessions.map((session) => (
          <View key={session.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.value}>{session.patientName}</Text>
              <Text style={styles.label}>اسم المريض</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.value}>{session.time}</Text>
              <Text style={styles.label}>الوقت</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.value}>{session.type}</Text>
              <Text style={styles.label}>نوع الجلسة</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.value}>{session.sessionCode}</Text>
              <Text style={styles.label}>كود الجلسة</Text>
            </View>

            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.9}
              onPress={() => startSession(session.sessionCode, session.id)}
            >
              <Text style={styles.buttonText}>بدء الجلسة</Text>
            </TouchableOpacity>
          </View>
        ))}

        {sessions.length === 0 && (
          <Text style={styles.emptyText}>لا توجد جلسات لهذا اليوم</Text>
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
    paddingTop: 20,
  },

  header: {
    marginBottom: 20,
    alignItems: "flex-end",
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
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
    shadowColor: "#0F172A",
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },

  row: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginBottom: 8,
    alignItems: "center",
  },

  label: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "600",
  },

  value: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },

  button: {
    marginTop: 12,
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 14,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#64748B",
    fontSize: 14,
  },
});
