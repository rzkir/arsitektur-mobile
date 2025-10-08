import React from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';

import { formatPhoneDisplay } from '@/hooks/formatPhone';

import OtpInput from '@/components/profile/phone/OtpInput';

export const renderVerifyOldPhoneStep = ({
    isDark,
    user,
    otpSent,
    isSubmitting,
    loading,
    otp,
    setOtp,
    countdown,
    handleSendOTPToCurrentPhone,
    handleVerifyCurrentPhoneOTP,
    handleResendOTP,
    formatCountdownDisplay
}: RenderVerifyProps) => (
    <View className="flex-1 px-4 py-4">
        <View className="mb-6">
            <Text className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                Verifikasi Nomor Lama
            </Text>
            <Text className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Untuk keamanan, silakan verifikasi nomor telepon lama Anda terlebih dahulu.
                Kami akan mengirim kode verifikasi ke nomor{' '}
                <Text className="font-medium">
                    {formatPhoneDisplay(user?.phone || user?.phoneNumber || '')}
                </Text>
            </Text>
        </View>

        {/* Send OTP Button - only show if OTP hasn't been sent */}
        {!otpSent && (
            <TouchableOpacity
                onPress={handleSendOTPToCurrentPhone}
                disabled={isSubmitting || loading}
                className={`py-4 rounded-xl mb-4 ${isSubmitting || loading ? 'bg-gray-300 dark:bg-gray-600' : 'bg-accent-blue-500'
                    }`}
            >
                {isSubmitting || loading ? (
                    <ActivityIndicator color="white" />
                ) : (
                    <Text className="text-white text-center font-semibold text-lg">
                        Kirim Kode Verifikasi
                    </Text>
                )}
            </TouchableOpacity>
        )}

        {/* OTP Input - show if OTP has been sent */}
        {otpSent && (
            <>
                <View className="mb-4">
                    <Text className={`text-sm font-medium mb-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Kode Verifikasi
                    </Text>

                    <OtpInput
                        value={otp}
                        onChange={setOtp}
                        length={6}
                    />

                    {/* Countdown Display */}
                    {countdown > 0 ? (
                        <Text className={`text-center text-sm mt-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                            Kode akan kedaluwarsa dalam {formatCountdownDisplay(countdown)}
                        </Text>
                    ) : (
                        <Text className={`text-center text-sm mt-2 ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>
                            Kode telah kedaluwarsa, silakan kirim ulang
                        </Text>
                    )}
                </View>

                {/* Resend OTP */}
                <View className="mb-6">
                    <TouchableOpacity
                        onPress={handleResendOTP}
                        disabled={countdown > 0 || isSubmitting}
                        className="py-2"
                    >
                        <Text className={`text-center ${countdown > 0 ? 'text-gray-400 dark:text-gray-500' : 'text-accent-blue-500'
                            }`}>
                            {countdown > 0
                                ? 'Tidak menerima kode?'
                                : 'Kirim ulang kode'
                            }
                        </Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    onPress={handleVerifyCurrentPhoneOTP}
                    disabled={isSubmitting || loading}
                    className={`py-4 rounded-xl ${isSubmitting || loading ? 'bg-gray-300 dark:bg-gray-600' : 'bg-status-success'
                        }`}
                >
                    {isSubmitting || loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className="text-white text-center font-semibold text-lg">
                            Verifikasi Nomor Lama
                        </Text>
                    )}
                </TouchableOpacity>
            </>
        )}
    </View>
);

export const renderInputNewPhoneStep = ({
    isDark,
    user,
    newPhone,
    isSubmitting,
    loading,
    setStep,
    handlePhoneChange,
    handlePhoneNumberChange
}: RenderVerifyProps) => (
    <View className="flex-1 px-4 py-4">
        <View className="mb-6">
            <Text className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                Ubah Nomor Telepon
            </Text>
            <Text className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Masukkan nomor telepon baru Anda. Setelah nomor lama terverifikasi,
                Anda dapat langsung mengubah ke nomor baru tanpa verifikasi tambahan.
            </Text>
        </View>

        {/* Current Phone */}
        <View className="mb-6">
            <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Nomor Telepon Saat Ini
            </Text>
            <View className={`p-4 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
                <Text className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {formatPhoneDisplay(user?.phone || user?.phoneNumber || '')}
                </Text>
            </View>
        </View>

        {/* New Phone Input */}
        <View className="mb-6">
            <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Nomor Telepon Baru
            </Text>
            <View className={`flex-row items-center rounded-xl px-4 py-3 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
                <Text className={`mr-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>+62</Text>
                <TextInput
                    value={newPhone}
                    onChangeText={handlePhoneChange}
                    placeholder="8123-4567-890"
                    keyboardType="numeric"
                    className={`flex-1 ${isDark ? 'text-white' : 'text-gray-800'}`}
                    placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
                    maxLength={15}
                />
            </View>
        </View>

        <TouchableOpacity
            onPress={handlePhoneNumberChange}
            disabled={isSubmitting || loading}
            className={`py-4 rounded-xl ${isSubmitting || loading ? 'bg-gray-300 dark:bg-gray-600' : 'bg-accent-blue-500'
                }`}
        >
            {isSubmitting || loading ? (
                <ActivityIndicator color="white" />
            ) : (
                <Text className="text-white text-center font-semibold text-lg">
                    Ubah Nomor Telepon
                </Text>
            )}
        </TouchableOpacity>

        <TouchableOpacity
            onPress={() => setStep('verify-old')}
            className="py-3 mt-3"
        >
            <Text className={`text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Kembali ke verifikasi nomor lama
            </Text>
        </TouchableOpacity>
    </View>
);