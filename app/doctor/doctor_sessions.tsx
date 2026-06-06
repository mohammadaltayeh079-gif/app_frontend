import BackButton from "@/components/BackButton";
import { router } from "expo-router";
import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type SessionType = "جلسة فردية" | "خطة علاجية";

type SessionItem = {
  id: number;
  sessionCode: string;
  patientName: string;
  date: string;
  time: string;
  type: SessionType;
  reminderEnabled: boolean;
};

export default function DoctorSessionsScreen() {
  const [sessions, setSessions] = useState<SessionItem[]>([
    {
      id: 1,
      sessionCode: "ABC123",
      patientName: "أحمد محمد",
      date: "2026-03-27",
      time: "09:00 AM",
      type: "جلسة فردية",
      reminderEnabled: true,
    },
  ]);

  const toggleReminder = (id: number) => {
    setSessions((prev) =>
      prev.map((session) =>
        session.id === id
          ? { ...session, reminderEnabled: !session.reminderEnabled }
          : session,
      ),
    );
  };

  const openVoiceSession = (sessionCode: string, sessionId: number) => {
    router.push({
      pathname: "/doctor/individual_meeting/[code]" as any,
      params: {
        code: sessionCode,
        sessionId: String(sessionId),
      },
    });
  };

  const getTypeStyle = (type: SessionType) => {
    switch (type) {
      case "جلسة فردية":
        return styles.individualBadge;

      case "خطة علاجية":
        return styles.planBadge;

      default:
        return styles.individualBadge;
    }
  };

  const getTypeTextStyle = (type: SessionType) => {
    switch (type) {
      case "جلسة فردية":
        return styles.individualBadgeText;

      case "خطة علاجية":
        return styles.planBadgeText;

      default:
        return styles.individualBadgeText;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <Text style={styles.title}>جلسات اليوم</Text>

      <Text style={styles.subtitle}>
        عرض مواعيد الجلسات مع إمكانية الدخول للجلسة الصوتية
      </Text>

      <View style={styles.countCard}>
        <Text style={styles.countNumber}>{sessions.length}</Text>
        <Text style={styles.countLabel}>إجمالي جلسات اليوم</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {sessions.map((session) => (
          <View key={session.id} style={styles.card}>
            <View style={styles.topRow}>
              <TouchableOpacity
                style={[
                  styles.reminderButton,
                  session.reminderEnabled
                    ? styles.reminderButtonActive
                    : styles.reminderButtonInactive,
                ]}
                activeOpacity={0.9}
                onPress={() => toggleReminder(session.id)}
              >
                <Text
                  style={[
                    styles.reminderButtonText,
                    session.reminderEnabled
                      ? styles.reminderButtonTextActive
                      : styles.reminderButtonTextInactive,
                  ]}
                >
                  {session.reminderEnabled ? "التنبيه مفعل" : "تفعيل التنبيه"}
                </Text>
              </TouchableOpacity>

              <Text style={styles.patientName}>{session.patientName}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>التاريخ:</Text>
              <Text style={styles.infoValue}>{session.date}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>الساعة:</Text>
              <Text style={styles.infoValue}>{session.time}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>كود الجلسة:</Text>
              <Text style={styles.infoValue}>{session.sessionCode}</Text>
            </View>

            <View style={styles.bottomRow}>
              <View style={[styles.badge, getTypeStyle(session.type)]}>
                <Text
                  style={[styles.badgeText, getTypeTextStyle(session.type)]}
                >
                  {session.type}
                </Text>
              </View>
            </View>

            {session.type === "جلسة فردية" && (
              <TouchableOpacity
                style={styles.voiceButton}
                activeOpacity={0.9}
                onPress={() =>
                  openVoiceSession(session.sessionCode, session.id)
                }
              >
                <Text style={styles.voiceButtonText}>دخول الجلسة الصوتية</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 24,
  },

  title: {
    marginTop: 20,
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
    marginBottom: 16,
  },

  countCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    marginBottom: 16,
  },

  countNumber: {
    fontSize: 24,
    fontWeight: "800",
    color: "#4F46E5",
    marginBottom: 4,
  },

  countLabel: {
    fontSize: 13,
    color: "#475569",
    fontWeight: "600",
  },

  scrollContent: {
    paddingBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
  },

  topRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },

  patientName: {
    flex: 1,
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
  },

  reminderButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
  },

  reminderButtonActive: {
    backgroundColor: "#EEF2FF",
    borderColor: "#C7D2FE",
  },

  reminderButtonInactive: {
    backgroundColor: "#F8FAFC",
    borderColor: "#E2E8F0",
  },

  reminderButtonText: {
    fontSize: 12,
    fontWeight: "700",
  },

  reminderButtonTextActive: {
    color: "#4338CA",
  },

  reminderButtonTextInactive: {
    color: "#475569",
  },

  infoRow: {
    flexDirection: "row-reverse",
    marginBottom: 8,
  },

  infoLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#334155",
    marginLeft: 6,
  },

  infoValue: {
    fontSize: 14,
    color: "#64748B",
  },

  bottomRow: {
    marginTop: 8,
    flexDirection: "row-reverse",
  },

  badge: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },

  individualBadge: {
    backgroundColor: "#E0E7FF",
  },

  individualBadgeText: {
    color: "#4338CA",
  },

  groupBadge: {
    backgroundColor: "#DCFCE7",
  },

  groupBadgeText: {
    color: "#15803D",
  },

  planBadge: {
    backgroundColor: "#FEF3C7",
  },

  planBadgeText: {
    color: "#B45309",
  },

  voiceButton: {
    backgroundColor: "#4F46E5",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },

  voiceButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});
