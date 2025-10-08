import { useState } from 'react'

import { router } from 'expo-router'

import AsyncStorage from '@react-native-async-storage/async-storage'

import { useAuth } from '@/context/AuthContext'

export const useStateSignin = () => {
    const { login, loading } = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState<{ [key: string]: string }>({})

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {}

        if (!email.trim()) {
            newErrors.email = 'Email harus diisi'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Format email tidak valid'
        }

        if (!password) {
            newErrors.password = 'Password harus diisi'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSignIn = async () => {
        if (!validateForm()) return

        try {
            await login(email.trim(), password)
            await AsyncStorage.setItem('has_visited_auth', 'true')
            router.replace('/(tabs)/properties')
        } catch (error) {
            console.error('Signin error:', error)
        }
    }

    const handleForgotPassword = () => {
        router.push('/auth/forgot-password')
    }

    const handleSkip = async () => {
        await AsyncStorage.setItem('has_visited_auth', 'true')
        router.replace('/(tabs)/properties')
    }

    const clearError = (field: string) => {
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    return {
        email,
        password,
        showPassword,
        errors,
        loading,

        setEmail,
        setPassword,
        setShowPassword,

        handleSignIn,
        handleForgotPassword,
        handleSkip,
        clearError
    }
}
