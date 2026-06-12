import API_BASE_URL from "./apiService";

type UserType = "Doctor" | "Patient" | "Admin";

type NotificationItem = {
  notificationId: number;
  userId: string;
  userType: UserType;
  title: string;
  message: string;
  notificationType?: string;
  isRead: boolean;
  createdAt: string;
};

export async function getUserNotifications(
  userId: string,
  userType: UserType,
): Promise<NotificationItem[]> {
  const response = await fetch(
    `${API_BASE_URL}/Notification?userId=${userId}&userType=${userType}`,
    {
      headers: {
        "ngrok-skip-browser-warning": "true",
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to load notifications");
  }

  return await response.json();
}

export async function markNotificationAsRead(
  notificationId: number,
): Promise<boolean> {
  const response = await fetch(
    `${API_BASE_URL}/Notification/${notificationId}/read`,
    {
      method: "PUT",
      headers: {
        "ngrok-skip-browser-warning": "true",
      },
    },
  );

  return response.ok;
}

export async function markAllNotificationsAsRead(
  userId: string,
  userType: UserType,
): Promise<boolean> {
  const response = await fetch(
    `${API_BASE_URL}/Notification/read-all?userId=${userId}&userType=${userType}`,
    {
      method: "PUT",
      headers: {
        "ngrok-skip-browser-warning": "true",
      },
    },
  );

  return response.ok;
}

export async function deleteNotification(
  notificationId: number,
): Promise<boolean> {
  const response = await fetch(
    `${API_BASE_URL}/Notification/${notificationId}`,
    {
      method: "DELETE",
      headers: {
        "ngrok-skip-browser-warning": "true",
      },
    },
  );

  return response.ok;
}
