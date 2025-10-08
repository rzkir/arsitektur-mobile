import { useCallback } from "react";

import { useAuth } from "@/context/AuthContext";

import { NotificationService } from "@/hooks/NotificationService";

export const useMessageNotifications = () => {
  const { user } = useAuth();

  const sendNotificationToUser = useCallback(
    async (targetUserId: string, message: string, senderName?: string) => {
      try {
        if (user?.uid === targetUserId) {
          return;
        }

        const sender = senderName || user?.displayName || "Someone";

        await NotificationService.sendMessageNotification(
          targetUserId,
          sender,
          message
        );
      } catch {}
    },
    [user?.uid, user?.displayName]
  );

  return {
    sendNotificationToUser,
  };
};
