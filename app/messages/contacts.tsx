import React from 'react'

import { Text, TouchableOpacity, View } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { router } from 'expo-router'

import { LinearGradient } from 'expo-linear-gradient'

import { useTheme } from '@/context/ThemeProvider'

import ListContact from '@/components/messages/contacts/ListContact'

import InputContact from '@/components/messages/contacts/InputContact'

export default function Contacts() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const gradientColors = isDark
        ? ['#0f172a', '#1e293b', '#334155']
        : ['#f1f5f9', '#e2e8f0', '#cbd5e1'];

    return (
        <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
        >
            {/* Header */}
            <View className={'px-4 py-4 flex-row items-center justify-between bg-white/10 dark:bg-black/10 backdrop-blur-sm border-b border-white/20 dark:border-gray-700/30'}>
                <TouchableOpacity
                    onPress={() => router.back()}
                    className={'h-10 w-10 rounded-full items-center justify-center bg-white/20 dark:bg-black/20 backdrop-blur-sm border border-white/30 dark:border-gray-600/30'}
                >
                    <Ionicons name="chevron-back" size={22} color={isDark ? "#ffffff" : "#374151"} />
                </TouchableOpacity>
                <Text className={'text-xl font-bold text-primary'}>Select Contact</Text>
                <View className={'h-10 w-10'} />
            </View>

            {/* Search */}
            <InputContact />

            {/* List */}
            <ListContact />
        </LinearGradient>
    )
}


