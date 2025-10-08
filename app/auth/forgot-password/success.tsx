import React from 'react';

import { Text, TouchableOpacity, View } from 'react-native';

import { router } from 'expo-router';

import { LinearGradient } from 'expo-linear-gradient';

import LottieView from 'lottie-react-native';

import { useTheme } from '@/context/ThemeProvider';

import success from '@/assets/forgot-password/success.json';

export default function ForgotPasswordSuccessScreen() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff'];

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <View className="flex-1 items-center justify-center p-6">
                <View className="mb-6">
                    <LottieView source={success} autoPlay loop style={{ width: 100, height: 100 }} />
                </View>
                <Text className="text-2xl font-bold text-primary mb-2 text-center">Password Berhasil Diubah!</Text>
                <Text className="text-secondary text-base mb-7 text-center">
                    Silakan login dengan password baru Anda
                </Text>
                <TouchableOpacity
                    onPress={() => router.replace('/auth/signin')}
                    className="bg-accent-blue-600 rounded-2xl py-4 w-full items-center mb-4"
                >
                    <Text className="text-white font-bold text-lg">Ke Login</Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
}