import React from 'react'

import { View, Text, TouchableOpacity, Alert, Linking } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useTheme } from '@/context/ThemeProvider'

export default function SocialMediaItem({ item }: SocialMediaItemProps) {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const getThemeColor = (colorKey: string) => {
        const colors = {
            primary: isDark ? '#ffffff' : '#111827',
            secondary: isDark ? '#a1a1aa' : '#a1a1aa',
            tertiary: isDark ? '#71717a' : '#71717a',
            'accent-blue-500': isDark ? '#3b82f6' : '#3b82f6',
        }
        return colors[colorKey as keyof typeof colors] || colors.primary
    }

    const handleSocialMediaPress = (item: SocialMediaItem) => {
        Linking.openURL(item.url).catch(() => {
            Alert.alert('Error', 'Unable to open link')
        })
    }

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => handleSocialMediaPress(item)}
            className="mb-4 p-5 rounded-2xl bg-card shadow-sm border border-card-border/50"
            style={{
                shadowColor: isDark ? '#000' : '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: isDark ? 0.3 : 0.1,
                shadowRadius: 8,
                elevation: 3,
            }}
        >
            <View className="flex-row items-center">
                <View className="relative">
                    <View
                        className="w-14 h-14 rounded-2xl items-center justify-center mr-4"
                        style={{ backgroundColor: `${item.color}15` }}
                    >
                        <Ionicons
                            name={item.icon as keyof typeof Ionicons.glyphMap}
                            size={28}
                            color={item.color}
                        />
                    </View>
                    <View
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full items-center justify-center"
                        style={{ backgroundColor: item.color }}
                    >
                        <View className="w-2 h-2 rounded-full bg-white" />
                    </View>
                </View>

                <View className="flex-1">
                    <View className="flex-row items-center justify-between mb-1">
                        <Text className={`ml-2 text-lg font-bold text-white`}>
                            {item.name}
                        </Text>

                        <View className="w-8 h-8 rounded-full bg-accent-blue-500/10 items-center justify-center">
                            <Ionicons
                                name="chevron-forward"
                                size={16}
                                color={getThemeColor('accent-blue-500')}
                            />
                        </View>
                    </View>
                    <Text className="text-sm font-semibold mb-2" style={{ color: item.color }}>
                        {item.username}
                    </Text>
                    <Text className="text-xs text-secondary leading-4">
                        {item.description}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}