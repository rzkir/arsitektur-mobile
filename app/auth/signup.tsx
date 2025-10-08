import React from 'react'

import { Text, View, Pressable, ScrollView } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { router } from 'expo-router'

import { MotiView } from 'moti'

import { useTheme } from '@/context/ThemeProvider'

import { LinearGradient } from 'expo-linear-gradient'

import { useStateSignup } from '@/components/auth/signup/lib/useStateSignup'

import InputSignup from '@/components/auth/signup/InputSignup'

export default function SignUpScreen() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const {
        displayName,
        email,
        phone,
        password,
        confirmPassword,
        showPassword,
        setShowPassword,
        showConfirmPassword,
        setShowConfirmPassword,
        errors,
        updateField,
        handleSignUp,
        loading
    } = useStateSignup()

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff'];

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <ScrollView className='flex-1' contentContainerStyle={{ paddingBottom: 24 }}>
                <View className='px-4 pt-4 flex flex-col h-screen justify-between'>
                    <View className='flex flex-col gap-4'>
                        <MotiView
                            from={{ opacity: 0, translateY: -20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 600 }}
                        >
                            <View className='flex-row items-center'>
                                <Pressable onPress={() => router.back()} className='p-2 -ml-2' accessibilityLabel='Go back'>
                                    <Ionicons name='chevron-back' size={24} color={isDark ? '#FFFFFF' : '#111827'} />
                                </Pressable>
                                <View className='flex-1 items-center -ml-6'>
                                    <Text className='text-primary text-base font-semibold'>Buat Akun</Text>
                                </View>
                                <View style={{ width: 24 }} />
                            </View>
                        </MotiView>

                        <MotiView
                            from={{ opacity: 0, translateY: 30 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 600, delay: 200 }}
                        >
                            <InputSignup
                                displayName={displayName}
                                email={email}
                                phone={phone}
                                password={password}
                                confirmPassword={confirmPassword}
                                showPassword={showPassword}
                                setShowPassword={setShowPassword}
                                showConfirmPassword={showConfirmPassword}
                                setShowConfirmPassword={setShowConfirmPassword}
                                errors={errors}
                                updateField={updateField}
                            />
                        </MotiView>

                        <MotiView
                            from={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'timing', duration: 500, delay: 900 }}
                        >
                            <Pressable
                                disabled={loading}
                                onPress={handleSignUp}
                                className={`mt-6 py-4 rounded-xl items-center ${loading ? 'bg-accent-blue-400' : 'bg-accent-blue-600'}`}
                                accessibilityLabel='Sign Up'
                            >
                                <Text className='text-white font-semibold'>
                                    {loading ? 'Mendaftar...' : 'Daftar'}
                                </Text>
                            </Pressable>
                        </MotiView>
                    </View>
                </View>
            </ScrollView>
        </LinearGradient>
    )
}   