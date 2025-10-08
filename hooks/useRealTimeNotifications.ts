import { useState, useEffect, useCallback } from "react";

import { useAuth } from "@/context/AuthContext";

import { realtimeDb } from "@/config/firebase/Firebase";

import { fetchProperties } from "@/config/lib/FetchProperties";

import { onValue, off, ref as rtdbRef } from "firebase/database";

type RealTimeNotification = ChatNotification | PropertyNotification;

export const useRealTimeNotifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<RealTimeNotification[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [readNotifications, setReadNotifications] = useState<Set<string>>(
    new Set()
  );

  const formatTimestamp = useCallback((timestamp: number): string => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInMinutes = Math.floor(
      (now.getTime() - notificationTime.getTime()) / (1000 * 60)
    );

    if (diffInMinutes < 60) {
      return `${diffInMinutes}m`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d`;
    }
  }, []);

  // Fetch recent chat messages
  const fetchChatNotifications = useCallback(async (): Promise<
    ChatNotification[]
  > => {
    if (!user?.uid) return [];

    return new Promise((resolve) => {
      const chatsRef = rtdbRef(
        realtimeDb,
        process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT
      );

      const unsubscribe = onValue(chatsRef, (snapshot) => {
        const chatsData = snapshot.val();
        if (!chatsData) {
          resolve([]);
          return;
        }

        const chatNotifications: ChatNotification[] = [];

        // Process all chats where user is participant
        Object.keys(chatsData).forEach((chatId) => {
          const chat = chatsData[chatId];
          const participants = chat.participants || {};

          // Check if current user is participant
          if (participants[user.uid]) {
            const otherUserId = Object.keys(participants).find(
              (id) => id !== user.uid
            );
            if (otherUserId && chat.messages) {
              const messages = Object.values(chat.messages) as any[];
              const lastMessage = messages[messages.length - 1];

              // Only show if last message is from other user and recent (last 24 hours)
              if (lastMessage && lastMessage.senderId === otherUserId) {
                const messageTime = lastMessage.createdAt || 0;
                const now = Date.now();
                const dayInMs = 24 * 60 * 60 * 1000;

                if (now - messageTime < dayInMs && !lastMessage.is_read) {
                  chatNotifications.push({
                    id: `chat_${chatId}_${lastMessage.id}`,
                    type: "message",
                    title: "New Message",
                    message: `${lastMessage.displayName || "Unknown User"} sent you a message.`,
                    timestamp: formatTimestamp(messageTime),
                    isRead: false,
                    data: {
                      chatId,
                      senderId: otherUserId,
                      senderName: lastMessage.displayName || "Unknown User",
                      senderPhoto: lastMessage.photoURL,
                    },
                  });
                }
              }
            }
          }
        });

        // Sort by timestamp (newest first)
        chatNotifications.sort((a, b) => {
          const aTime = parseInt(a.id.split("_").pop() || "0");
          const bTime = parseInt(b.id.split("_").pop() || "0");
          return bTime - aTime;
        });

        resolve(chatNotifications);
        off(chatsRef, "value", unsubscribe);
      });
    });
  }, [user?.uid, formatTimestamp]);

  // Fetch latest properties
  const fetchPropertyNotifications = useCallback(async (): Promise<
    PropertyNotification[]
  > => {
    try {
      const response = await fetchProperties(1); // Get first page (latest properties)
      const properties = response.data || [];

      // Get properties from last 24 hours
      const now = Date.now();
      const dayInMs = 24 * 60 * 60 * 1000;

      const recentProperties = properties.filter((property) => {
        const propertyTime = new Date(property.createdAt || 0).getTime();
        return now - propertyTime < dayInMs;
      });

      return recentProperties.map((property) => ({
        id: `property_${property.id}`,
        type: "property" as const,
        title: "New Property Posted",
        message: `New ${property.type || "property"} in ${property.city}, ${property.province}.`,
        timestamp: formatTimestamp(new Date(property.createdAt || 0).getTime()),
        isRead: false,
        data: {
          propertyId: property.id,
          propertyTitle: property.title,
          propertyType: property.type || "property",
          province: property.province,
          city: property.city,
        },
      }));
    } catch (error) {
      console.error("Error fetching property notifications:", error);
      return [];
    }
  }, [formatTimestamp]);

  // Fetch all notifications
  const fetchAllNotifications = useCallback(async () => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const [chatNotifications, propertyNotifications] = await Promise.all([
        fetchChatNotifications(),
        fetchPropertyNotifications(),
      ]);

      const allNotifications = [...chatNotifications, ...propertyNotifications];

      // Filter out read notifications
      const unreadNotifications = allNotifications.filter(
        (notification) => !readNotifications.has(notification.id)
      );

      // Sort by timestamp (newest first)
      unreadNotifications.sort((a, b) => {
        // For chat notifications, use a higher priority (newer)
        // For property notifications, use a lower priority (older)
        const aTime =
          a.type === "message" ? Date.now() - 1000 : Date.now() - 2000;
        const bTime =
          b.type === "message" ? Date.now() - 1000 : Date.now() - 2000;
        return bTime - aTime;
      });

      setNotifications(unreadNotifications);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch notifications"
      );
    } finally {
      setLoading(false);
    }
  }, [
    user?.uid,
    fetchChatNotifications,
    fetchPropertyNotifications,
    readNotifications,
  ]);

  // Load notifications on mount and when user changes
  useEffect(() => {
    fetchAllNotifications();
  }, [fetchAllNotifications]);

  // Mark notification as read
  const markAsRead = useCallback((notificationId: string) => {
    setReadNotifications((prev) => new Set([...prev, notificationId]));
  }, []);

  // Refresh notifications
  const refreshNotifications = useCallback(() => {
    fetchAllNotifications();
  }, [fetchAllNotifications]);

  return {
    notifications,
    loading,
    error,
    refreshNotifications,
    markAsRead,
  };
};
