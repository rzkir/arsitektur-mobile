import { Ionicons } from "@expo/vector-icons"

import { ActivityIndicator, TouchableOpacity } from "react-native"

export const renderStatusIcon = (status: MessageStatus | undefined, isMine: boolean, messageId: string, messageText: string, isRead?: boolean, handleRetry?: (messageId: string, messageText: string) => void) => {
    if (!isMine || !status) return null

    switch (status) {
        case 'sending':
            return <ActivityIndicator size="small" color="rgba(255,255,255,0.7)" />
        case 'failed':
            return (
                <TouchableOpacity onPress={() => handleRetry?.(messageId, messageText)} className="bg-red-500 rounded-full p-1">
                    <Ionicons name="refresh" size={14} color="#ffffff" />
                </TouchableOpacity>
            )
        case 'success':
            if (isRead) {
                return <Ionicons name="checkmark-done" size={16} color="#22c55e" />
            } else {
                return <Ionicons name="checkmark-done" size={16} color="rgba(255,255,255,0.7)" />
            }
        default:
            return null
    }
}