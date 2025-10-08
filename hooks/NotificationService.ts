import { SimpleNotificationService } from "@/hooks/SimpleNotificationService";

export class NotificationService {
  // Send message notification to recipient
  static async sendMessageNotification(
    recipientUserId: string,
    senderName: string,
    message: string
  ): Promise<boolean> {
    try {
      return await SimpleNotificationService.sendMessageNotification(
        recipientUserId,
        senderName,
        message
      );
    } catch {
      return false;
    }
  }

  // Send property notification
  static async sendPropertyNotification(
    recipientUserId: string,
    title: string,
    body: string,
    propertyId?: string
  ): Promise<boolean> {
    try {
      return await SimpleNotificationService.sendPropertyNotification(
        recipientUserId,
        title,
        body,
        propertyId
      );
    } catch {
      return false;
    }
  }

  // Send general notification
  static async sendGeneralNotification(
    recipientUserId: string,
    title: string,
    body: string,
    type: string = "general"
  ): Promise<boolean> {
    try {
      return await SimpleNotificationService.sendNotification({
        recipientUserId,
        title,
        body,
        data: {
          type,
          timestamp: Date.now().toString(),
        },
      });
    } catch {
      return false;
    }
  }
}
