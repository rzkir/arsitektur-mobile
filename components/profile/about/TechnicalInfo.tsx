import React from 'react'

import { View, Text } from 'react-native'

import { useTheme } from '@/context/ThemeProvider'

export default function TechnicalInfo() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const getThemeColor = (colorKey: string) => {
        const colors = {
            primary: isDark ? '#ffffff' : '#111827',
            secondary: isDark ? '#a1a1aa' : '#6b7280',
            card: isDark ? '#1f2937' : '#ffffff',
            border: isDark ? '#374151' : '#e5e7eb',
        }
        return colors[colorKey as keyof typeof colors] || colors.primary
    }

    return (
        <View className="px-4 mb-6">
            <Text className="text-xl font-bold text-primary mb-4">
                Informasi Teknis
            </Text>
            <View
                className="p-5 rounded-2xl border"
                style={{
                    backgroundColor: getThemeColor('card'),
                    borderColor: getThemeColor('border'),
                    shadowColor: isDark ? '#000' : '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: isDark ? 0.3 : 0.05,
                    shadowRadius: 4,
                    elevation: 2,
                }}
            >
                <View className="flex-row justify-between items-center mb-3">
                    <Text className="text-sm text-secondary">Version</Text>
                    <Text className="text-sm font-medium text-primary">1.0.0</Text>
                </View>
                <View className="flex-row justify-between items-center mb-3">
                    <Text className="text-sm text-secondary">Build</Text>
                    <Text className="text-sm font-medium text-primary">2025.10.02</Text>
                </View>
                <View className="flex-row justify-between items-center mb-3">
                    <Text className="text-sm text-secondary">Platform</Text>
                    <Text className="text-sm font-medium text-primary">React Native & Expo</Text>
                </View>
                <View className="flex-row justify-between items-center">
                    <Text className="text-sm text-secondary">License</Text>
                    <Text className="text-sm font-medium text-primary">MIT License</Text>
                </View>
            </View>
        </View>
    )
}