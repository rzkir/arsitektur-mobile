//================= PermissionContext ==================//
interface PermissionContextType {
  cameraPermission: boolean | null;
  locationPermission: boolean | null;
  notificationPermission: boolean | null;
  allPermissionsGranted: boolean;
  requestPermissions: () => Promise<void>;
  checkPermissions: () => Promise<void>;
  loading: boolean;
  sendLocalNotification: (
    title: string,
    body: string,
    channelId?: string
  ) => Promise<void>;
  sendMessageNotification: (
    senderName: string,
    message: string
  ) => Promise<void>;
  sendPropertyNotification: (title: string, body: string) => Promise<void>;
  notifications: any[];
  isNotificationListening: boolean;
}
