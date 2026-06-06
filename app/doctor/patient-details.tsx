import { router, useLocalSearchParams } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function PatientDetailsScreen() {
  const params = useLocalSearchParams<{
    patientId?: string;
    patientName?: string;
    connectionType?: string;
    itemTitle?: string;
    createdAt?: string;
  }>();

  const patientName = params.patientName || "مريض";
  const connectionType = params.connectionType || "غير محدد";
  const itemTitle = params.itemTitle || "غير محدد";
  const createdAt = params.createdAt || "";

  const getArabicType = (type: string) => {
    switch (type) {
      case "Treatment Plan":
        return "خطة علاجية";
      case "Course":
        return "كورس";
      case "Session":
        return "جلسة";
      case "Chat":
        return "محادثة";
      default:
        return type;
    }
  };

  const formattedDate = createdAt
    ? new Date(String(createdAt)).toLocaleDateString("en-GB")
    : "-";

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>تفاصيل المريض</Text>

        <Text style={styles.subtitle}>
          عرض معلومات المريض والاشتراك المرتبط به مع الطبيب
        </Text>

        <View style={styles.profileCard}>
          <Text style={styles.patientName}>{patientName}</Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {getArabicType(connectionType)}
            </Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>رقم المريض:</Text>
            <Text style={styles.infoValue}>{params.patientId || "-"}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>نوع الارتباط:</Text>
            <Text style={styles.infoValue}>
              {getArabicType(connectionType)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>العنوان:</Text>
            <Text style={styles.infoValue}>{itemTitle}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>تاريخ الاشتراك:</Text>
            <Text style={styles.infoValue}>{formattedDate}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.chatButton}
          activeOpacity={0.85}
          onPress={() =>
            router.push({
              pathname: "/doctor/chat/[id]" as any,
              params: {
                id: String(params.patientId),
              },
            })
          }
        >
          <Text style={styles.chatButtonText}>فتح المحادثة</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => router.push("/doctor/patients" as any)}
        >
          <Text style={styles.primaryButtonText}>رجوع إلى المرضى</Text>
        </TouchableOpacity>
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

  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
    alignItems: "flex-end",
  },

  patientName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 10,
    textAlign: "right",
  },

  badge: {
    backgroundColor: "#EDE9FE",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#7C3AED",
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
  },

  infoRow: {
    flexDirection: "row-reverse",
    marginBottom: 12,
    alignItems: "flex-start",
  },

  infoLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#334155",
    marginLeft: 6,
  },

  infoValue: {
    flex: 1,
    fontSize: 14,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 22,
  },

  chatButton: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 12,
  },

  chatButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  primaryButton: {
    backgroundColor: "#7C3AED",
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 20,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});
