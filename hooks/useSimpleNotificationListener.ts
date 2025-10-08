import { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";

import { realtimeDb } from "@/config/firebase/Firebase";

import {
  ref,
  onValue,
  off,
  query,
  orderByChild,
  limitToLast,
} from "firebase/database";

import * as Notifications from "expo-notifications";

interface NotificationData {
  id: string;
  recipientUserId: string;
  title: string;
  body: string;
  data: Record<string, string>;
  createdAt: any;
  read: boolean;
  type: string;
}

export const useSimpleNotificationListener = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      return;
    }

    setIsListening(true);

    try {
      // Query notifications for current user from Realtime Database
      const notificationsRef = ref(
        realtimeDb,
        `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_NOTIFICATIONS as string}/${user.uid}`
      );
      const q = query(
        notificationsRef,
        orderByChild("createdAt"),
        limitToLast(50)
      );

      const unsubscribe = onValue(
        q,
        async (snapshot) => {
          const newNotifications: NotificationData[] = [];

          if (snapshot.exists()) {
            snapshot.forEach((childSnapshot) => {
              const data = childSnapshot.val();
              newNotifications.push({
                id: childSnapshot.key || "",
                ...data,
              } as NotificationData);
            });
          }

          setNotifications(newNotifications);

          // Show local notifications for new unread notifications
          for (const notification of newNotifications) {
            if (!notification.read) {
              await showLocalNotification(notification);
            }
          }
        },
        (error) => {
          // Handle error silently
        }
      );

      return () => {
        off(notificationsRef, "value", unsubscribe);
        setIsListening(false);
      };
    } catch {
      setIsListening(false);
    }
  }, [user?.uid]);

  const showLocalNotification = async (notification: NotificationData) => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: notification.title,
          body: notification.body,
          sound: "default",
          priority: Notifications.AndroidNotificationPriority.MAX,
          data: notification.data,
        },
        trigger: null,
      });
    } catch {
      // Handle error silently
    }
  };

  return {
    notifications,
    isListening,
  };
};
