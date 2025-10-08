import React from 'react'

import { ScrollView, Text, TouchableOpacity, View, StatusBar, RefreshControl } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { router } from 'expo-router'

import { MotiView } from 'moti'

import { useAuth } from '@/context/AuthContext'

import { useConversations } from '@/components/messages/messages/lib/useConversations'

import { ConversationItem } from '@/components/messages/messages/ConversationItem'

import { EmptyState } from '@/components/messages/messages/EmptyState'

import { LoadingState } from '@/components/messages/messages/LoadingState'

import { useTheme } from '@/context/ThemeProvider'

export default function Index() {
    const { user } = useAuth()
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const { conversations, loading, refreshing, deleteConversation, deletingConversationId, refreshConversations } = useConversations()

    if (!user) {
        return (
            <View className={`flex-1 ${isDark ? 'bg-background' : 'bg-gray-50'}`}
            >
                <MotiView
                    from={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'timing', duration: 500 }}
                    className={'flex-1'}
                >
                    {/* Header */}
                    <MotiView
                        from={{ opacity: 0, translateY: -20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 600, delay: 100 }}
                        className={'px-4 py-4 flex-row items-center justify-between border-b border-card-border'}
                    >
                        <TouchableOpacity
                            onPress={() => router.back()}
                            className={'h-10 w-10 rounded-full items-center justify-center'}
                        >
                            <Ionicons name="chevron-back" size={22} color={isDark ? "#ffffff" : "#0f172a"} />
                        </TouchableOpacity>
                        <Text className={'text-xl font-bold text-primary'}>Pesan</Text>
                        <View className={'h-10 w-10'} />
                    </MotiView>

                    {/* Login Prompt */}
                    <MotiView
                        from={{ opacity: 0, translateY: 30 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 700, delay: 200 }}
                        className="flex-1 items-center justify-center px-8"
                    >
                        <MotiView
                            from={{ scale: 0, rotate: '180deg' }}
                            animate={{ scale: 1, rotate: '0deg' }}
                            transition={{ type: 'spring', delay: 400 }}
                            className="h-24 w-24 rounded-full items-center justify-center"
                        >
                            <Ionicons name="lock-closed" size={48} color={isDark ? "#ffffff" : "#0f172a"} />
                        </MotiView>

                        <MotiView
                            from={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ type: 'timing', duration: 500, delay: 600 }}
                        >
                            <Text className="text-2xl font-bold text-primary text-center">
                                Login Dibutuhkan
                            </Text>
                        </MotiView>

                        <MotiView
                            from={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ type: 'timing', duration: 500, delay: 700 }}
                        >
                            <View className={'rounded-2xl p-6 mx-4'}>
                                <Text className="text-secondary text-center leading-6 font-medium">
                                    Anda harus masuk untuk melihat pesan Anda. Silakan masuk untuk melanjutkan.
                                </Text>
                            </View>
                        </MotiView>
                        <MotiView
                            from={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', delay: 800 }}
                        >
                            <TouchableOpacity
                                onPress={() => router.push('/auth/signin')}
                                className="bg-accent-blue-600 px-8 py-3 rounded-2xl"
                            >
                                <Text className="text-white font-bold text-lg">Login</Text>
                            </TouchableOpacity>
                        </MotiView>
                    </MotiView>
                </MotiView>
            </View>
        )
    }

    return (
        <View className='flex-1'
        >
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor="transparent" translucent />
            <MotiView
                from={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'timing', duration: 500 }}
                className={'flex-1'}
            >
                {/* Header */}
                <MotiView
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 600, delay: 100 }}
                    className={'px-4 py-6 flex-row items-center justify-between mb-2 bg-card/80 backdrop-blur-md border-b border-card-border'}
                >
                    <MotiView
                        from={{ scale: 0, rotate: '-45deg' }}
                        animate={{ scale: 1, rotate: '0deg' }}
                        transition={{ type: 'spring', delay: 200 }}
                    >
                        <TouchableOpacity
                            onPress={() => router.back()}
                            className={'h-10 w-10 rounded-full items-center justify-center'}
                        >
                            <Ionicons name="arrow-back" size={22} color={isDark ? "#ffffff" : "#0f172a"} />
                        </TouchableOpacity>
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', delay: 300 }}
                        className={'flex-1 items-center'}
                    >
                        <Text className={'text-xl font-bold text-primary'}>Messages</Text>
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0, translateX: 20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ type: 'timing', duration: 500, delay: 400 }}
                    >
                        <View className={'bg-accent-blue-100 dark:bg-accent-blue-900/30 px-3 py-1 rounded-full'}>
                            <Text className={'text-xs font-semibold text-accent-blue-600 dark:text-accent-blue-400'}>
                                {conversations.filter(conv => !conv.isRead).length} {conversations.filter(conv => !conv.isRead).length === 1 ? 'pesan' : 'pesan'}
                            </Text>
                        </View>
                    </MotiView>
                </MotiView>

                {/* List */}
                <ScrollView
                    className={'flex-1'}
                    contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 96, paddingTop: 8 }}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={refreshConversations}
                            tintColor={isDark ? "#ffffff" : "#3b82f6"}
                            colors={["#3b82f6"]}
                            progressBackgroundColor={isDark ? "#1f2937" : "#ffffff"}
                            title="Memperbarui pesan..."
                            titleColor={isDark ? "#9ca3af" : "#6b7280"}
                        />
                    }
                >
                    {loading ? (
                        <LoadingState />
                    ) : conversations.length === 0 ? (
                        <EmptyState />
                    ) : (
                        conversations.map((conversation, index) => (
                            <MotiView
                                key={conversation.id}
                                from={{ opacity: 0, translateX: -50, scale: 0.9 }}
                                animate={{ opacity: 1, translateX: 0, scale: 1 }}
                                transition={{
                                    type: 'timing',
                                    duration: 500,
                                    delay: 500 + (index * 100)
                                }}
                            >
                                <ConversationItem
                                    conversation={conversation}
                                    onDelete={deleteConversation}
                                    isDeleting={deletingConversationId === conversation.id}
                                />
                            </MotiView>
                        ))
                    )}
                </ScrollView>

                <MotiView
                    from={{ scale: 0, rotate: '180deg' }}
                    animate={{ scale: 1, rotate: '0deg' }}
                    transition={{ type: 'spring', delay: 600 }}
                    style={{ position: 'absolute', right: 16, bottom: 24 }}
                >
                    <TouchableOpacity
                        accessibilityLabel="New message"
                        onPress={() => router.push('/messages/contacts')}
                        className={'h-16 w-16 rounded-full items-center justify-center bg-accent-blue-600'}
                        activeOpacity={0.9}
                    >
                        <Ionicons name="add" size={32} color="#ffffff" />
                    </TouchableOpacity>
                </MotiView>
            </MotiView>
        </View>
    )
}