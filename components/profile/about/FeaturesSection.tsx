import React from 'react'

import { View, Text } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useTheme } from '@/context/ThemeProvider'

import { appFeatures } from '@/components/profile/about/data/AboutData'

export default function FeaturesSection() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    // Theme-aware colors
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
                Fitur Unggulan
            </Text>
            <View className="flex-row flex-wrap justify-between">
                {appFeatures.map((feature, index) => (
                    <View
                        key={feature.id}
                        className="w-[48%] mb-4 p-4 rounded-2xl border"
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
                        <View
                            className="w-10 h-10 rounded-2xl items-center justify-center mb-3"
                            style={{ backgroundColor: `${feature.color}15` }}
                        >
                            <Ionicons
                                name={feature.icon as keyof typeof Ionicons.glyphMap}
                                size={20}
                                color={feature.color}
                            />
                        </View>
                        <Text className="text-sm font-semibold text-primary mb-2">
                            {feature.title}
                        </Text>
                        <Text className="text-xs text-secondary leading-4">
                            {feature.description}
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    )
}