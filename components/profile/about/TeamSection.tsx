import React from 'react'

import { View, Text } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useTheme } from '@/context/ThemeProvider'

import { teamMembers } from '@/components/profile/about/data/AboutData'

export default function TeamSection() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    // Theme-aware colors
    const getThemeColor = (colorKey: string) => {
        const colors = {
            primary: isDark ? '#ffffff' : '#111827',
            secondary: isDark ? '#a1a1aa' : '#6b7280',
            'accent-blue-500': isDark ? '#3b82f6' : '#3b82f6',
            card: isDark ? '#1f2937' : '#ffffff',
            border: isDark ? '#374151' : '#e5e7eb',
        }
        return colors[colorKey as keyof typeof colors] || colors.primary
    }

    return (
        <View className="px-4 mb-6">
            <Text className="text-xl font-bold text-primary mb-4">
                Tim Pengembang
            </Text>
            {teamMembers.map((member) => (
                <View
                    key={member.id}
                    className="mb-4 p-5 rounded-2xl border"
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
                    <View className="flex-row items-center">
                        <View className="w-12 h-12 rounded-2xl bg-accent-blue-500/20 items-center justify-center mr-4">
                            <Ionicons
                                name={member.icon as keyof typeof Ionicons.glyphMap}
                                size={24}
                                color={getThemeColor('accent-blue-500')}
                            />
                        </View>
                        <View className="flex-1">
                            <Text className="text-base font-bold text-primary mb-1">
                                {member.name}
                            </Text>
                            <Text className="text-sm font-medium mb-2" style={{ color: getThemeColor('accent-blue-500') }}>
                                {member.role}
                            </Text>
                            <Text className="text-xs text-secondary leading-4">
                                {member.description}
                            </Text>
                        </View>
                    </View>
                </View>
            ))}
        </View>
    )
}