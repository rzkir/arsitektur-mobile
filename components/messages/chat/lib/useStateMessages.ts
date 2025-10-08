import { useCallback, useEffect, useMemo, useState } from "react";

import { Alert } from "react-native";

import { useLocalSearchParams } from "expo-router";

import { realtimeDb } from "@/config/firebase/Firebase";

import {
  onValue,
  off,
  push,
  ref as rtdbRef,
  serverTimestamp,
  set as rtdbSet,
  query,
  limitToLast,
  orderByChild,
  update as rtdbUpdate,
  equalTo,
  remove as rtdbRemove,
} from "firebase/database";

import { useAuth } from "@/context/AuthContext";

import Toast from "react-native-toast-message";

import { useMessageNotifications } from "@/components/messages/chat/lib/useMessageNotifications";

export const useStateMessages = () => {
  const params = useLocalSearchParams();
  const targetUid = useMemo(() => String(params.uid), [params]);
  const displayName = useMemo(() => String(params.displayName), [params]);
  const photoURL = useMemo(
    () => (params.photoURL ? String(params.photoURL) : ""),
    [params]
  );

  const { user } = useAuth();
  const { sendNotificationToUser } = useMessageNotifications();

  // State variables
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [initialLoaded, setInitialLoaded] = useState(false);
  const [sending, setSending] = useState(false);
  const [deletingMessageId, setDeletingMessageId] = useState<string | null>(
    null
  );
  const [pressedMessageId, setPressedMessageId] = useState<string | null>(null);

  const chatId = useMemo(() => {
    const currentUid = user?.uid ?? "";
    const pair = [currentUid, targetUid].filter(Boolean).sort().join("_");
    return pair || "unknown";
  }, [user?.uid, targetUid]);

  // Load messages from Firebase
  useEffect(() => {
    if (!user?.uid || !targetUid) return;
    const baseRef = rtdbRef(
      realtimeDb,
      `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${chatId}/messages`
    );
    const q = query(baseRef, orderByChild("createdAt"), limitToLast(100));
    const unsubscribe = onValue(q, (snap) => {
      const val = snap.val() as Record<string, any> | null;
      if (!val) {
        setMessages([]);
        setInitialLoaded(true);
        return;
      }
      const sorted = Object.entries(val)
        .map(([id, v]) => ({ id, ...(v as any) }))
        .sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0));
      setMessages(sorted);
      setInitialLoaded(true);
    });
    return () => {
      off(q);
      unsubscribe();
    };
  }, [chatId, user?.uid, targetUid]);

  // Set participants in chat
  useEffect(() => {
    if (!user?.uid || !targetUid || !chatId || chatId === "unknown") return;
    const p1 = rtdbRef(
      realtimeDb,
      `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${chatId}/participants/${user.uid}`
    );
    const p2 = rtdbRef(
      realtimeDb,
      `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${chatId}/participants/${targetUid}`
    );
    rtdbSet(p1, true).catch(() => {});
    rtdbSet(p2, true).catch(() => {});
  }, [chatId, user?.uid, targetUid]);

  // Mark messages as read when user opens the chat
  useEffect(() => {
    if (!user?.uid || !targetUid || !chatId || chatId === "unknown") return;

    const markAsRead = async () => {
      try {
        // Update all unread messages from the other user to read
        const messagesRef = rtdbRef(
          realtimeDb,
          `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${chatId}/messages`
        );
        const messagesQuery = query(
          messagesRef,
          orderByChild("senderId"),
          equalTo(targetUid)
        );

        onValue(messagesQuery, (snapshot) => {
          const messagesData = snapshot.val();
          if (messagesData) {
            const updates: any = {};
            Object.keys(messagesData).forEach((key) => {
              if (
                messagesData[key].senderId === targetUid &&
                !messagesData[key].is_read
              ) {
                updates[`${key}/is_read`] = true;
              }
            });
            if (Object.keys(updates).length > 0) {
              rtdbUpdate(
                rtdbRef(
                  realtimeDb,
                  `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${chatId}/messages`
                ),
                updates
              );
            }
          }
        });
      } catch {
        // Handle error silently
      }
    };

    markAsRead();
  }, [chatId, user?.uid, targetUid]);

  // Send message handler
  const handleSend = useCallback(async () => {
    const text = message.trim();
    if (!text || !user?.uid || !chatId || chatId === "unknown" || sending)
      return;

    setSending(true);
    setMessage(""); // Clear message immediately to prevent double sending

    // Create temporary message with sending status
    const tempMessageId = `temp_${Date.now()}`;
    const tempMessage = {
      id: tempMessageId,
      text,
      senderId: user.uid,
      createdAt: Date.now(),
      status: "sending" as MessageStatus,
      photoURL: user.photoURL || "",
      displayName: user.displayName || "User",
      is_read: false,
    };

    // Add temporary message to local state
    setMessages((prev) => [...prev, tempMessage]);

    try {
      // Update chat metadata first
      await rtdbUpdate(
        rtdbRef(
          realtimeDb,
          `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${chatId}`
        ),
        {
          [`participants/${user.uid}`]: true,
          [`participants/${targetUid}`]: true,
          [`meta/lastUpdatedAt`]: serverTimestamp(),
        }
      );

      // Send the message
      const baseRef = rtdbRef(
        realtimeDb,
        `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${chatId}/messages`
      );
      const msgRef = push(baseRef);

      await rtdbSet(msgRef, {
        text,
        senderId: user.uid,
        createdAt: serverTimestamp(),
        status: "success" as MessageStatus,
        photoURL: user.photoURL || "",
        displayName: user.displayName || "User",
        is_read: false,
      });

      // Send notification to target user
      await sendNotificationToUser(targetUid, text, user.displayName || "User");
    } catch {
      // Update temporary message status to failed
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === tempMessageId
            ? { ...msg, status: "failed" as MessageStatus }
            : msg
        )
      );

      // Restore message if sending failed
      setMessage(text);
      Toast.show({
        type: "error",
        text1: "Gagal mengirim pesan",
        text2: "Cek koneksi internet Anda.",
      });
    } finally {
      setSending(false);
    }
  }, [
    message,
    user?.uid,
    user?.photoURL,
    user?.displayName,
    chatId,
    targetUid,
    sending,
    sendNotificationToUser,
  ]);

  // Retry message handler
  const handleRetry = useCallback(
    async (messageId: string, text: string) => {
      if (!user?.uid || !chatId || chatId === "unknown") return;

      // Update message status to sending
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId
            ? { ...msg, status: "sending" as MessageStatus }
            : msg
        )
      );

      try {
        // Update chat metadata first
        await rtdbUpdate(
          rtdbRef(
            realtimeDb,
            `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${chatId}`
          ),
          {
            [`participants/${user.uid}`]: true,
            [`participants/${targetUid}`]: true,
            [`meta/lastUpdatedAt`]: serverTimestamp(),
          }
        );

        // Send the message
        const baseRef = rtdbRef(
          realtimeDb,
          `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${chatId}/messages`
        );
        const msgRef = push(baseRef);

        await rtdbSet(msgRef, {
          text,
          senderId: user.uid,
          createdAt: serverTimestamp(),
          status: "success" as MessageStatus,
          photoURL: user.photoURL || "",
          displayName: user.displayName || "User",
          is_read: false,
        });

        // Remove the temporary message since it's now in the database
        setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
      } catch (e: any) {
        // Update message status to failed
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === messageId
              ? { ...msg, status: "failed" as MessageStatus }
              : msg
          )
        );

        Toast.show({
          type: "error",
          text1: "Gagal mengirim pesan",
          text2: e?.message ?? "Cek koneksi internet Anda.",
        });
      }
    },
    [user?.uid, user?.photoURL, user?.displayName, chatId, targetUid]
  );

  // Delete message handler
  const handleDeleteMessage = useCallback(
    async (messageId: string) => {
      if (!user?.uid || !chatId || chatId === "unknown" || deletingMessageId)
        return;

      setDeletingMessageId(messageId);

      try {
        // Remove message from Firebase
        const messageRef = rtdbRef(
          realtimeDb,
          `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${chatId}/messages/${messageId}`
        );
        await rtdbRemove(messageRef);

        // Remove message from local state
        setMessages((prev) => prev.filter((msg) => msg.id !== messageId));

        Toast.show({
          type: "success",
          text1: "Pesan berhasil dihapus",
          text2: "Pesan telah dihapus dari percakapan",
        });
      } catch (e: any) {
        Toast.show({
          type: "error",
          text1: "Gagal menghapus pesan",
          text2: e?.message ?? "Coba lagi nanti.",
        });
      } finally {
        setDeletingMessageId(null);
      }
    },
    [user?.uid, chatId, deletingMessageId]
  );

  // Confirm delete message
  const confirmDeleteMessage = useCallback(
    (messageId: string) => {
      Alert.alert(
        "Hapus Pesan",
        "Apakah Anda yakin ingin menghapus pesan ini?",
        [
          {
            text: "Batal",
            style: "cancel",
          },
          {
            text: "Hapus",
            style: "destructive",
            onPress: () => handleDeleteMessage(messageId),
          },
        ]
      );
    },
    [handleDeleteMessage]
  );

  return {
    // State
    message,
    setMessage,
    messages,
    initialLoaded,
    sending,
    deletingMessageId,
    pressedMessageId,
    setPressedMessageId,

    // Computed values
    targetUid,
    displayName,
    photoURL,
    chatId,
    user,

    // Handlers
    handleSend,
    handleRetry,
    handleDeleteMessage,
    confirmDeleteMessage,
  };
};
