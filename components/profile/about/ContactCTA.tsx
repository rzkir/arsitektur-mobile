import React from 'react'

import { View, Text, TouchableOpacity, Linking, Alert } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { LinearGradient } from 'expo-linear-gradient'

import { useTheme } from '@/context/ThemeProvider'

export default function ContactCTA() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const handleContactPress = () => {
        Alert.alert(
            'Hubungi Kami',
            'Pilih cara untuk menghubungi tim kami:',
            [
                {
                    text: 'Email',
                    onPress: () => Linking.openURL('mailto:spacedigitalia@gmail.com')
                },
                {
                    text: 'WhatsApp',
                    onPress: () => Linking.openURL('https://wa.me/+6283150102523')
                },
                {
                    text: 'Batal',
                    style: 'cancel'
                }
            ]
        )
    }

    return (
        <View className="mx-4">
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
                            name="mail"
                            size={24}
                            color={isDark ? '#ffffff' : '#1e40af'}
                        />
                    </View>
                    <View className="flex-1">
                        <Text className="text-lg font-bold mb-3" style={{ color: isDark ? '#ffffff' : '#1e40af' }}>
                            Hubungi Kami
                        </Text>
                        <Text className="text-sm leading-5 mb-4" style={{ color: isDark ? '#e5e7eb' : '#374151' }}>
                            Punya pertanyaan, saran, atau ingin berkolaborasi? Jangan ragu untuk menghubungi tim kami.
                            Kami selalu terbuka untuk feedback dan ide-ide baru!
                        </Text>
                        <TouchableOpacity
                            onPress={handleContactPress}
                            className="bg-white/20 px-4 py-2 rounded-xl self-start"
                            activeOpacity={0.8}
                        >
                            <Text className="font-semibold" style={{ color: isDark ? '#ffffff' : '#1e40af' }}>
                                Kontak Tim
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