import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../components/BackButton";
import {
  deleteNotification,
  getUserNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "../services/notifications";

type UserType = "Doctor" | "Patient";

export default function NotificationsScreen() {
  const [userId, setUserId] = useState<string>("");
  const [userType, setUserType] = useState<UserType>("Patient");
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const getCurrentUser = async () => {
    const doctorId = await AsyncStorage.getItem("doctorId");
    const patientId = await AsyncStorage.getItem("patientId");

    if (doctorId) {
      return {
        id: doctorId,
        type: "Doctor" as UserType,
      };
    }

    return {
      id: patientId || "",
      type: "Patient" as UserType,
    };
  };

  const loadNotifications = async () => {
    try {
      setLoading(true);

      const currentUser = await getCurrentUser();

      setUserId(currentUser.id);
      setUserType(currentUser.type);

      if (!currentUser.id) {
        setNotifications([]);
        return;
      }

      const data = await getUserNotifications(currentUser.id, currentUser.type);

      console.log("NOTIFICATIONS USER:", currentUser);
      console.log("NOTIFICATIONS DATA:", data);

      setNotifications(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log("NOTIFICATIONS ERROR:", error);
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleReadAll = async () => {
    try {
      if (!userId) return;

      await markAllNotificationsAsRead(userId, userType);
      loadNotifications();
    } catch (error) {
      console.log("READ ALL ERROR:", error);
    }
  };

  const handleDelete = async (id: number) => {
    Alert.alert("حذف الإشعار", "هل أنت متأكد؟", [
      { text: "إلغاء", style: "cancel" },
      {
        text: "حذف",
        style: "destructive",
        onPress: async () => {
          await deleteNotification(id);
          loadNotifications();
        },
      },
    ]);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <BackButton />
        <View style={styles.center}>
          <Text style={styles.loadingText}>جاري تحميل الإشعارات...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />

      <View style={styles.header}>
        <Text style={styles.title}>الإشعارات</Text>

        <TouchableOpacity style={styles.readAllButton} onPress={handleReadAll}>
          <Text style={styles.readAllText}>قراءة الكل</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => String(item.notificationId)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>لا توجد إشعارات حالياً</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, !item.isRead && styles.unreadCard]}
            onPress={async () => {
              await markNotificationAsRead(item.notificationId);
              loadNotifications();
            }}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              {!item.isRead && <View style={styles.dot} />}
            </View>

            <Text style={styles.message}>{item.message}</Text>

            <Text style={styles.date}>
              {new Date(item.createdAt).toLocaleString("ar-JO")}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8FAFC",
  },
  loadingText: {
    fontSize: 16,
    color: "#64748B",
    fontWeight: "700",
    textAlign: "center",
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 80,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
  },
  readAllButton: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },
  readAllText: {
    color: "#4F46E5",
    fontWeight: "800",
    fontSize: 13,
  },
  list: {
    padding: 16,
    paddingBottom: 30,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 80,
    fontSize: 16,
    color: "#64748B",
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  unreadCard: {
    borderColor: "#4F46E5",
    backgroundColor: "#EEF2FF",
  },
  cardHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  cardTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
    writingDirection: "rtl",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4F46E5",
    marginRight: 8,
  },
  message: {
    fontSize: 14,
    lineHeight: 24,
    color: "#475569",
    textAlign: "right",
    writingDirection: "rtl",
    marginBottom: 10,
  },
  date: {
    fontSize: 12,
    color: "#94A3B8",
    textAlign: "right",
    marginBottom: 10,
  },
});
