import BackButton from "@/components/BackButton";
import API_BASE_URL from "@/services/apiService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DoctorChatsScreen() {
  const [patientChats, setPatientChats] = useState<any[]>([]);

  const loadChats = async () => {
    try {
      const doctorId = await AsyncStorage.getItem("doctorId");

      if (!doctorId) {
        console.log("NO DOCTOR ID");
        setPatientChats([]);
        return;
      }

      const response = await fetch(`${API_BASE_URL}/Chat/doctor/${doctorId}`, {
        headers: {
          "ngrok-skip-browser-warning": "true",
        },
      });

      const data = await response.json();

      if (Array.isArray(data)) {
        setPatientChats(data);
      } else {
        setPatientChats([]);
      }
    } catch (error) {
      console.log("GET DOCTOR CHATS ERROR:", error);
      setPatientChats([]);
    }
  };

  useEffect(() => {
    loadChats();
  }, []);

  const openChat = (chat: any) => {
    const roomId = chat.RoomId ?? chat.roomId;
    const patientName = chat.PatientName ?? chat.patientName ?? "مريض";

    if (!roomId) {
      console.log("ROOM ID MISSING:", chat);
      return;
    }

    router.push({
      pathname: "/doctor/chat/[id]" as any,
      params: {
        id: String(roomId),
        patientName,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />

      <View style={styles.header}>
        <Text style={styles.headerLabel}>Safe Space</Text>
        <Text style={styles.title}>محادثات المرضى</Text>
        <Text style={styles.subtitle}>
          تابع محادثاتك مع المرضى داخل مساحة آمنة وسرية
        </Text>
      </View>

      <FlatList
        data={patientChats}
        keyExtractor={(item, index) =>
          String(item.RoomId ?? item.roomId ?? index)
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>💬</Text>
            <Text style={styles.emptyTitle}>لا توجد محادثات حاليًا</Text>
            <Text style={styles.emptyText}>
              عندما يفتح مريض محادثة معك ستظهر هنا
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const patientName = item.PatientName ?? item.patientName ?? "مريض";

          return (
            <TouchableOpacity
              style={styles.chatItem}
              onPress={() => openChat(item)}
              activeOpacity={0.9}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {(patientName || "م").charAt(0)}
                </Text>
              </View>

              <View style={styles.chatInfo}>
                <Text style={styles.name}>{patientName}</Text>
                <Text style={styles.message}>محادثة آمنة</Text>
              </View>

              <View style={styles.arrowBox}>
                <Text style={styles.arrow}>‹</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#080A12",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 22,
    backgroundColor: "#10131B",
    borderBottomWidth: 1,
    borderBottomColor: "#1F2430",
    alignItems: "center",
  },

  headerLabel: {
    color: "#C084FC",
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 6,
  },

  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    color: "#D1D5DB",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 24,
    flexGrow: 1,
  },

  chatItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#10131B",
    padding: 16,
    borderRadius: 22,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#1F2430",
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 14,
    borderWidth: 1,
    borderColor: "#A855F7",
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "900",
  },

  chatInfo: {
    flex: 1,
    alignItems: "flex-end",
  },

  name: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
    marginBottom: 6,
    textAlign: "right",
  },

  message: {
    color: "#D1D5DB",
    fontSize: 14,
    textAlign: "right",
  },

  arrowBox: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#080A12",
    borderWidth: 1,
    borderColor: "#1F2430",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  arrow: {
    color: "#C084FC",
    fontSize: 26,
    fontWeight: "900",
    marginTop: -2,
  },

  emptyCard: {
    marginTop: 70,
    backgroundColor: "#10131B",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#1F2430",
    alignItems: "center",
  },

  emptyIcon: {
    fontSize: 34,
    marginBottom: 12,
  },

  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 8,
  },

  emptyText: {
    color: "#D1D5DB",
    textAlign: "center",
    fontSize: 14,
    lineHeight: 22,
  },
});
