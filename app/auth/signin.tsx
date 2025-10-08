import React from 'react'

import { Text, View, ScrollView, Pressable } from 'react-native'

import { router } from 'expo-router'

import { MotiView } from 'moti'

import { useTheme } from '@/context/ThemeProvider'

import { LinearGradient } from 'expo-linear-gradient'

import { useStateSignin } from '@/components/auth/signin/lib/useStateSignin'

import InputSignin from '@/components/auth/signin/InputSignin'

export default function SignInScreen() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const {
        email,
        password,
        showPassword,
        errors,
        loading,
        setEmail,
        setPassword,
        setShowPassword,
        handleSignIn,
        handleForgotPassword,
        handleSkip,
        clearError
    } = useStateSignin()

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff'];

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <ScrollView className='flex-1' contentContainerStyle={{ paddingBottom: 24 }}>
                <View className='px-4 flex flex-col h-screen justify-between'>
                    <View className='flex flex-col gap-4'>
                        <MotiView
                            from={{ opacity: 0, translateY: -20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 600 }}
                        >
                            <Text className='text-primary text-5xl font-bold mt-10'>Selamat Datang Di</Text>
                        </MotiView>

                        <MotiView
                            from={{ opacity: 0, translateY: -20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 600, delay: 200 }}
                        >
                            <Text className='text-primary text-5xl font-bold mt-1'>Real Estate</Text>
                        </MotiView>

                        <MotiView
                            from={{ opacity: 0, translateY: 30 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 600, delay: 400 }}
                        >
                            <InputSignin
                                email={email}
                                password={password}
                                showPassword={showPassword}
                                errors={errors}
                                isDark={isDark}
                                setEmail={setEmail}
                                setPassword={setPassword}
                                setShowPassword={setShowPassword}
                                clearError={clearError}
                                handleForgotPassword={handleForgotPassword}
                            />
                        </MotiView>

                        <MotiView
                            from={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'timing', duration: 500, delay: 900 }}
                        >
                            <Pressable
                                onPress={handleSignIn}
                                disabled={loading}
                                className={`mt-6 py-4 rounded-xl items-center ${loading ? 'bg-accent-blue-400' : 'bg-accent-blue-600'}`}
                                accessibilityLabel='Sign In'
                            >
                                {loading ? (
                                    <MotiView
                                        from={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ type: 'timing', duration: 300 }}
                                    >
                                        <Text className='text-white font-semibold'>Masuk...</Text>
                                    </MotiView>
                                ) : (
                                    <Text className='text-white font-semibold'>Masuk</Text>
                                )}
                            </Pressable>
                        </MotiView>

                        <MotiView
                            from={{ opacity: 0, translateY: 20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 500, delay: 1000 }}
                        >
                            <View className='mt-4 flex-row justify-center'>
                                <Text className='text-secondary'>Belum punya akun? </Text>
                                <Pressable onPress={() => router.push('/auth/signup')} accessibilityLabel='Go to Sign Up'>
                                    <Text className='text-accent-blue-400'>Daftar</Text>
                                </Pressable>
                            </View>
                        </MotiView>
                    </View>

                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 500, delay: 1100 }}
                        className='mb-10'
                    >
                        <Pressable className='items-center' onPress={handleSkip}>
                            <Text className='text-accent-blue-400'>Lewati dan Mulai Melihat Properti</Text>
                        </Pressable>
                    </MotiView>
                </View>
            </ScrollView>
        </LinearGradient>
    )
}