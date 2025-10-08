import { NotificationService } from "@/hooks/NotificationService";

export class NotificationHelper {
  static async sendPropertyNotification(
    recipientUserId: string,
    propertyType: string,
    city: string,
    province: string,
    propertyId?: string
  ): Promise<boolean> {
    return await NotificationService.sendPropertyNotification(
      recipientUserId,
      "New Property Posted",
      `New ${propertyType} in ${city}, ${province}.`,
      propertyId
    );
  }

  static async sendMessageNotification(
    recipientUserId: string,
    senderName: string,
    message: string
  ): Promise<boolean> {
    return await NotificationService.sendMessageNotification(
      recipientUserId,
      senderName,
      message
    );
  }
}
