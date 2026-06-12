import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import BackButton from "../../../components/BackButton";
import {
  getUserNotifications,
  markNotificationAsRead,
} from "../../../services/notifications";

export default function NotificationDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();

  const [notification, setNotification] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const userId = "1";
  const userType = "Doctor";

  useEffect(() => {
    loadNotification();
  }, [id]);

  const loadNotification = async () => {
    try {
      const data = await getUserNotifications(userId, userType);

      console.log("DETAILS ID:", id);
      console.log("DETAILS NOTIFICATIONS:", data);

      let found = null;

      if (id) {
        found = data.find(
          (item: any) => String(item.notificationId) === String(id),
        );
      }

      if (!found && data.length > 0) {
        found = data[0];
      }

      setNotification(found);

      if (found && !found.isRead) {
        await markNotificationAsRead(found.notificationId);
      }
    } catch (error) {
      console.log("NOTIFICATION DETAILS ERROR:", error);
      setNotification(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <BackButton />
        <View style={styles.center}>
          <Text style={styles.loadingText}>جاري تحميل الإشعار...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!notification) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <BackButton />
        <View style={styles.center}>
          <Text style={styles.errorText}>لا توجد إشعارات حالياً</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <BackButton />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {notification.isRead ? "تمت القراءة" : "غير مقروء"}
          </Text>
        </View>

        <Text style={styles.title}>{notification.title}</Text>

        <Text style={styles.date}>
          {new Date(notification.createdAt).toLocaleString("ar-JO")}
        </Text>

        <View style={styles.messageCard}>
          <Text style={styles.message}>{notification.message}</Text>
        </View>
      </ScrollView>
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
    padding: 20,
  },

  loadingText: {
    fontSize: 16,
    color: "#64748B",
    fontWeight: "700",
    textAlign: "left",
  },

  errorText: {
    fontSize: 16,
    color: "#EF4444",
    fontWeight: "800",
    textAlign: "left",
  },

  content: {
    padding: 20,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    marginBottom: 18,
  },

  badgeText: {
    color: "#4F46E5",
    fontSize: 13,
    fontWeight: "800",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "left",
    lineHeight: 42,
    marginBottom: 14,
  },

  date: {
    fontSize: 13,
    color: "#94A3B8",
    textAlign: "left",
    marginBottom: 20,
  },

  messageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  message: {
    fontSize: 16,
    lineHeight: 30,
    color: "#334155",
    textAlign: "left",
  },
});
