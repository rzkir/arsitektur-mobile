import React, { useState } from 'react';

import { Text, TextInput, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

import { router } from 'expo-router';

import Toast from 'react-native-toast-message';

import { useTheme } from '@/context/ThemeProvider';
import { useAuth } from '@/context/AuthContext';

export default function ForgotPasswordInputScreen() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const { forgotPassword, forgotPasswordWithPhone, loading } = useAuth();

    const [resetMethod, setResetMethod] = useState<'email' | 'phone'>('email');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    const handleSendOTP = async () => {
        const value = resetMethod === 'email' ? email : phone;
        if (!value) {
            Toast.show({ type: 'error', text1: `${resetMethod === 'email' ? 'Email' : 'Nomor telepon'} wajib diisi` });
            return;
        }

        try {
            if (resetMethod === 'email') {
                await forgotPassword(email);
            } else {
                await forgotPasswordWithPhone(phone);
            }

            // Navigate to verification screen
            router.push({
                pathname: '/auth/forgot-password/verify',
                params: resetMethod === 'email' ? { email } : { phone },
            });
        } catch (error) {
            // Error handling is done in AuthContext
            console.error('Error sending OTP:', error);
        }
    };

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff'];

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            {/* Header with back button */}
            <View className="flex-row items-center p-6">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className={`p-3 rounded-2xl backdrop-blur-sm border ${isDark ? 'bg-white/10 border-white/20' : 'bg-card/10 border-border-primary'}`}
                >
                    <Ionicons name="arrow-back" size={24} color={isDark ? 'white' : 'var(--text-primary)'} />
                </TouchableOpacity>
                <Text className="text-primary text-xl font-bold ml-4">Lupa Password</Text>
            </View>

            {/* Hero Section */}
            <View className="items-center justify-center py-8 px-6 mt-10">
                <LinearGradient
                    colors={['var(--accent-blue-500)', 'var(--accent-blue-600)']}
                    className="w-28 h-28 rounded-3xl items-center justify-center mb-6"
                >
                    <Ionicons name="lock-open-outline" size={56} color="white" />
                </LinearGradient>
                <Text className="text-primary text-2xl font-bold text-center mb-2">Reset Password</Text>
                <Text className="text-secondary text-center text-base leading-6 max-w-[280px]">
                    Masukkan email atau nomor telepon untuk reset password Anda
                </Text>
            </View>

            {/* Main content */}
            <View className="flex-1 px-6 mt-5">
                <View className={`backdrop-blur-sm rounded-3xl p-6 border ${isDark ? 'bg-card/5 border-white/10' : 'bg-white/5 border-border-primary'}`}>
                    {/* Method Selector */}
                    <View className={`w-full mb-6 flex-row rounded-2xl p-1.5 border ${isDark ? 'bg-card/20 border-white/10' : 'bg-gray-100 border-border-primary'}`}>
                        <TouchableOpacity
                            onPress={() => setResetMethod('email')}
                            className={`flex-1 py-4 px-6 rounded-2xl transition-all duration-200 ${resetMethod === 'email' ? 'bg-accent-blue-600' : 'bg-transparent'}`}
                        >
                            <Text className={`text-center font-bold text-[15px] ${resetMethod === 'email' ? 'text-white' : (isDark ? 'text-secondary' : 'text-gray-600')}`}>
                                📧 Email
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setResetMethod('phone')}
                            className={`flex-1 py-4 px-6 rounded-xl transition-all duration-200 ${resetMethod === 'phone' ? 'bg-accent-blue-600' : 'bg-transparent'}`}
                        >
                            <Text className={`text-center font-bold text-[15px] ${resetMethod === 'phone' ? 'text-white' : (isDark ? 'text-secondary' : 'text-gray-600')}`}>
                                📱 Nomor Telepon
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Input Field */}
                    <View className="w-full mb-6">
                        <View className={`flex-row items-center rounded-2xl border px-4 py-1 backdrop-blur-sm ${isDark ? 'bg-card/30 border-white/10' : 'bg-white border-border-primary'}`}>
                            <View className="w-10 h-10 bg-accent-blue-500/20 rounded-xl items-center justify-center mr-3">
                                <Ionicons
                                    name={resetMethod === 'email' ? 'mail-outline' : 'call-outline'}
                                    size={20}
                                    color={isDark ? '#9CA3AF' : '#6B7280'}
                                />
                            </View>
                            <TextInput
                                placeholder={resetMethod === 'email' ? 'Masukkan email Anda' : 'Masukkan nomor telepon Anda'}
                                placeholderTextColor={isDark ? '#7A7A7A' : '#9CA3AF'}
                                value={resetMethod === 'email' ? email : phone}
                                onChangeText={resetMethod === 'email' ? setEmail : setPhone}
                                className="flex-1 text-primary py-4 text-[16px] font-medium"
                                keyboardType={resetMethod === 'email' ? 'email-address' : 'phone-pad'}
                                autoCapitalize="none"
                                autoCorrect={false}
                            />
                        </View>
                    </View>

                    {/* Submit Button */}
                    <TouchableOpacity
                        onPress={handleSendOTP}
                        className={`rounded-2xl p-4 w-full items-center ${loading ? 'bg-accent-blue-400' : 'bg-accent-blue-600'}`}
                        disabled={loading}
                    >
                        <View className="flex-row items-center">
                            {loading ? (
                                <View className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3" />
                            ) : (
                                <Ionicons name="send-outline" size={20} color="white" style={{ marginRight: 8 }} />
                            )}
                            <Text className="text-white font-bold text-[17px]">
                                {loading ? 'Mengirim...' : 'Kirim OTP'}
                            </Text>
                        </View>
                    </TouchableOpacity>

                    {/* Additional Info */}
                    <View className={`mt-6 p-4 rounded-2xl border ${isDark ? 'bg-accent-blue-500/10 border-white/10' : 'bg-accent-blue-500/10 border-border-primary'}`}>
                        <View className="flex-row items-start">
                            <Ionicons name="information-circle-outline" size={20} color={isDark ? '#9CA3AF' : '#6B7280'} style={{ marginRight: 8, marginTop: 2 }} />
                            <Text className="text-secondary text-sm leading-5 flex-1">
                                OTP akan dikirim ke {resetMethod === 'email' ? 'email' : 'nomor telepon'} yang Anda masukkan. Pastikan data yang dimasukkan sudah benar.
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        </LinearGradient>
    );
}