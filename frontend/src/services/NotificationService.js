import api from "./api";

export const getNotifications = async () => {
  const response = await api.get("/notifications/");
  return response.data;
};

export const getNotificationById = async (notificationId) => {
  const response = await api.get(`/notifications/${notificationId}`);
  return response.data;
};

export const createNotification = async (notificationData) => {
  const response = await api.post(
    "/notifications/",
    notificationData
  );
  return response.data;
};

export const markNotificationAsRead = async (notificationId) => {
  const response = await api.put(
    `/notifications/${notificationId}/read`
  );
  return response.data;
};