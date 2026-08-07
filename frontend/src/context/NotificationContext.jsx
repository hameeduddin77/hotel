import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  deleteNotification,
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "../api/notificationApi";
import { useAuth } from "./AuthContext";

const NotificationContext = createContext(null);

const DEMO_NOTIFICATIONS = [
  {
    _id: "n1",
    title: "Booking confirmed",
    message: "Your stay at Hunza Valley Lodge is confirmed for 12 Aug.",
    type: "booking",
    isRead: false,
    createdAt: new Date().toISOString(),
  },
  {
    _id: "n2",
    title: "Price drop",
    message: "Lahore Heritage House is 15% cheaper this weekend.",
    type: "offer",
    isRead: false,
    createdAt: new Date(Date.now() - 3600_000 * 20).toISOString(),
  },
  {
    _id: "n3",
    title: "Welcome to StayPK",
    message: "Complete your profile to get personalised hotel picks.",
    type: "system",
    isRead: true,
    createdAt: new Date(Date.now() - 86400_000 * 3).toISOString(),
  },
];

export function NotificationProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await getNotifications();
      const list = data.notifications || data.data || data || [];
      setItems(Array.isArray(list) ? list : []);
    } catch (err) {
      if (!err.status) setItems(DEMO_NOTIFICATIONS);
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const markRead = useCallback(async (id) => {
    setItems((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
    try {
      await markNotificationRead(id);
    } catch {
      /* optimistic UI already applied */
    }
  }, []);

  const markAllRead = useCallback(async () => {
    setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
    try {
      await markAllNotificationsRead();
    } catch {
      /* optimistic UI already applied */
    }
  }, []);

  const remove = useCallback(async (id) => {
    setItems((prev) => prev.filter((n) => n._id !== id));
    try {
      await deleteNotification(id);
    } catch {
      /* optimistic UI already applied */
    }
  }, []);

  const unreadCount = items.filter((n) => !n.isRead).length;

  const value = useMemo(
    () => ({ items, unreadCount, loading, error, refresh, markRead, markAllRead, remove }),
    [items, unreadCount, loading, error, refresh, markRead, markAllRead, remove]
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used inside <NotificationProvider>");
  return ctx;
};
