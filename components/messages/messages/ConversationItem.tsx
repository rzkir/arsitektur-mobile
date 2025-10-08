import React from 'react'

import { Image, Text, View, Alert, Pressable } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { router } from 'expo-router'

import { MotiView } from 'moti'

export const ConversationItem: React.FC<ConversationItemProps> = ({ conversation, onDelete, isDeleting = false }) => {
    const handlePress = () => {
        router.push({
            pathname: '/messages/[uid]',
            params: {
                uid: conversation.otherUserId,
                displayName: conversation.name,
                phoneNumber: '',
                photoURL: conversation.avatarUrl
            }
        })
    }

    const handleLongPress = () => {
        if (!onDelete || isDeleting) return

        Alert.alert(
            'Hapus Percakapan',
            `Apakah Anda yakin ingin menghapus percakapan dengan ${conversation.name}?`,
            [
                {
                    text: 'Batal',
                    style: 'cancel'
                },
                {
                    text: 'Hapus',
                    style: 'destructive',
                    onPress: () => onDelete(conversation.id)
                }
            ]
        )
    }


    const renderStatusIcon = () => {
        if (!conversation.isLastMessageFromMe) return null

        switch (conversation.lastMessageStatus) {
            case 'sending':
                return <Ionicons name="time" size={16} color="#9ca3af" />
            case 'success':
                return (
                    <View className="flex-row">
                        <Ionicons
                            name="checkmark"
                            size={16}
                            color={conversation.isRead ? "#22c55e" : "#9ca3af"}
                        />
                        <Ionicons
                            name="checkmark"
                            size={16}
                            color={conversation.isRead ? "#22c55e" : "#9ca3af"}
                            style={{ marginLeft: -8 }}
                        />
                    </View>
                )
            case 'failed':
                return <Ionicons name="close" size={16} color="#ef4444" />
            default:
                return null
        }
    }

    const renderStatusText = () => {
        if (!conversation.isLastMessageFromMe) return null

        switch (conversation.lastMessageStatus) {
            case 'sending':
                return 'Sending...'
            case 'success':
                return conversation.isRead ? 'Read' : 'Delivered'
            case 'failed':
                return 'Failed to send'
            default:
                return null
        }
    }

    return (
        <Pressable
            className={'flex-row items-center py-4 mb-2'}
            onPress={handlePress}
            onLongPress={handleLongPress}
            disabled={isDeleting}
            style={({ pressed }) => [
                {
                    opacity: pressed ? 0.8 : 1,
                }
            ]}
        >
            <MotiView
                from={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 100 }}
                className={'h-16 w-16 mr-4'}
            >
                {conversation.avatarUrl ? (
                    <Image source={{ uri: conversation.avatarUrl }} className={'h-full w-full rounded-full'} resizeMode='cover' />
                ) : (
                    <View className="h-full w-full items-center justify-center bg-chip-inactive">
                        <Ionicons name="person" size={24} color="#9ca3af" />
                    </View>
                )}
            </MotiView>
            <View className={'flex-1'}>
                <MotiView
                    from={{ opacity: 0, translateX: 20 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 200 }}
                >
                    <View className="flex-row items-center justify-between mb-1">
                        <Text className={'text-primary font-bold text-base'} numberOfLines={1}>
                            {conversation.name}
                        </Text>
                        <View className="flex-row items-center">
                            <Text className={'text-tertiary text-xs font-medium mr-2'}>
                                {conversation.time}
                            </Text>
                        </View>
                    </View>
                </MotiView>
                <MotiView
                    from={{ opacity: 0, translateX: 20 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 300 }}
                >
                    <View className="flex-row items-center justify-between">
                        <View className="flex-1 mr-3">
                            <Text className={'text-secondary text-sm font-medium'} numberOfLines={1}>
                                {conversation.lastMessage}
                            </Text>
                            {renderStatusText() && (
                                <Text className="text-xs text-tertiary mt-1 font-medium">
                                    {renderStatusText()}
                                </Text>
                            )}
                        </View>
                        <View className="flex-row items-center">
                            {renderStatusIcon()}
                            {conversation.unreadCount ? (
                                <MotiView
                                    from={{ scale: 0, rotate: '180deg' }}
                                    animate={{ scale: 1, rotate: '0deg' }}
                                    transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 400 }}
                                    className={'h-6 w-6 ml-2 bg-accent-blue-600 rounded-full items-center justify-center shadow-sm'}
                                >
                                    <Text className={'text-white text-xs font-bold'}>{conversation.unreadCount}</Text>
                                </MotiView>
                            ) : null}
                        </View>
                    </View>
                </MotiView>
            </View>
        </Pressable>
    )
}
