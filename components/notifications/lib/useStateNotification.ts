import { useState, useEffect } from "react";

import { Alert } from "react-native";

import { useRouter } from "expo-router";

import { useRealTimeNotifications } from "@/hooks/useRealTimeNotifications";

export const useStateNotification = () => {
  const router = useRouter();
  const { notifications, loading, error, refreshNotifications, markAsRead } =
    useRealTimeNotifications();

  const [displayNotifications, setDisplayNotifications] = useState<
    NotificationItem[]
  >([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (notifications && notifications.length > 0) {
      const convertedNotifications: NotificationItem[] = notifications.map(
        (notification) => ({
          id: notification.id,
          type: notification.type,
          title: notification.title,
          message: notification.message,
          timestamp: notification.timestamp,
          isRead: notification.isRead,
          data: notification.data,
        })
      );

      setDisplayNotifications(convertedNotifications);
    } else {
      setDisplayNotifications([]);
    }
  }, [notifications]);

  const markNotificationAsRead = (notificationId: string) => {
    markAsRead(notificationId);
  };

  const deleteNotification = (notificationId: string) => {
    setDisplayNotifications((prev) =>
      prev.filter((notification) => notification.id !== notificationId)
    );
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshNotifications();
    setRefreshing(false);
  };

  const handleNotificationPress = (notification: NotificationItem) => {
    markAsRead(notification.id);

    switch (notification.type) {
      case "property":
        if (notification.data?.propertyId) {
          router.push(`/properties/${notification.data.propertyId}`);
        }
        break;
      case "message":
        if (notification.data?.chatId) {
          router.push(
            `/messages/${notification.data.senderId}?displayName=${notification.data.senderName}&photoURL=${notification.data.senderPhoto || ""}`
          );
        }
        break;
    }
  };

  const handleOptionsPress = (notification: NotificationItem) => {
    Alert.alert("Notification Options", "What would you like to do?", [
      {
        text: "Mark as Read",
        onPress: () => markNotificationAsRead(notification.id),
      },
      {
        text: "Delete",
        onPress: () => deleteNotification(notification.id),
        style: "destructive",
      },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  return {
    displayNotifications,
    refreshing,
    loading,
    error,
    markNotificationAsRead,
    deleteNotification,
    handleRefresh,
    markAsRead,
    handleNotificationPress,
    handleOptionsPress,
  };
};
