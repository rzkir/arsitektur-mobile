import React from 'react'

import { Image, ScrollView, Text, View, Pressable } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import vectorImage from "@/assets/messages/vector.png"

import { useTheme } from '@/context/ThemeProvider'

import { renderStatusIcon } from '@/components/messages/chat/StatusIcon'

export const Messages = ({
    messages,
    initialLoaded,
    pressedMessageId,
    setPressedMessageId,
    deletingMessageId,
    confirmDeleteMessage,
    handleRetry,
    user,
    displayName,
    photoURL
}: MessagesProps) => {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const formatTime = (timestamp: number) => {
        const date = new Date(timestamp)
        return date.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        })
    }

    return (
        <ScrollView className={'flex-1'} keyboardShouldPersistTaps={'handled'} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20, flexGrow: 1, paddingTop: 12 }}>
            {initialLoaded && messages.length === 0 ? (
                <View className={'flex-1 items-center justify-center mt-20'}>
                    <View className={'h-24 w-24 rounded-full overflow-hidden mb-6 border-4 border-white/30 dark:border-gray-600/30 shadow-xl'}>
                        <Image source={photoURL ? { uri: photoURL } as any : vectorImage} className={'h-full w-full'} resizeMode='cover' />
                    </View>
                    <View className={'bg-white/10 dark:bg-black/10 backdrop-blur-sm rounded-2xl p-6 mx-4 border border-white/20 dark:border-gray-700/30'}>
                        <Text className={'text-center text-primary font-medium text-base mb-2'}>
                            💬 Mulai percakapan dengan {displayName}
                        </Text>
                        <Text className={'text-center text-secondary text-sm opacity-75'}>
                            Hati-hati membuka tautan eksternal. Jangan pernah bagikan kunci pribadi Anda. 🔒
                        </Text>
                    </View>
                </View>
            ) : (
                messages.map(m => {
                    const isMine = m.senderId === user?.uid

                    return (
                        <View key={m.id} className={isMine ? 'flex-row justify-end mt-3' : 'flex-row mt-3'}>
                            {!isMine && (
                                <View className="mr-3 self-end">
                                    <View className="h-9 w-9 rounded-full overflow-hidden border-2 border-white/30 dark:border-gray-600/30 shadow-md">
                                        {m.photoURL ? (
                                            <Image source={{ uri: m.photoURL }} className="h-full w-full" resizeMode="cover" />
                                        ) : (
                                            <View className="h-full w-full items-center justify-center bg-white/20 dark:bg-black/20">
                                                <Ionicons name="person" size={18} color={isDark ? "#ffffff" : "#6b7280"} />
                                            </View>
                                        )}
                                    </View>
                                </View>
                            )}
                            <View className={isMine ? 'max-w-[80%] flex-shrink' : 'max-w-[80%] flex-shrink'}>
                                {isMine ? (
                                    <Pressable
                                        onLongPress={() => m.status === 'success' && confirmDeleteMessage(m.id)}
                                        onPressIn={() => setPressedMessageId(m.id)}
                                        onPressOut={() => setPressedMessageId(null)}
                                        disabled={m.status !== 'success' || deletingMessageId === m.id}
                                    >
                                        {({ pressed }) => (
                                            <View className={`px-4 py-3 rounded-3xl rounded-tr-lg shadow-lg ${deletingMessageId === m.id
                                                ? 'bg-red-500 opacity-60'
                                                : pressed || pressedMessageId === m.id
                                                    ? 'bg-accent-blue-500 opacity-80'
                                                    : 'bg-accent-blue-600'
                                                }`}>
                                                {deletingMessageId === m.id ? (
                                                    <View className="flex-row items-center">
                                                        <Ionicons name="hourglass" size={16} color="#ffffff" />
                                                        <Text className="text-white font-medium ml-2">Menghapus...</Text>
                                                    </View>
                                                ) : (
                                                    <Text className="text-white font-medium">{m.text}</Text>
                                                )}
                                            </View>
                                        )}
                                    </Pressable>
                                ) : (
                                    <View className={isMine
                                        ? 'bg-accent-blue-600 px-4 py-3 rounded-3xl rounded-tr-lg shadow-lg'
                                        : 'bg-white/20 dark:bg-black/20 backdrop-blur-sm px-4 py-3 rounded-3xl rounded-tl-lg border border-white/30 dark:border-gray-600/30 shadow-md'
                                    }>
                                        {!isMine && m.displayName && (
                                            <Text className="text-xs text-accent-blue-600 dark:text-accent-blue-400 font-medium mb-2">{m.displayName}</Text>
                                        )}
                                        <Text className={isMine ? 'text-white font-medium' : 'text-primary font-medium'}>{m.text}</Text>
                                    </View>
                                )}
                                <View className={`flex-row items-center mt-2 ${isMine ? 'justify-end' : 'justify-start'}`}>
                                    <Text className={`text-xs font-medium text-primary`}>
                                        {m.createdAt ? formatTime(m.createdAt) : ''}
                                    </Text>
                                    {isMine && (
                                        <View className="ml-2 flex-row items-center">
                                            {renderStatusIcon(m.status, isMine, m.id, m.text, m.is_read, handleRetry)}
                                        </View>
                                    )}
                                </View>
                            </View>
                        </View>
                    )
                })
            )}
        </ScrollView>
    )
}