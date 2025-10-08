import React from 'react'

import { Text, View, Pressable } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { router } from 'expo-router'

import { LinearGradient } from 'expo-linear-gradient'

import { useTheme } from '@/context/ThemeProvider'

export default function VerificationSuccess() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff'];

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <View className='flex-1 items-center justify-center px-8'>
                <Ionicons name='checkmark-circle' size={72} color='#22C55E' />
                <Text className='text-primary text-2xl font-semibold mt-4'>Verified!</Text>
                <Text className='text-secondary text-center mt-2'>Your account has been verified successfully.</Text>

                <Pressable
                    onPress={() => router.replace('/auth/signin')}
                    className='mt-8 bg-accent-blue-600 py-4 px-6 rounded-xl items-center'
                    accessibilityLabel='Go to Sign In'
                >
                    <Text className='text-white font-semibold'>Continue</Text>
                </Pressable>
            </View>
        </LinearGradient>
    )
}