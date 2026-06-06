import {
    deleteData,
    getData,
    postData,
    putData,
} from "./apiService";

// =========================
// Get User Notifications
// =========================
export async function getUserNotifications(
  userId: string,
  userType: string
) {
  return await getData(
    `Notification?userId=${userId}&userType=${userType}`
  );
}

// =========================
// Create Notification
// =========================
export async function createNotification(
  userId: string,
  userType: string,
  title: string,
  message: string
) {
  return await postData("Notification", {
    userId,
    userType,
    title,
    message,
  });
}

// =========================
// Mark Notification As Read
// =========================
export async function markNotificationAsRead(
  notificationId: number
) {
  return await putData(
    `Notification/${notificationId}/read`,
    {}
  );
}

// =========================
// Mark All As Read
// =========================
export async function markAllNotificationsAsRead(
  userId: string,
  userType: string
) {
  return await putData(
    `Notification/read-all?userId=${userId}&userType=${userType}`,
    {}
  );
}

// =========================
// Delete Notification
// =========================
export async function deleteNotification(
  notificationId: number
) {
  return await deleteData(
    `Notification/${notificationId}`
  );
}