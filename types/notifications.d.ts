interface NotificationPayload {
  title: string;
  body: string;
  data?: Record<string, string>;
}

interface SimpleNotificationRequest {
  recipientUserId: string;
  title: string;
  body: string;
  data?: Record<string, string>;
}

interface NotificationData {
  id: string;
  recipientUserId: string;
  title: string;
  body: string;
  data: Record<string, string>;
  createdAt: any;
  type: string;
  read?: boolean;
}

interface NotificationItem {
  id: string;
  type: "property" | "message";
  title: string;
  message: string;
  timestamp: string;
  profileImage?: string;
  isRead: boolean;
  data?: Record<string, any>;
}

interface ChatNotification {
  id: string;
  type: "message";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  data: {
    chatId: string;
    senderId: string;
    senderName: string;
    senderPhoto?: string;
  };
}

interface PropertyNotification {
  id: string;
  type: "property";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  data: {
    propertyId: string;
    propertyTitle: string;
    propertyType: string;
    province: string;
    city: string;
  };
}

interface NotificationItemProps {
  notification: NotificationItem;
  onPress?: () => void;
  onOptionsPress?: () => void;
}

interface ListItemProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
  theme: "light" | "dark";
}
