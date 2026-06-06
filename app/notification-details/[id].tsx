import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import BackButton from "../../components/BackButton";
import {
  getUserNotifications,
  markNotificationAsRead,
} from "../../services/notifications";

export default function NotificationDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [notification, setNotification] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const userId = "1";
  const userType = "Patient";

  useEffect(() => {
    const loadNotification = async () => {
      try {
        const data = await getUserNotifications(userId, userType);

        const found = data.find(
          (item: any) => String(item.notificationId) === String(id),
        );

        setNotification(found);

        if (found && !found.isRead) {
          await markNotificationAsRead(found.notificationId);
        }
      } catch (error) {
        console.log("❌ NOTIFICATION DETAILS ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    loadNotification();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!notification) {
    return (
      <View style={styles.center}>
        <Text>❌ Notification not found</Text>
      </View>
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
          {new Date(notification.createdAt).toLocaleString()}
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
    backgroundColor: "#F8FAFC",
  },

  content: {
    padding: 20,
  },

  badge: {
    alignSelf: "flex-end",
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
    textAlign: "right",
    lineHeight: 42,
    marginBottom: 14,
  },

  date: {
    fontSize: 13,
    color: "#94A3B8",
    textAlign: "right",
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
    textAlign: "right",
  },
});
