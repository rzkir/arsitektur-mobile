import React from 'react'

import { Text, View, ScrollView, TouchableOpacity } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useRouter } from 'expo-router'

import { useTheme } from '@/context/ThemeProvider'

import { LinearGradient } from 'expo-linear-gradient'

import { socialMediaData } from '@/components/profile/social-media/data/SocialMedia'

import SocialMediaItem from '@/components/profile/social-media/SocialMediaItem'

export default function SocialMediaScreen() {
    const router = useRouter()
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

    return (
        <View className={`flex-1 ${isDark ? 'bg-black' : 'bg-gray-50'}`}
        >
            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
            >
                {/* Header with Gradient Background */}
                <LinearGradient
                    colors={isDark ? ['#1f2937', '#111827'] : ['#f8fafc', '#e2e8f0']}
                    className="py-4 px-4"
                >
                    <View className="flex-row items-center justify-between mb-6">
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
                        <View className="w-16 h-16 rounded-full bg-accent-blue-500/20 items-center justify-center mb-4">
                            <Ionicons name="share-social" size={32} color={getThemeColor('accent-blue-500')} />
                        </View>
                        <Text className="text-2xl font-bold text-primary mb-2">
                            Social Media
                        </Text>
                        <Text className="text-sm text-secondary text-center max-w-xs">
                            Tetap terhubung dengan kami di semua platform untuk mendapatkan pembaruan terkini dan konten eksklusif
                        </Text>
                    </View>
                </LinearGradient>

                {/* Social Media Items */}
                <View className="px-4 -mt-4">
                    {socialMediaData.map((item) => (
                        <SocialMediaItem key={item.id} item={item} />
                    ))}
                </View>

                {/* Call to Action */}
                <View className="mx-4 mt-2">
                    <LinearGradient
                        colors={isDark
                            ? ['#1e40af', '#3b82f6', '#60a5fa']
                            : ['#dbeafe', '#bfdbfe', '#93c5fd']
                        }
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        className="p-6 rounded-3xl"
                    >
                        <View className="flex-row items-start">
                            <View className="w-12 h-12 rounded-2xl bg-white/20 items-center justify-center mr-4">
                                <Ionicons
                                    name="heart"
                                    size={24}
                                    color={isDark ? '#ffffff' : '#1e40af'}
                                />
                            </View>
                            <View className="flex-1">
                                <Text className="text-lg font-bold mb-3" style={{ color: isDark ? '#ffffff' : '#1e40af' }}>
                                    Tetap Terhubung!
                                </Text>
                                <Text className="text-sm leading-5" style={{ color: isDark ? '#e5e7eb' : '#374151' }}>
                                    Ikuti kami di platform favorit Anda untuk mendapatkan pembaruan terkini, konten di balik layar, dan jadilah bagian dari komunitas kami yang berkembang. Jangan lewatkan penawaran eksklusif dan pengumuman!
                                </Text>
                            </View>
                        </View>

                        {/* Decorative elements */}
                        <View className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10" />
                        <View className="absolute bottom-4 right-8 w-4 h-4 rounded-full bg-white/20" />
                        <View className="absolute top-8 right-12 w-2 h-2 rounded-full bg-white/30" />
                    </LinearGradient>
                </View>
            </ScrollView>
        </View>
    )
}