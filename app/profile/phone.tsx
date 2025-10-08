import React from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform
} from 'react-native';

import { useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/context/ThemeProvider';

import { LinearGradient } from 'expo-linear-gradient';

import { useStatePhone } from '@/components/profile/phone/lib/useStatePhone';

export default function ChangePhoneNumber() {
    const router = useRouter();
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const {
        // State
        step,
        setStep,
        newPhone,
        otp,
        setOtp,
        isSubmitting,
        countdown,
        otpSent,
        user,
        loading,

        // Functions
        handlePhoneChange,
        formatCountdownDisplay,
        handleSendOTPToCurrentPhone,
        handleVerifyCurrentPhoneOTP,
        handleResendOTP,
        getHeaderTitle,

        // Render functions
        renderVerifyOldPhoneStep,
        renderInputNewPhoneStep,
        handlePhoneNumberChange
    } = useStatePhone();

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff'];

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                {/* Header */}
                <View className="px-4 pt-4 pb-4">
                    <View className="flex-row items-center justify-between">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        >
                            <Ionicons name="chevron-back" size={24} color={isDark ? '#fff' : '#1F2937'} />
                        </TouchableOpacity>
                        <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                            {getHeaderTitle()}
                        </Text>
                        <View className="w-12" />
                    </View>
                </View>

                <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
                    {step === 'verify-old'
                        ? renderVerifyOldPhoneStep({
                            isDark,
                            user,
                            otpSent,
                            isSubmitting,
                            loading,
                            otp,
                            setOtp,
                            countdown,
                            newPhone,
                            step,
                            setStep,
                            handleSendOTPToCurrentPhone,
                            handleVerifyCurrentPhoneOTP,
                            handleResendOTP,
                            handlePhoneChange,
                            handlePhoneNumberChange,
                            formatCountdownDisplay
                        })
                        : renderInputNewPhoneStep({
                            isDark,
                            user,
                            otpSent,
                            isSubmitting,
                            loading,
                            otp,
                            setOtp,
                            countdown,
                            newPhone,
                            step,
                            setStep,
                            handleSendOTPToCurrentPhone,
                            handleVerifyCurrentPhoneOTP,
                            handleResendOTP,
                            handlePhoneChange,
                            handlePhoneNumberChange,
                            formatCountdownDisplay
                        })
                    }
                </ScrollView>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}