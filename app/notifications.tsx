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
import {
    deleteNotification,
    getUserNotifications,
    markAllNotificationsAsRead,
    markNotificationAsRead,
} from "../services/notifications";

export default function NotificationsScreen() {
  const userId = "1";
  const userType = "Patient";

  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = async () => {
    try {
      const data = await getUserNotifications(userId, userType);
      setNotifications(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log("❌ NOTIFICATIONS ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleRead = async (id: number) => {
    try {
      await markNotificationAsRead(id);
      loadNotifications();
    } catch (error) {
      console.log("❌ READ ERROR:", error);
    }
  };

  const handleReadAll = async () => {
    try {
      await markAllNotificationsAsRead(userId, userType);
      loadNotifications();
    } catch (error) {
      console.log("❌ READ ALL ERROR:", error);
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
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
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
        ListEmptyComponent={
          <Text style={styles.emptyText}>لا توجد إشعارات حالياً</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            style={[
              styles.card,
              !item.isRead && styles.unreadCard,
            ]}
            onPress={() => handleRead(item.notificationId)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.title}</Text>

              {!item.isRead && <View style={styles.dot} />}
            </View>

            <Text style={styles.message}>{item.message}</Text>

            <Text style={styles.date}>
              {new Date(item.createdAt).toLocaleString()}
            </Text>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDelete(item.notificationId)}
            >
              <Text style={styles.deleteText}>حذف</Text>
            </TouchableOpacity>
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

  header: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 12,
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "right",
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
    marginBottom: 10,
  },

  date: {
    fontSize: 12,
    color: "#94A3B8",
    textAlign: "right",
    marginBottom: 10,
  },

  deleteButton: {
    alignSelf: "flex-start",
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 12,
  },

  deleteText: {
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "800",
  },
});