import React, { useState } from 'react'

import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useRouter } from 'expo-router'

import { LinearGradient } from 'expo-linear-gradient'

import { updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth'

import { auth } from '@/config/firebase/Firebase'

import Toast from 'react-native-toast-message'

import { useTheme } from '@/context/ThemeProvider'

export default function PasswordEditScreen() {
    const router = useRouter()
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff']

    const [currentPassword, setCurrentPassword] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showCurrentPassword, setShowCurrentPassword] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSave = async () => {
        if (!currentPassword.trim()) {
            Alert.alert('Error', 'Current password is required')
            return
        }

        if (!password.trim()) {
            Alert.alert('Error', 'New password is required')
            return
        }

        if (password.length < 6) {
            Alert.alert('Error', 'New password must be at least 6 characters long')
            return
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match')
            return
        }

        if (currentPassword === password) {
            Alert.alert('Error', 'New password must be different from current password')
            return
        }

        setLoading(true)
        try {
            const currentUser = auth.currentUser
            if (currentUser && currentUser.email) {
                // Reauthenticate user with current password
                const credential = EmailAuthProvider.credential(
                    currentUser.email,
                    currentPassword.trim()
                )
                await reauthenticateWithCredential(currentUser, credential)

                // Update Firebase Auth password
                await updatePassword(currentUser, password.trim())
            }

            Toast.show({
                type: 'success',
                text1: 'Password updated successfully!'
            })

            router.back()
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Failed to update password',
                text2: error.message || 'Please try again'
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
                {/* Header */}
                <View className="px-4 pt-4 pb-4">
                    <View className="flex-row items-center justify-between">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        >
                            <Ionicons name="chevron-back" size={24} color={isDark ? '#fff' : '#1F2937'} />
                        </TouchableOpacity>
                        <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Change Password</Text>
                        <View className="w-12" />
                    </View>
                </View>

                {/* Form Fields */}
                <View className="px-4 mt-6">
                    <View className={`rounded-xl p-4 mb-4`}>
                        <Text className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Current Password</Text>
                        <View className="flex-row items-center">
                            <TextInput
                                value={currentPassword}
                                onChangeText={setCurrentPassword}
                                placeholder="Enter current password"
                                placeholderTextColor={isDark ? '#9CA3AF' : '#6B7280'}
                                secureTextEntry={!showCurrentPassword}
                                autoCapitalize="none"
                                className={`text-base pb-2 flex-1 ${isDark ? 'text-gray-100 border-b border-gray-800' : 'text-gray-800 border-b border-gray-200'}`}
                            />
                            <TouchableOpacity
                                onPress={() => setShowCurrentPassword(!showCurrentPassword)}
                                className="ml-2"
                            >
                                <Ionicons
                                    name={showCurrentPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color={isDark ? '#9CA3AF' : '#6B7280'}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View className={`rounded-xl p-4 mb-4`}>
                        <Text className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>New Password</Text>
                        <View className="flex-row items-center">
                            <TextInput
                                value={password}
                                onChangeText={setPassword}
                                placeholder="Enter new password"
                                placeholderTextColor={isDark ? '#9CA3AF' : '#6B7280'}
                                secureTextEntry={!showPassword}
                                autoCapitalize="none"
                                className={`text-base pb-2 flex-1 ${isDark ? 'text-gray-100 border-b border-gray-800' : 'text-gray-800 border-b border-gray-200'}`}
                            />
                            <TouchableOpacity
                                onPress={() => setShowPassword(!showPassword)}
                                className="ml-2"
                            >
                                <Ionicons
                                    name={showPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color={isDark ? '#9CA3AF' : '#6B7280'}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View className={`rounded-xl p-4 mb-4`}>
                        <Text className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Confirm Password</Text>
                        <View className="flex-row items-center">
                            <TextInput
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                placeholder="Confirm new password"
                                placeholderTextColor={isDark ? '#9CA3AF' : '#6B7280'}
                                secureTextEntry={!showConfirmPassword}
                                autoCapitalize="none"
                                className={`text-base pb-2 flex-1 ${isDark ? 'text-gray-100 border-b border-gray-800' : 'text-gray-800 border-b border-gray-200'}`}
                            />
                            <TouchableOpacity
                                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="ml-2"
                            >
                                <Ionicons
                                    name={showConfirmPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color={isDark ? '#9CA3AF' : '#6B7280'}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Save Button */}
                    <TouchableOpacity
                        onPress={handleSave}
                        disabled={loading}
                        className={`mx-4 mt-6 mb-4 py-4 rounded-xl ${loading ? 'opacity-50' : ''} ${isDark ? 'bg-blue-600' : 'bg-blue-500'}`}
                    >
                        <Text className="text-white text-center font-semibold text-base">
                            {loading ? 'Saving...' : 'Save Changes'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </LinearGradient>
    )
}
