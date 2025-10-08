import React from 'react'

import { View, Text, TouchableOpacity, ScrollView } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useRouter } from 'expo-router'

import { LinearGradient } from 'expo-linear-gradient'

import { useTheme } from '@/context/ThemeProvider'

import { useStateName } from '@/components/profile/name/lib/useStateName'

import FormFields from '@/components/profile/name/FormFields'

export default function NameEditScreen() {
    const router = useRouter()
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff']

    const { displayName, setDisplayName, loading, handleSave } = useStateName()

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
                {/* Header */}
                <View className="px-4 pt-4 pb-4">
                    <View className="flex-row items-center justify-between">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        >
                            <Ionicons name="chevron-back" size={24} color={isDark ? '#fff' : '#1F2937'} />
                        </TouchableOpacity>
                        <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Edit Display Name</Text>
                        <View className="w-12" />
                    </View>
                </View>

                {/* Form Fields Component */}
                <FormFields
                    displayName={displayName}
                    setDisplayName={setDisplayName}
                    loading={loading}
                    handleSave={handleSave}
                />
            </ScrollView>
        </LinearGradient>
    )
}
