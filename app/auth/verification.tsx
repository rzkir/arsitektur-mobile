import { LinearGradient } from 'expo-linear-gradient';

import { useRouter } from 'expo-router';

import React from 'react';

import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/context/ThemeProvider';

import { useStateVerification } from '@/components/auth/verification/lib/useStateVerification';

import OtpInput from '@/components/auth/verification/OtpInput';

export default function Verification() {
    const router = useRouter();
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const {
        displayName,
        otp,
        loading,
        verifying,
        resendPending,
        resendTimer,
        otpTimeLeft,
        setOtp,
        handleVerify,
        handleResend,
    } = useStateVerification();

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <ActivityIndicator size="large" color="#FF6B35" />
                <Text className="text-primary mt-4">Memuat data...</Text>
            </View>
        );
    }

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff'];

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <View className="flex-1 justify-center px-6">
                <View className="items-center mb-8">
                    <View className="w-30 h-30 rounded-full bg-accent-blue-600 items-center justify-center mb-4">
                        <Ionicons name="checkmark" size={60} color="white" />
                    </View>
                    <Text className="text-2xl font-bold text-primary text-center mt-4">
                        Verifikasi OTP
                    </Text>
                    <Text className="text-secondary text-center mt-2">
                        Masukkan kode OTP yang telah dikirim ke WhatsApp Anda
                    </Text>
                    {displayName && (
                        <Text className="text-accent-blue-600 text-center mt-2 font-semibold">
                            {displayName}
                        </Text>
                    )}
                </View>

                <OtpInput value={otp} onChange={setOtp} />

                {otpTimeLeft > 0 && (
                    <Text className="text-secondary text-center mb-4">
                        OTP berlaku dalam {Math.floor(otpTimeLeft / 60)}:{(otpTimeLeft % 60).toString().padStart(2, '0')}
                    </Text>
                )}

                <TouchableOpacity
                    className={`rounded-2xl py-4 mb-4 ${verifying ? 'bg-muted' : 'bg-accent-blue-600'}`}
                    onPress={handleVerify}
                    disabled={verifying || otp.length !== 6}
                >
                    {verifying ? (
                        <ActivityIndicator size="small" color="#fff" />
                    ) : (
                        <Text className="text-white text-center font-bold text-lg">
                            Verifikasi
                        </Text>
                    )}
                </TouchableOpacity>

                <View className="flex-row justify-center items-center">
                    <Text className="text-secondary">Tidak menerima OTP? </Text>
                    <TouchableOpacity
                        onPress={handleResend}
                        disabled={resendPending}
                    >
                        <Text className={`font-bold ${resendPending ? 'text-muted' : 'text-accent-blue-600'}`}>
                            {resendPending ? `Kirim ulang (${resendTimer}s)` : 'Kirim ulang'}
                        </Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    className="mt-8"
                    onPress={() => router.back()}
                >
                    <Text className="text-secondary text-center">
                        Kembali ke halaman sebelumnya
                    </Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
}