import { useState, useEffect, useCallback } from 'react'

import { onValue, off, ref as rtdbRef, remove as rtdbRemove } from 'firebase/database'

import { realtimeDb } from '@/config/firebase/Firebase'

import { useAuth } from '@/context/AuthContext'

import { useUserInfo } from '@/components/messages/messages/lib/useUserInfo'

import Toast from 'react-native-toast-message'

export const useConversations = () => {
    const [conversations, setConversations] = useState<Conversation[]>([])
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)
    const [deletingConversationId, setDeletingConversationId] = useState<string | null>(null)
    const [refreshTrigger, setRefreshTrigger] = useState(0)
    const { user } = useAuth()
    const { getUserInfo } = useUserInfo()

    const formatTime = useCallback((timestamp: number) => {
        const date = new Date(timestamp)
        const now = new Date()
        const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

        if (diffInHours < 24) {
            return date.toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            })
        } else if (diffInHours < 168) { // 7 days
            return date.toLocaleDateString('id-ID', { weekday: 'short' })
        } else {
            return date.toLocaleDateString('id-ID', {
                day: '2-digit',
                month: '2-digit'
            })
        }
    }, [])

    const processChat = useCallback(async (chatId: string, chat: any, otherUserId: string): Promise<Conversation | null> => {
        const messages = chat.messages || {}
        const messageKeys = Object.keys(messages)

        if (messageKeys.length === 0) return null

        // Get last message
        const lastMessageKey = messageKeys[messageKeys.length - 1]
        const lastMessage = messages[lastMessageKey]

        // Count unread messages from other user
        let unreadCount = 0
        Object.values(messages).forEach((msg: any) => {
            if (msg.senderId === otherUserId && !msg.is_read) {
                unreadCount++
            }
        })

        // Determine if last message is from current user or other user
        const isLastMessageFromMe = lastMessage.senderId === user?.uid

        // Get other user's info from database
        const otherUserInfo = await getUserInfo(otherUserId)

        return {
            id: chatId,
            name: otherUserInfo.displayName,
            lastMessage: isLastMessageFromMe
                ? `You: ${lastMessage.text || ''}`
                : lastMessage.text || '',
            time: formatTime(lastMessage.createdAt || Date.now()),
            unreadCount: unreadCount > 0 ? unreadCount : undefined,
            avatarUrl: otherUserInfo.photoURL,
            lastMessageTime: lastMessage.createdAt,
            lastMessageStatus: lastMessage.status,
            isRead: lastMessage.is_read,
            otherUserId: otherUserId,
            isLastMessageFromMe: isLastMessageFromMe
        }
    }, [user?.uid, formatTime, getUserInfo])

    useEffect(() => {
        if (!user?.uid) {
            setLoading(false)
            return
        }

        const chatsRef = rtdbRef(realtimeDb, process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT)
        const unsubscribe = onValue(chatsRef, async (snapshot) => {
            const chatsData = snapshot.val()
            if (!chatsData) {
                setConversations([])
                setLoading(false)
                return
            }

            const userConversations: Conversation[] = []

            // Process all chats
            for (const chatId of Object.keys(chatsData)) {
                const chat = chatsData[chatId]
                const participants = chat.participants || {}

                // Check if current user is participant
                if (participants[user.uid]) {
                    const otherUserId = Object.keys(participants).find(id => id !== user.uid)
                    if (otherUserId) {
                        const conversation = await processChat(chatId, chat, otherUserId)
                        if (conversation) {
                            userConversations.push(conversation)
                        }
                    }
                }
            }

            // Sort by last message time
            userConversations.sort((a, b) => (b.lastMessageTime || 0) - (a.lastMessageTime || 0))
            setConversations(userConversations)
            setLoading(false)
        })

        return () => {
            off(chatsRef, 'value', unsubscribe)
        }
    }, [user?.uid, processChat, refreshTrigger])

    // Delete conversation handler
    const deleteConversation = useCallback(async (conversationId: string) => {
        if (!user?.uid || deletingConversationId) return

        setDeletingConversationId(conversationId)

        try {
            // Remove entire chat from Firebase
            const chatRef = rtdbRef(realtimeDb, `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_CHAT}/${conversationId}`)
            await rtdbRemove(chatRef)

            // Remove conversation from local state
            setConversations(prev => prev.filter(conv => conv.id !== conversationId))

            Toast.show({
                type: 'success',
                text1: 'Percakapan berhasil dihapus',
                text2: 'Percakapan telah dihapus dari daftar pesan'
            })

        } catch (e: any) {
            console.warn('Failed to delete conversation', e)
            Toast.show({
                type: 'error',
                text1: 'Gagal menghapus percakapan',
                text2: e?.message ?? 'Coba lagi nanti.'
            })
        } finally {
            setDeletingConversationId(null)
        }
    }, [user?.uid, deletingConversationId])

    // Refresh conversations
    const refreshConversations = useCallback(async () => {
        if (!user?.uid || refreshing) return

        setRefreshing(true)
        setLoading(true) // Show loading state during refresh

        try {
            // Trigger useEffect to reload data
            setRefreshTrigger(prev => prev + 1)

            // Wait for data to be processed
            await new Promise(resolve => setTimeout(resolve, 1000))

            Toast.show({
                type: 'success',
                text1: 'Pesan diperbarui',
                text2: 'Daftar percakapan berhasil diperbarui'
            })
        } catch (error) {
            console.warn('Failed to refresh conversations', error)
            Toast.show({
                type: 'error',
                text1: 'Gagal memperbarui',
                text2: 'Coba lagi nanti'
            })
        } finally {
            setRefreshing(false)
        }
    }, [user?.uid, refreshing])

    return {
        conversations,
        loading,
        refreshing,
        deleteConversation,
        deletingConversationId,
        refreshConversations
    }
}
