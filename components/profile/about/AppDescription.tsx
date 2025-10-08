import React from 'react'

import { View, Text } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useTheme } from '@/context/ThemeProvider'

export default function AppDescription() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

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
        <View className="px-4 -mt-4 mb-6">
            <View
                className="p-6 rounded-2xl border"
                style={{
                    backgroundColor: getThemeColor('card'),
                    borderColor: getThemeColor('border'),
                    shadowColor: isDark ? '#000' : '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: isDark ? 0.3 : 0.05,
                    shadowRadius: 8,
                    elevation: 3,
                }}
            >
                <View className="flex-row items-center mb-4">
                    <View className="w-8 h-8 rounded-full bg-accent-blue-500/20 items-center justify-center mr-3">
                        <Ionicons name="bulb" size={16} color={getThemeColor('accent-blue-500')} />
                    </View>
                    <Text className="text-lg font-bold text-primary">
                        Visi & Misi
                    </Text>
                </View>
                <Text className="text-sm text-secondary leading-6">
                    Kami berkomitmen untuk menghadirkan solusi teknologi yang inovatif dan mudah digunakan.
                    Aplikasi ini dikembangkan dengan fokus pada pengalaman pengguna yang optimal,
                    keamanan data yang terjamin, dan performa yang handal untuk mendukung aktivitas digital Anda.
                </Text>
            </View>
        </View>
    )
}