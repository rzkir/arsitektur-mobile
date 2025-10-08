export class SimpleNotificationService {
  static async sendNotification(
    request: SimpleNotificationRequest
  ): Promise<boolean> {
    try {
      const { realtimeDb } = await import("@/config/firebase/Firebase");
      const { ref, set, serverTimestamp } = await import("firebase/database");

      const notificationRef = ref(
        realtimeDb,
        `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_NOTIFICATIONS as string}/${request.recipientUserId}/${Date.now()}`
      );

      await set(notificationRef, {
        recipientUserId: request.recipientUserId,
        title: request.title,
        body: request.body,
        data: request.data || {},
        createdAt: serverTimestamp(),
        read: false,
        type: "message",
      });

      return true;
    } catch {
      return false;
    }
  }

  // Send message notification
  static async sendMessageNotification(
    recipientUserId: string,
    senderName: string,
    message: string
  ): Promise<boolean> {
    const request: SimpleNotificationRequest = {
      recipientUserId,
      title: `Pesan dari ${senderName}`,
      body: message,
      data: {
        type: "message",
        senderName,
        timestamp: Date.now().toString(),
      },
    };

    return await this.sendNotification(request);
  }

  // Send property notification
  static async sendPropertyNotification(
    recipientUserId: string,
    title: string,
    body: string,
    propertyId?: string
  ): Promise<boolean> {
    const request: SimpleNotificationRequest = {
      recipientUserId,
      title,
      body,
      data: {
        type: "property",
        propertyId: propertyId || "",
        timestamp: Date.now().toString(),
      },
    };

    return await this.sendNotification(request);
  }
}
