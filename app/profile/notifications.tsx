import React from 'react';

import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';

import { useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import { MotiView } from 'moti';

import { useTheme } from '@/context/ThemeProvider';

import { LinearGradient } from 'expo-linear-gradient';

import { useStateNotification } from '@/components/notifications/lib/useStateNotification';

import NotificationItem from '@/components/notifications/NotificationItem';

export default function NotificationsScreen() {
    const router = useRouter();
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const {
        displayNotifications,
        refreshing,
        loading,
        error,
        handleRefresh,
        handleNotificationPress,
        handleOptionsPress
    } = useStateNotification();

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff'];

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <MotiView
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 600 }}
                className={`flex-row items-center justify-between px-4 py-3 border-b ${isDark ? 'border-zinc-800' : 'border-gray-200'}`}
            >
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="p-2"
                >
                    <Ionicons
                        name="chevron-back"
                        size={24}
                        color={isDark ? '#ffffff' : '#000000'}
                    />
                </TouchableOpacity>

                <Text className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Pemberitahuan
                </Text>

                <View className="w-10" />
            </MotiView>

            {/* Notifications List */}
            <ScrollView
                className="flex-1"
                contentContainerStyle={{ paddingBottom: 24 }}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        tintColor={isDark ? '#ffffff' : '#000000'}
                    />
                }
            >
                {loading ? (
                    <MotiView
                        from={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'timing', duration: 500, delay: 200 }}
                        className="flex-1 items-center justify-center py-20"
                    >
                        <Ionicons
                            name="hourglass-outline"
                            size={64}
                            color={isDark ? '#a1a1aa' : '#6b7280'}
                        />
                        <Text className={`text-lg font-medium mt-4 ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
                            Memuat notifikasi...
                        </Text>
                    </MotiView>
                ) : error ? (
                    <MotiView
                        from={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'timing', duration: 500, delay: 200 }}
                        className="flex-1 items-center justify-center py-20"
                    >
                        <Ionicons
                            name="alert-circle-outline"
                            size={64}
                            color={isDark ? '#ef4444' : '#dc2626'}
                        />
                        <Text className={`text-lg font-medium mt-4 ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
                            Terjadi kesalahan saat memuat notifikasi
                        </Text>
                        <Text className={`text-sm mt-2 text-center px-8 ${isDark ? 'text-zinc-500' : 'text-gray-400'}`}>
                            {error}
                        </Text>
                        <TouchableOpacity
                            onPress={handleRefresh}
                            className={`mt-4 px-4 py-2 rounded-lg ${isDark ? 'bg-zinc-800' : 'bg-gray-200'}`}
                        >
                            <Text className={`${isDark ? 'text-white' : 'text-gray-900'}`}>
                                Coba Lagi
                            </Text>
                        </TouchableOpacity>
                    </MotiView>
                ) : displayNotifications.length > 0 ? (
                    displayNotifications.map((notification, index) => (
                        <MotiView
                            key={notification.id}
                            from={{ opacity: 0, translateY: 20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 500, delay: index * 100 }}
                        >
                            <NotificationItem
                                notification={notification}
                                onPress={() => handleNotificationPress(notification)}
                                onOptionsPress={() => handleOptionsPress(notification)}
                            />
                        </MotiView>
                    ))
                ) : (
                    <MotiView
                        from={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'timing', duration: 500, delay: 200 }}
                        className="flex-1 items-center justify-center py-20"
                    >
                        <Ionicons
                            name="notifications-outline"
                            size={64}
                            color={isDark ? '#a1a1aa' : '#6b7280'}
                        />
                        <Text className={`text-lg font-medium mt-4 ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
                            Belum ada notifikasi
                        </Text>
                        <Text className={`text-sm mt-2 text-center px-8 ${isDark ? 'text-zinc-500' : 'text-gray-400'}`}>
                            Anda akan melihat pemberitahuan tentang properti dan pesan baru di sini.
                        </Text>
                    </MotiView>
                )}
            </ScrollView>
        </LinearGradient>
    );
}