import React from 'react';

import { View, Text, TouchableOpacity, Image } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/context/ThemeProvider';

export default function NotificationItem({ notification, onPress, onOptionsPress }: NotificationItemProps) {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const getProfileImage = () => {
        if (notification.type === 'message' && notification.data?.senderPhoto) {
            return { uri: notification.data.senderPhoto };
        }

        if (notification.profileImage) {
            return { uri: notification.profileImage };
        }

        switch (notification.type) {
            case 'property':
                return require('@/assets/HomeScreen/img-1.jpg');
            case 'message':
                return require('@/assets/HomeScreen/img-2.jpg');
            default:
                return require('@/assets/HomeScreen/img-1.jpg');
        }
    };

    const getNotificationIcon = () => {
        switch (notification.type) {
            case 'property':
                return 'home-outline';
            case 'message':
                return 'chatbubble-outline';
            default:
                return 'notifications-outline';
        }
    };

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            className={`flex-row items-center p-4 ${isDark ? 'bg-zinc-900' : 'bg-white'} border-b ${isDark ? 'border-zinc-800' : 'border-gray-100'}`}
        >
            <View className="relative mr-3">
                <Image
                    source={getProfileImage()}
                    className="w-12 h-12 rounded-full"
                    resizeMode="cover"
                />
                <View className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full items-center justify-center ${isDark ? 'bg-zinc-800' : 'bg-white'} border-2 ${isDark ? 'border-zinc-700' : 'border-gray-200'}`}>
                    <Ionicons
                        name={getNotificationIcon() as keyof typeof Ionicons.glyphMap}
                        size={10}
                        color={isDark ? '#a1a1aa' : '#6b7280'}
                    />
                </View>
            </View>

            <View className="flex-1">
                <Text className={`${isDark ? 'text-white' : 'text-gray-900'} text-sm font-medium`} numberOfLines={2}>
                    {notification.message}
                </Text>
                <Text className={`${isDark ? 'text-zinc-400' : 'text-gray-500'} text-xs mt-1`}>
                    {notification.timestamp}
                </Text>
            </View>

            {!notification.isRead && (
                <View className="w-2 h-2 bg-blue-500 rounded-full mr-2" />
            )}

            <TouchableOpacity
                activeOpacity={0.7}
                onPress={onOptionsPress}
                className="p-2"
            >
                <Ionicons
                    name="ellipsis-vertical"
                    size={16}
                    color={isDark ? '#a1a1aa' : '#6b7280'}
                />
            </TouchableOpacity>
        </TouchableOpacity>
    );
}
