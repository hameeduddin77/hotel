import axiosClient from "./axiosClient";

export const getNotifications = () =>
  axiosClient.get("/notifications").then((r) => r.data || []);

export const markNotificationRead = (id) =>
  axiosClient.patch(`/notifications/${id}/read`).then((r) => r.data);

export const markAllNotificationsRead = () =>
  axiosClient.patch("/notifications/read-all").then((r) => r.data);

export const deleteNotification = (id) =>
  axiosClient.delete(`/notifications/${id}`).then((r) => r.data);

export const clearNotifications = () =>
  axiosClient.delete("/notifications").then((r) => r.data);
