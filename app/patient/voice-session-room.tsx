import { router, useLocalSearchParams } from "expo-router";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../../components/BackButton";

export default function PatientVoiceSessionRoom() {
  const { code, doctorName, sessionId } = useLocalSearchParams<{
    code?: string;
    doctorName?: string;
    sessionId?: string;
  }>();

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.circleButton}
          onPress={() => router.back()}
        >
          <Text style={styles.topIcon}>⌄</Text>
        </TouchableOpacity>

        <View style={styles.titleBox}>
          <Text style={styles.title}>جلسة صوتية فردية</Text>
          <Text style={styles.subtitle}>مع {doctorName || "الدكتور"}</Text>
        </View>

        <View style={styles.circleButton}>
          <Text style={styles.topIcon}>⋮</Text>
        </View>
      </View>

      <View style={styles.liveBadge}>
        <Text style={styles.liveDot}>●</Text>
        <Text style={styles.liveText}>مباشر الآن</Text>
        <Text style={styles.timeText}>00:00</Text>
      </View>

      <View style={styles.spaceArea}>
        <View style={styles.orbitLarge} />
        <View style={styles.orbitMedium} />
        <View style={styles.orbitSmall} />

        <View style={styles.doctorPlanet}>
          <View style={styles.doctorAvatar}>
            <Text style={styles.avatarText}>د</Text>
          </View>
          <Text style={styles.doctorName}>{doctorName || "الدكتور"}</Text>
          <Text style={styles.roleText}>المشرف</Text>
        </View>

        <View style={styles.patientPlanet}>
          <View style={styles.patientAvatar}>
            <Text style={styles.avatarText}>أ</Text>
          </View>
          <Text style={styles.patientName}>أنت</Text>
          <Text style={styles.listenText}>مستمع</Text>
        </View>
      </View>

      <View style={styles.bottomPanel}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>🎙️</Text>
          <Text style={styles.actionText}>كتم الصوت</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.leaveButton}
          onPress={() => router.back()}
        >
          <Text style={styles.leaveIcon}>🚪</Text>
          <Text style={styles.actionText}>مغادرة</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>الشات</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#090A2A",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  topBar: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
  },
  circleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },
  topIcon: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
  },
  titleBox: {
    alignItems: "center",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
  },
  subtitle: {
    color: "#C4B5FD",
    fontSize: 14,
    marginTop: 4,
  },
  liveBadge: {
    alignSelf: "center",
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 18,
    gap: 8,
  },
  liveDot: {
    color: "#EF4444",
    fontSize: 12,
  },
  liveText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  timeText: {
    color: "#C4B5FD",
    fontSize: 13,
  },
  spaceArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  orbitLarge: {
    position: "absolute",
    width: 310,
    height: 310,
    borderRadius: 155,
    borderWidth: 1,
    borderColor: "rgba(167,139,250,0.20)",
  },
  orbitMedium: {
    position: "absolute",
    width: 230,
    height: 230,
    borderRadius: 115,
    borderWidth: 1,
    borderColor: "rgba(167,139,250,0.25)",
  },
  orbitSmall: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 1,
    borderColor: "rgba(167,139,250,0.30)",
  },
  doctorPlanet: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(251,191,36,0.22)",
    borderWidth: 2,
    borderColor: "#FBBF24",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FBBF24",
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 12,
  },
  doctorAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#FDE68A",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "900",
    color: "#312E81",
  },
  doctorName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
    textAlign: "center",
  },
  roleText: {
    color: "#FDE68A",
    fontSize: 12,
    marginTop: 3,
  },
  patientPlanet: {
    position: "absolute",
    bottom: 70,
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "rgba(34,211,238,0.18)",
    borderWidth: 2,
    borderColor: "#67E8F9",
    justifyContent: "center",
    alignItems: "center",
  },
  patientAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#A5F3FC",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 5,
  },
  patientName: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  listenText: {
    color: "#67E8F9",
    fontSize: 11,
    marginTop: 2,
  },
  bottomPanel: {
    flexDirection: "row-reverse",
    justifyContent: "space-around",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 28,
    paddingVertical: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  actionButton: {
    alignItems: "center",
    gap: 6,
  },
  leaveButton: {
    alignItems: "center",
    gap: 6,
  },
  actionIcon: {
    fontSize: 25,
  },
  leaveIcon: {
    fontSize: 29,
  },
  actionText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
});
