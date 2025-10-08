import { useCallback, useEffect, useRef, useState } from 'react';

import { useLocalSearchParams, useRouter } from 'expo-router';

import AsyncStorage from '@react-native-async-storage/async-storage';

import Toast from 'react-native-toast-message';

import axios from 'axios';

import { useAuth } from '@/context/AuthContext';

import { API_CONFIG, getApiUrl } from '@/config/api/api';

function formatPhone(phone: string) {
    let p = phone.replace(/[^0-9]/g, '');
    if (p.startsWith('0')) {
        p = '62' + p.slice(1);
    }
    return p;
}

export function useStateVerification() {
    const router = useRouter();
    const { refreshUser, user } = useAuth();
    const { email: urlEmail } = useLocalSearchParams();

    // State variables
    const [phone, setPhone] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [createdAt, setCreatedAt] = useState('');
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(true);
    const [verifying, setVerifying] = useState(false);
    const [resendPending, setResendPending] = useState(false);
    const [resendTimer, setResendTimer] = useState(30);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const hasFetchedData = useRef(false);

    const OTP_VALID_DURATION = 5 * 60;
    const [otpExpiry, setOtpExpiry] = useState<Date | null>(null);
    const [otpTimeLeft, setOtpTimeLeft] = useState(0);

    const setOtpExpiryNow = useCallback(() => {
        const expiry = new Date(Date.now() + OTP_VALID_DURATION * 1000);
        setOtpExpiry(expiry);
        setOtpTimeLeft(OTP_VALID_DURATION);
    }, [OTP_VALID_DURATION]);

    // Fetch user data effect
    useEffect(() => {
        // Prevent multiple fetches
        if (hasFetchedData.current) return;

        const fetchPhone = async () => {
            setLoading(true);

            try {
                // Prioritaskan data dari user yang sudah login
                if (user && user.email) {
                    setPhone(user.phoneNumber || '');
                    setDisplayName(user.displayName || '');
                    setCreatedAt(user.createdAt ? (user.createdAt instanceof Date ? user.createdAt.toISOString() : user.createdAt) : new Date().toISOString());
                    // Set OTP expiry langsung tanpa menggunakan callback
                    const expiry = new Date(Date.now() + OTP_VALID_DURATION * 1000);
                    setOtpExpiry(expiry);
                    setOtpTimeLeft(OTP_VALID_DURATION);
                    setLoading(false);
                    hasFetchedData.current = true;
                    return;
                }

                // Fallback ke data dari localStorage yang disimpan saat registrasi
                const tempUserData = await AsyncStorage.getItem('temp_user_data');

                if (tempUserData) {
                    const userData = JSON.parse(tempUserData);

                    if (userData.email === urlEmail) {
                        setPhone(userData.phone || '');
                        setDisplayName(userData.displayName || '');
                        setCreatedAt(userData.createdAt || '');
                        // Set OTP expiry langsung tanpa menggunakan callback
                        const expiry = new Date(Date.now() + OTP_VALID_DURATION * 1000);
                        setOtpExpiry(expiry);
                        setOtpTimeLeft(OTP_VALID_DURATION);
                        setLoading(false);
                        hasFetchedData.current = true;
                        return;
                    }
                }

                // Jika tidak ada data sama sekali, tampilkan pesan error tanpa redirect
                Toast.show({ type: 'error', text1: 'Data user tidak ditemukan. Silakan login ulang.' });
                setLoading(false);
            } catch {
                Toast.show({ type: 'error', text1: 'Gagal mengambil data user. Silakan coba lagi.' });
                setLoading(false);
            }
        };

        // Only fetch if we have user data or URL email
        if ((user && user.email) || urlEmail) {
            fetchPhone();
        } else {
            setLoading(false);
        }
    }, [user, user?.email, urlEmail, OTP_VALID_DURATION]);

    // Resend timer effect
    useEffect(() => {
        if (resendPending) {
            timerRef.current = setInterval(() => {
                setResendTimer((prev) => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current!);
                        timerRef.current = null;
                        setResendPending(false);
                        return 30;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [resendPending]);

    // Countdown OTP expiry effect
    useEffect(() => {
        if (!otpExpiry) return;

        const interval = setInterval(() => {
            const newVal = Math.max(0, Math.floor((otpExpiry.getTime() - Date.now()) / 1000));
            setOtpTimeLeft(newVal);

            if (newVal <= 0) {
                clearInterval(interval);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [otpExpiry]);

    // Handler functions
    const handleVerify = async () => {
        if (verifying) return; // Cegah double submit
        setVerifying(true);
        try {
            if (otpTimeLeft <= 0) {
                Toast.show({ type: 'error', text1: 'OTP sudah kadaluarsa. Silakan resend.' });
                setVerifying(false);
                return;
            }
            const res = await axios.post(await getApiUrl(API_CONFIG.ENDPOINTS.VERIFY_OTP), { phone: formatPhone(phone), otp });
            if (res.data.success) {
                // Update verification status di Firestore karena user sudah ter-authenticated
                try {
                    const { collection, doc, updateDoc, query, where, getDocs } = await import('firebase/firestore');
                    const { db } = await import('@/config/firebase/Firebase');

                    const userEmail = user?.email || urlEmail;
                    const q = query(collection(db, 'accounts'), where('email', '==', userEmail));
                    const snap = await getDocs(q);
                    if (!snap.empty) {
                        const userDoc = snap.docs[0];
                        await updateDoc(doc(db, 'accounts', userDoc.id), { isVerified: true });
                    }
                } catch {
                    // Tidak throw error karena OTP sudah berhasil diverifikasi
                }

                // Refresh user data untuk mendapatkan status isVerified yang baru
                try {
                    await refreshUser();
                } catch {
                    // Handle refresh error silently
                }

                // Hapus data sementara dari localStorage
                try {
                    await AsyncStorage.removeItem('temp_user_data');
                } catch {
                    // Handle storage error silently
                }

                Toast.show({ type: 'success', text1: 'Verifikasi berhasil!', text2: 'Selamat datang di Rizverse!' });
                router.replace('/auth/verification-success');
            } else {
                Toast.show({ type: 'error', text1: res.data.error || 'OTP salah atau gagal verifikasi.' });
            }
        } catch (err: any) {
            let errorMsg = 'OTP salah atau gagal verifikasi.';
            if (err && err.response && err.response.data && err.response.data.error) {
                errorMsg = err.response.data.error;
            }
            Toast.show({ type: 'error', text1: errorMsg });
        } finally {
            setVerifying(false);
        }
    };

    const handleResend = async () => {
        if (resendPending) return;
        setResendPending(true);
        try {
            const userEmail = user?.email || urlEmail;
            await axios.post(await getApiUrl(API_CONFIG.ENDPOINTS.SEND_OTP), { phone: formatPhone(phone), displayName, email: userEmail, createdAt });
            Toast.show({ type: 'success', text1: 'OTP telah dikirim ulang.' });
            setOtpExpiryNow();
        } catch {
            Toast.show({ type: 'error', text1: 'Gagal mengirim ulang OTP.' });
        } finally {
            setResendPending(false);
        }
    };

    return {
        // State
        phone,
        displayName,
        createdAt,
        otp,
        loading,
        verifying,
        resendPending,
        resendTimer,
        otpTimeLeft,
        // Setters
        setOtp,
        // Handlers
        handleVerify,
        handleResend,
    };
}