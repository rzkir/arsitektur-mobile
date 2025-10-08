import { useState, useEffect } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import Toast from 'react-native-toast-message';

import { useAuth } from '@/context/AuthContext';

import { formatPhoneInput } from '@/hooks/formatPhone';

import { renderVerifyOldPhoneStep, renderInputNewPhoneStep } from '@/components/profile/phone/RenderVerifiy';

import { useRouter } from 'expo-router';

export const useStatePhone = () => {
    const { user, sendOTPToCurrentPhone, verifyCurrentPhoneOTP, changePhoneNumber, loading } = useAuth();
    const router = useRouter();

    // State variables
    const [step, setStep] = useState<'verify-old' | 'input-new'>('verify-old');
    const [newPhone, setNewPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [countdown, setCountdown] = useState(0);
    const [otpSent, setOtpSent] = useState(false);
    const [resendAttempts, setResendAttempts] = useState(0);

    // Load stored data on component mount
    useEffect(() => {
        const initializeFromStorage = async () => {
            const { attempts, endTime, otpSentStatus } = await loadFromStorage();

            setResendAttempts(attempts);
            setOtpSent(otpSentStatus);

            // Check if countdown should still be active
            const currentTime = Date.now();
            if (endTime > currentTime) {
                const remainingSeconds = Math.floor((endTime - currentTime) / 1000);
                setCountdown(remainingSeconds);

                // Start countdown timer
                const timer = setInterval(() => {
                    setCountdown((prev) => {
                        if (prev <= 1) {
                            clearInterval(timer);
                            return 0;
                        }
                        return prev - 1;
                    });
                }, 1000);

                return () => clearInterval(timer);
            }
        };

        initializeFromStorage();
    }, []);

    // Clear storage when component unmounts (user navigates away)
    useEffect(() => {
        return () => {
            // Only clear if user hasn't completed verification
            if (step === 'verify-old') {
                // Don't clear immediately, let the countdown persist
            }
        };
    }, [step]);

    // Helper functions
    const handlePhoneChange = (text: string) => {
        const formatted = formatPhoneInput(text);
        setNewPhone(formatted);
    };

    const getCountdownDuration = (attempts: number) => {
        // Progressive countdown: 1 min, 5 min, 1 hour, 2 hours, 4 hours, 8 hours, 16 hours, 24 hours (max)
        const durations = [60, 300, 3600, 7200, 14400, 28800, 57600, 86400]; // in seconds
        return durations[Math.min(attempts, durations.length - 1)];
    };

    const formatCountdownDisplay = (seconds: number) => {
        if (seconds >= 3600) {
            const hours = Math.floor(seconds / 3600);
            const minutes = Math.floor((seconds % 3600) / 60);
            const secs = seconds % 60;
            if (minutes === 0 && secs === 0) {
                return `${hours} jam`;
            } else if (secs === 0) {
                return `${hours} jam ${minutes} menit`;
            } else {
                return `${hours} jam ${minutes} menit ${secs} detik`;
            }
        } else if (seconds >= 60) {
            const minutes = Math.floor(seconds / 60);
            const secs = seconds % 60;
            if (secs === 0) {
                return `${minutes} menit`;
            } else {
                return `${minutes} menit ${secs} detik`;
            }
        } else {
            return `${seconds} detik`;
        }
    };

    // Storage helper functions
    const saveToStorage = async (attempts: number, endTime: number, otpSentStatus: boolean) => {
        try {
            await AsyncStorage.multiSet([
                [STORAGE_KEYS.RESEND_ATTEMPTS, attempts.toString()],
                [STORAGE_KEYS.COUNTDOWN_END_TIME, endTime.toString()],
                [STORAGE_KEYS.OTP_SENT, otpSentStatus.toString()]
            ]);
        } catch (error) {
            console.log('Error saving to storage:', error);
        }
    };

    const loadFromStorage = async () => {
        try {
            const values = await AsyncStorage.multiGet([
                STORAGE_KEYS.RESEND_ATTEMPTS,
                STORAGE_KEYS.COUNTDOWN_END_TIME,
                STORAGE_KEYS.OTP_SENT
            ]);

            const attempts = parseInt(values[0][1] || '0');
            const endTime = parseInt(values[1][1] || '0');
            const otpSentStatus = values[2][1] === 'true';

            return { attempts, endTime, otpSentStatus };
        } catch (error) {
            console.log('Error loading from storage:', error);
            return { attempts: 0, endTime: 0, otpSentStatus: false };
        }
    };

    const clearStorage = async () => {
        try {
            await AsyncStorage.multiRemove([
                STORAGE_KEYS.RESEND_ATTEMPTS,
                STORAGE_KEYS.COUNTDOWN_END_TIME,
                STORAGE_KEYS.OTP_SENT
            ]);
        } catch (error) {
            console.log('Error clearing storage:', error);
        }
    };

    // Action handlers
    const handleSendOTPToCurrentPhone = async () => {
        setIsSubmitting(true);
        try {
            const success = await sendOTPToCurrentPhone();
            if (success) {
                setOtpSent(true);
                startCountdown(resendAttempts);
            }
        } catch {
            // Error handled in AuthContext
        } finally {
            setIsSubmitting(false);
        }
    };

    const startCountdown = (attempts: number) => {
        const duration = getCountdownDuration(attempts);
        const endTime = Date.now() + (duration * 1000);

        setCountdown(duration);

        // Save to storage
        saveToStorage(attempts, endTime, true);

        const timer = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const handleVerifyCurrentPhoneOTP = async () => {
        if (otp.length !== 6) {
            Toast.show({
                type: 'error',
                text1: 'Kode OTP tidak lengkap',
                text2: 'Silakan masukkan 6 digit kode OTP.'
            });
            return;
        }

        setIsSubmitting(true);
        try {
            const success = await verifyCurrentPhoneOTP(otp);
            if (success) {
                setStep('input-new');
                setOtp('');
                setOtpSent(false);
                setCountdown(0);
                setResendAttempts(0);
                // Clear storage when successfully verified
                await clearStorage();
            }
        } catch {
            // Error handled in AuthContext
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChangePhoneNumber = async () => {
        if (!newPhone.trim()) {
            Toast.show({
                type: 'error',
                text1: 'Nomor telepon diperlukan',
                text2: 'Silakan masukkan nomor telepon baru.'
            });
            return;
        }

        const cleanPhone = newPhone.replace(/\D/g, '');
        if (cleanPhone.length < 10) {
            Toast.show({
                type: 'error',
                text1: 'Nomor telepon tidak valid',
                text2: 'Silakan masukkan nomor telepon yang valid.'
            });
            return;
        }

        setIsSubmitting(true);
        try {
            const success = await changePhoneNumber(cleanPhone);
            if (success) {
                return true; // Return success to let component handle navigation
            }
        } catch {
            // Error handled in AuthContext
        } finally {
            setIsSubmitting(false);
        }
        return false;
    };

    const handleResendOTP = async () => {
        if (countdown > 0) return;

        setIsSubmitting(true);
        try {
            const success = await sendOTPToCurrentPhone();
            if (success) {
                const newAttempts = resendAttempts + 1;
                setResendAttempts(newAttempts);
                setOtpSent(true);
                startCountdown(newAttempts);
                setOtp('');
            }
        } catch {
            // Error handled in AuthContext
        } finally {
            setIsSubmitting(false);
        }
    };

    const getHeaderTitle = () => {
        switch (step) {
            case 'verify-old':
                return 'Verifikasi Nomor Lama';
            case 'input-new':
                return 'Ubah Nomor Telepon';
            default:
                return 'Ubah Nomor Telepon';
        }
    };

    const handlePhoneNumberChange = async () => {
        const success = await handleChangePhoneNumber();
        if (success) {
            router.back();
        }
    };

    return {
        // State
        step,
        setStep,
        newPhone,
        setNewPhone,
        otp,
        setOtp,
        isSubmitting,
        countdown,
        otpSent,
        resendAttempts,
        user,
        loading,

        // Functions
        handlePhoneChange,
        formatCountdownDisplay,
        handleSendOTPToCurrentPhone,
        handleVerifyCurrentPhoneOTP,
        handleChangePhoneNumber,
        handleResendOTP,
        getHeaderTitle,
        handlePhoneNumberChange,
        // Render functions
        renderVerifyOldPhoneStep,
        renderInputNewPhoneStep
    };
};
