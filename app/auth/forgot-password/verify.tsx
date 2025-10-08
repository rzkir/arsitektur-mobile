import React, { useEffect, useRef, useState } from 'react';

import { Keyboard, Pressable, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { router, useLocalSearchParams } from 'expo-router';

import Toast from 'react-native-toast-message';

import { LinearGradient } from 'expo-linear-gradient';

import LottieView from 'lottie-react-native';

import { useTheme } from '@/context/ThemeProvider';

import { useAuth } from '@/context/AuthContext';

import Check from '@/assets/forgot-password/check.json';

const RESEND_COOLDOWN = 180; // 3 menit dalam detik

function OtpInput({ value, onChange, length = 6, isDark }: { value: string; onChange: (v: string) => void; length?: number; isDark: boolean }) {
    const inputs = Array.from({ length });
    const refs = useRef<(TextInput | null)[]>([]);

    const handleChange = (text: string, idx: number) => {
        let newValue = value.split('');
        if (text.length > 1) {
            // Paste case
            newValue = text.split('').slice(0, length);
            onChange(newValue.join(''));
            Keyboard.dismiss();
            return;
        }
        if (text) {
            newValue[idx] = text;
            onChange(newValue.join('').slice(0, length));
            if (idx < length - 1) refs.current[idx + 1]?.focus();
        } else {
            newValue[idx] = '';
            onChange(newValue.join(''));
        }
    };

    const handleKeyPress = (e: any, idx: number) => {
        if (e.nativeEvent.key === 'Backspace' && !value[idx] && idx > 0) {
            refs.current[idx - 1]?.focus();
        }
    };

    return (
        <View className="flex-row justify-center mb-8 gap-3">
            {inputs.map((_, idx) => (
                <TextInput
                    key={idx}
                    ref={ref => { refs.current[idx] = ref; }}
                    value={value[idx] || ''}
                    onChangeText={text => handleChange(text, idx)}
                    onKeyPress={e => handleKeyPress(e, idx)}
                    keyboardType="number-pad"
                    maxLength={1}
                    className={`w-11 h-14 rounded-xl text-2xl text-center border-2 mx-0.5 ${isDark ? 'bg-card text-primary' : 'bg-white text-primary'} ${value[idx] ? 'border-accent-blue-500' : (isDark ? 'border-card-border' : 'border-border-primary')} ${idx === value.length ? 'border-accent-blue-500' : ''}`}
                    selectionColor="var(--accent-blue-500)"
                    autoFocus={idx === 0}
                    returnKeyType="done"
                />
            ))}
        </View>
    );
}

export default function ForgotPasswordVerifyScreen() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const { verifyOTP, verifyOTPWithPhone, resendOTP, resendOTPWithPhone, loading } = useAuth();

    const params = useLocalSearchParams();
    const email = params.email as string | undefined;
    const phone = params.phone as string | undefined;
    const [otp, setOtp] = useState('');
    const [resending, setResending] = useState(false);
    const [cooldown, setCooldown] = useState(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (cooldown > 0) {
            intervalRef.current = setInterval(() => {
                setCooldown((prev) => {
                    if (prev <= 1) {
                        if (intervalRef.current) clearInterval(intervalRef.current);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [cooldown]);

    const handleVerifyOTP = async () => {
        if (!otp) {
            Toast.show({ type: 'error', text1: 'OTP wajib diisi' });
            return;
        }

        try {
            let success = false;
            if (email) {
                // For email-based reset, we need to find the user first
                // This is a simplified approach - in a real app you might need to handle this differently
                success = await verifyOTP(email, '', otp);
            } else if (phone) {
                success = await verifyOTPWithPhone(phone, otp);
            }

            if (success) {
                router.push({
                    pathname: '/auth/forgot-password/reset',
                    params: email ? { email } : { phone },
                });
            }
        } catch (error) {
            // Error handling is done in AuthContext
            console.error('Error verifying OTP:', error);
        }
    };

    const handleResendOTP = async () => {
        setResending(true);
        try {
            if (email) {
                await resendOTP(email, 'User');
            } else if (phone) {
                await resendOTPWithPhone(phone, 'User');
            }
            setCooldown(RESEND_COOLDOWN);
        } catch (error) {
            // Error handling is done in AuthContext
            console.error('Error resending OTP:', error);
        } finally {
            setResending(false);
        }
    };

    const formatCooldown = (seconds: number) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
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
                <Text className="text-2xl font-bold text-primary mb-2 text-center">Verifikasi OTP</Text>
                <Text className="text-secondary text-base mb-7 text-center">
                    Masukkan kode OTP yang dikirim ke {email || phone}
                </Text>
                <OtpInput value={otp} onChange={setOtp} length={6} isDark={isDark} />
                <TouchableOpacity
                    onPress={handleVerifyOTP}
                    className={`rounded-2xl py-4 w-full items-center mb-4 mt-0.5 ${loading ? 'bg-accent-blue-400' : 'bg-accent-blue-600'} ${loading || otp.length < 6 ? 'opacity-70' : ''}`}
                    disabled={loading || otp.length < 6}
                >
                    <Text className="text-white font-bold text-lg">
                        {loading ? 'Verifying...' : 'Verifikasi OTP'}
                    </Text>
                </TouchableOpacity>
                <Text className="text-secondary text-base text-center">
                    Tidak menerima kode?{' '}
                    <Text
                        className={`font-bold ${resending || cooldown > 0 ? 'text-tertiary' : 'text-accent-blue-500'}`}
                        onPress={!resending && cooldown === 0 ? handleResendOTP : undefined}
                    >
                        {resending
                            ? 'Mengirim ulang...'
                            : cooldown > 0
                                ? `Tunggu ${formatCooldown(cooldown)}`
                                : 'Kirim Ulang OTP'}
                    </Text>
                </Text>
            </Pressable>
        </LinearGradient>
    );
}