import React from 'react'

import {
    Text,
    View,
    ScrollView,
    TouchableOpacity
} from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useRouter } from 'expo-router'

import { useTheme } from '@/context/ThemeProvider'

import { LinearGradient } from 'expo-linear-gradient'

import AppDescription from '@/components/profile/about/AppDescription'

import FeaturesSection from '@/components/profile/about/FeaturesSection'

import TeamSection from '@/components/profile/about/TeamSection'

import TechnicalInfo from '@/components/profile/about/TechnicalInfo'

import ContactCTA from '@/components/profile/about/ContactCTA'

export default function AboutScreen() {
    const router = useRouter()
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    // Theme-aware colors
    const getThemeColor = (colorKey: string) => {
        const colors = {
            primary: isDark ? '#ffffff' : '#111827',
            secondary: isDark ? '#a1a1aa' : '#6b7280',
            tertiary: isDark ? '#71717a' : '#9ca3af',
            'accent-blue-500': isDark ? '#3b82f6' : '#3b82f6',
            background: isDark ? '#000000' : '#f9fafb',
            card: isDark ? '#1f2937' : '#ffffff',
            border: isDark ? '#374151' : '#e5e7eb',
        }
        return colors[colorKey as keyof typeof colors] || colors.primary
    }




    return (
        <View className={`flex-1 ${isDark ? 'bg-black' : 'bg-gray-50'}`}>
            <ScrollView
                className="flex-1"
                contentContainerStyle={{ paddingBottom: 32 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Header with Gradient Background */}
                <LinearGradient
                    colors={isDark ? ['#1f2937', '#111827'] : ['#f8fafc', '#e2e8f0']}
                    className="pb-8 px-4"
                >
                    <View className="flex-row items-center justify-between mb-6 pt-5">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                            className="w-10 h-10 rounded-full bg-white/10 items-center justify-center"
                        >
                            <Ionicons name="chevron-back" size={24} color={getThemeColor('primary')} />
                        </TouchableOpacity>
                        <View className="w-10" />
                    </View>

                    <View className="items-center">
                        <View className="w-20 h-20 rounded-3xl bg-accent-blue-500/20 items-center justify-center mb-4">
                            <Ionicons name="information-circle" size={40} color={getThemeColor('accent-blue-500')} />
                        </View>
                        <Text className="text-2xl font-bold text-primary mb-2">
                            Tentang Aplikasi
                        </Text>
                        <Text className="text-sm text-secondary text-center max-w-xs mb-4">
                            Aplikasi mobile modern yang dirancang untuk memberikan pengalaman terbaik
                        </Text>
                        <View className="bg-white/10 px-4 py-2 rounded-full">
                            <Text className="text-xs font-medium" style={{ color: getThemeColor('accent-blue-500') }}>
                                Version 1.0.0
                            </Text>
                        </View>
                    </View>
                </LinearGradient>

                {/* App Description */}
                <AppDescription />

                {/* Features Section */}
                <FeaturesSection />

                {/* Team Section */}
                <TeamSection />

                {/* Technical Info */}
                <TechnicalInfo />

                {/* Contact CTA */}
                <ContactCTA />
            </ScrollView>
        </View>
    )
}
