import React from 'react'

import { View, Text, TouchableOpacity } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { LinearGradient } from 'expo-linear-gradient'

export default function ContactCta({ getThemeColor, isDark }: ContactCtaProps) {
    return (
        <View className="mx-4 mt-4">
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
                            name="chatbubble-ellipses"
                            size={24}
                            color={isDark ? '#ffffff' : '#1e40af'}
                        />
                    </View>
                    <View className="flex-1">
                        <Text className="text-lg font-bold mb-3" style={{ color: isDark ? '#ffffff' : '#1e40af' }}>
                            Masih Ada Pertanyaan?
                        </Text>
                        <Text className="text-sm leading-5 mb-4" style={{ color: isDark ? '#e5e7eb' : '#374151' }}>
                            Jika Anda tidak menemukan jawaban yang Anda cari, jangan ragu untuk menghubungi tim support kami. Kami siap membantu Anda 24/7.
                        </Text>
                        <TouchableOpacity
                            className="bg-white/20 px-4 py-2 rounded-xl self-start"
                            activeOpacity={0.8}
                        >
                            <Text className="font-semibold" style={{ color: isDark ? '#ffffff' : '#1e40af' }}>
                                Hubungi Support
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Decorative elements */}
                <View className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10" />
                <View className="absolute bottom-4 right-8 w-4 h-4 rounded-full bg-white/20" />
                <View className="absolute top-8 right-12 w-2 h-2 rounded-full bg-white/30" />
            </LinearGradient>
        </View>
    )
}