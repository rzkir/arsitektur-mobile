import React, { useState } from 'react';

import { Keyboard, Pressable, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { router, useLocalSearchParams } from 'expo-router';

import Toast from 'react-native-toast-message';

import { LinearGradient } from 'expo-linear-gradient';

import LottieView from 'lottie-react-native';

import { useTheme } from '@/context/ThemeProvider';

import { useAuth } from '@/context/AuthContext';

import Check from '@/assets/forgot-password/check.json';

import { API_CONFIG, getApiUrl } from '@/config/api/api';

export default function ForgotPasswordResetScreen() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const { resetPasswordWithPhone, loading } = useAuth();

    const params = useLocalSearchParams();
    const email = params.email as string | undefined;
    const phone = params.phone as string | undefined;
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChangePassword = async () => {
        if (!newPassword || !confirmPassword) {
            Toast.show({ type: 'error', text1: 'Password dan konfirmasi wajib diisi' });
            return;
        }
        if (newPassword !== confirmPassword) {
            Toast.show({ type: 'error', text1: 'Password tidak cocok' });
            return;
        }
        if (newPassword.length < 6) {
            Toast.show({ type: 'error', text1: 'Password minimal 6 karakter' });
            return;
        }

        try {
            let success = false;
            if (phone) {
                // Use AuthContext function for phone-based reset
                success = await resetPasswordWithPhone(phone, newPassword);
            } else if (email) {
                // Use API directly for email-based reset
                const endpoint = getApiUrl(API_CONFIG.ENDPOINTS.CHANGE_PASSWORD);
                const res = await fetch(await endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, newPassword }),
                });
                const data = await res.json();
                if (data.success) {
                    Toast.show({ type: 'success', text1: 'Password berhasil diubah!' });
                    success = true;
                } else {
                    Toast.show({ type: 'error', text1: data.error || 'Gagal mengubah password' });
                }
            }

            if (success) {
                router.push('/auth/forgot-password/success');
            }
        } catch (error) {
            Toast.show({ type: 'error', text1: 'Gagal mengubah password' });
            console.error('Error changing password:', error);
        }
    };

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff'];

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <Pressable className="flex-1 items-center justify-center p-6" onPress={Keyboard.dismiss}>
                <View className="mb-6">
                    <LottieView source={Check} autoPlay loop style={{ width: 100, height: 100 }} />
                </View>
                <Text className="text-2xl font-bold text-primary mb-2 text-center">Ganti Password</Text>
                <Text className="text-secondary text-base mb-7 text-center">
                    Masukkan password baru Anda
                </Text>

                <View className="w-full mb-4">
                    <View className={`flex-row items-center rounded-xl border-2 px-4 py-3 ${isDark ? 'bg-card border-card-border' : 'bg-white border-border-primary'}`}>
                        <Ionicons name="lock-closed-outline" size={20} color={isDark ? '#A1A5B7' : '#6B7280'} style={{ marginRight: 12 }} />
                        <TextInput
                            placeholder="Password baru"
                            placeholderTextColor={isDark ? '#7A7A7A' : '#9CA3AF'}
                            value={newPassword}
                            onChangeText={setNewPassword}
                            className="flex-1 text-primary text-base"
                            secureTextEntry={!showNewPassword}
                            selectionColor="var(--accent-blue-500)"
                        />
                        <TouchableOpacity onPress={() => setShowNewPassword(!showNewPassword)}>
                            <Ionicons
                                name={showNewPassword ? "eye-off-outline" : "eye-outline"}
                                size={20}
                                color={isDark ? '#A1A5B7' : '#6B7280'}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                <View className="w-full mb-8">
                    <View className={`flex-row items-center rounded-xl border-2 px-4 py-3 ${isDark ? 'bg-card border-card-border' : 'bg-white border-border-primary'}`}>
                        <Ionicons name="lock-closed-outline" size={20} color={isDark ? '#A1A5B7' : '#6B7280'} style={{ marginRight: 12 }} />
                        <TextInput
                            placeholder="Konfirmasi password baru"
                            placeholderTextColor={isDark ? '#7A7A7A' : '#9CA3AF'}
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            className="flex-1 text-primary text-base"
                            secureTextEntry={!showConfirmPassword}
                            selectionColor="var(--accent-blue-500)"
                        />
                        <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                            <Ionicons
                                name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                                size={20}
                                color={isDark ? '#A1A5B7' : '#6B7280'}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                <TouchableOpacity
                    onPress={handleChangePassword}
                    className={`rounded-2xl py-4 w-full items-center mb-4 ${loading ? 'bg-accent-blue-400' : 'bg-accent-blue-600'} ${loading || !newPassword || !confirmPassword ? 'opacity-70' : ''}`}
                    disabled={loading || !newPassword || !confirmPassword}
                >
                    <Text className="text-white font-bold text-lg">
                        {loading ? 'Changing Password...' : 'Ganti Password'}
                    </Text>
                </TouchableOpacity>
            </Pressable>
        </LinearGradient>
    );
}