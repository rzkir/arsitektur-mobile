import { useState } from 'react'

import { router } from 'expo-router'

import { useAuth } from '@/context/AuthContext'

import Toast from 'react-native-toast-message'

export const useStateSignup = () => {
    const { register, loading } = useAuth()

    // Form state
    const [displayName, setDisplayName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    // UI state
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [errors, setErrors] = useState<SignupErrors>({})

    const validateForm = (): boolean => {
        const newErrors: SignupErrors = {}

        // Validate display name
        if (!displayName.trim()) {
            newErrors.displayName = 'Nama harus diisi'
        } else if (displayName.trim().length < 2) {
            newErrors.displayName = 'Nama minimal 2 karakter'
        }

        // Validate email
        if (!email.trim()) {
            newErrors.email = 'Email harus diisi'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Format email tidak valid'
        }

        // Validate phone (optional but if provided, should be valid)
        if (phone.trim() && !/^[0-9+\-\s()]+$/.test(phone)) {
            newErrors.phone = 'Format nomor telepon tidak valid'
        }

        // Validate password
        if (!password) {
            newErrors.password = 'Password harus diisi'
        } else if (password.length < 6) {
            newErrors.password = 'Password minimal 6 karakter'
        }

        // Validate confirm password
        if (!confirmPassword) {
            newErrors.confirmPassword = 'Konfirmasi password harus diisi'
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Password tidak sama'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSignUp = async (): Promise<void> => {
        if (!validateForm()) return

        try {
            const success = await register({
                email: email.trim(),
                password,
                displayName: displayName.trim(),
                phone: phone.trim() || undefined
            })

            if (success) {
                Toast.show({
                    type: 'success',
                    text1: 'Pendaftaran berhasil!',
                    text2: 'Kode OTP telah dikirim ke whatsapp Anda.',
                    visibilityTime: 3000,
                    autoHide: true,
                    topOffset: 50
                })

                setTimeout(() => {
                    router.replace('/auth/verification')
                }, 1500)
            }
        } catch (error) {
            console.error('Signup error:', error)
        }
    }

    const clearError = (field: string) => {
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const updateField = (field: keyof SignupFormData, value: string) => {
        switch (field) {
            case 'displayName':
                setDisplayName(value)
                clearError('displayName')
                break
            case 'email':
                setEmail(value)
                clearError('email')
                break
            case 'phone':
                setPhone(value)
                clearError('phone')
                break
            case 'password':
                setPassword(value)
                clearError('password')
                break
            case 'confirmPassword':
                setConfirmPassword(value)
                clearError('confirmPassword')
                break
        }
    }

    return {
        // Form data
        displayName,
        email,
        phone,
        password,
        confirmPassword,

        // UI state
        showPassword,
        setShowPassword,
        showConfirmPassword,
        setShowConfirmPassword,
        errors,

        // Actions
        updateField,
        handleSignUp,
        loading
    }
}
