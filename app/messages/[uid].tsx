import React from 'react'

import { Image, Text, TouchableOpacity, View } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { router } from 'expo-router'

import vectorImage from "@/assets/messages/vector.png"

import { useTheme } from '@/context/ThemeProvider'

import { LinearGradient } from 'expo-linear-gradient'

import { useStateMessages } from '@/components/messages/chat/lib/useStateMessages'

import { Messages } from '@/components/messages/chat/Messages'

import { InputBar } from '@/components/messages/chat/InputBar'

export default function MessageUID() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const {
        message,
        setMessage,
        messages,
        initialLoaded,
        sending,
        deletingMessageId,
        pressedMessageId,
        setPressedMessageId,
        displayName,
        photoURL,
        handleSend,
        handleRetry,
        confirmDeleteMessage,
        user
    } = useStateMessages()

    const gradientColors = isDark
        ? ['#0f172a', '#1e293b', '#334155']
        : ['#f1f5f9', '#e2e8f0', '#cbd5e1'];

    return (
        <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
        >
            {/* Header */}
            <View className={'px-4 py-6 flex-row items-center justify-between bg-white/10 dark:bg-black/10 backdrop-blur-sm border-b border-white/20 dark:border-gray-700/30'}>
                <TouchableOpacity
                    onPress={() => router.back()}
                    className={'h-10 w-10 rounded-full items-center justify-center bg-white/20 dark:bg-black/20 backdrop-blur-sm border border-white/30 dark:border-gray-600/30'}
                >
                    <Ionicons name="chevron-back" size={22} color={isDark ? "#ffffff" : "#374151"} />
                </TouchableOpacity>
                <View className={'flex-1 px-3 items-center'}>
                    <Text className={'text-primary font-bold text-lg text-center'} numberOfLines={1}>{displayName}</Text>
                </View>
                <View className={'flex-row items-center gap-3'}>
                    <View className={'h-10 w-10 rounded-full overflow-hidden border-2 border-white/30 dark:border-gray-600/30 shadow-lg'}>
                        <Image source={photoURL ? { uri: photoURL } as any : vectorImage} className={'h-full w-full'} resizeMode='cover' />
                    </View>
                </View>
            </View>

            {/* Messages */}
            <Messages
                messages={messages}
                initialLoaded={initialLoaded}
                pressedMessageId={pressedMessageId}
                setPressedMessageId={setPressedMessageId}
                deletingMessageId={deletingMessageId}
                confirmDeleteMessage={confirmDeleteMessage}
                handleRetry={handleRetry}
                user={user}
                displayName={displayName}
                photoURL={photoURL}
            />

            {/* Input bar */}
            <InputBar
                message={message}
                setMessage={setMessage}
                sending={sending}
                handleSend={handleSend}
            />
        </LinearGradient>
    )
}