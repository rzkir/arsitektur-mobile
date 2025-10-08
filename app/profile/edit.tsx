import React, { useState } from 'react'

import { View, Text, TouchableOpacity, ScrollView, Image, Alert, ActivityIndicator } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useRouter } from 'expo-router'

import { useAuth } from '@/context/AuthContext'

import VectorImage from "@/assets/messages/vector.png"

import { LinearGradient } from 'expo-linear-gradient'

import { useTheme } from '@/context/ThemeProvider'

import { formatPhoneDisplay } from '@/hooks/formatPhone'

import ImagePickerComponent from '@/components/common/ImagePicker'

export default function EditProfileScreen() {
    const router = useRouter()
    const { user, updateProfilePhoto, loading } = useAuth()
    const { theme } = useTheme()
    const isDark = theme === 'dark'
    const [isUploadingPhoto, setIsUploadingPhoto] = useState(false)

    const gradientColors = isDark ? ['#0A0A0F', '#1A1A2E'] : ['#f8fafc', '#ffffff']

    const handleImageSelected = async (image: ImagePickerResult) => {
        try {
            setIsUploadingPhoto(true)
            const success = await updateProfilePhoto(image.uri)
            if (success) {
                // Photo updated successfully, user data will be refreshed automatically
            }
        } catch (error) {
            console.error('Error updating profile photo:', error)
            Alert.alert(
                'Error',
                'Gagal mengupdate foto profil. Silakan coba lagi.',
                [{ text: 'OK' }]
            )
        } finally {
            setIsUploadingPhoto(false)
        }
    }

    const handleImageError = (error: string) => {
        Alert.alert(
            'Error',
            error,
            [{ text: 'OK' }]
        )
    }

    return (
        <LinearGradient
            colors={gradientColors}
            style={{ flex: 1 }}
        >
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
                {/* Header */}
                <View className="px-4 pt-4 pb-8">
                    <View className="flex-row items-center justify-between mb-6">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        >
                            <Ionicons name="chevron-back" size={24} color={isDark ? '#fff' : '#1F2937'} />
                        </TouchableOpacity>
                        <View className="flex-1" />
                        <View className="w-12" />
                    </View>

                    {/* Profile Picture Section */}
                    <View className="items-center">
                        <View className="relative mb-4">
                            <ImagePickerComponent
                                onImageSelected={handleImageSelected}
                                onError={handleImageError}
                                disabled={isUploadingPhoto || loading}
                            >
                                <View className={`w-32 h-32 rounded-full overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-gray-100'} shadow-lg`}
                                    style={{
                                        shadowColor: isDark ? '#000' : '#000',
                                        shadowOffset: { width: 0, height: 4 },
                                        shadowOpacity: isDark ? 0.5 : 0.15,
                                        shadowRadius: 8,
                                        elevation: 8
                                    }}>
                                    <Image
                                        source={user?.photoURL ? { uri: user.photoURL } : VectorImage}
                                        className="w-full h-full"
                                        style={{ resizeMode: 'cover' }}
                                    />
                                    {/* Loading Overlay */}
                                    {(isUploadingPhoto || loading) && (
                                        <View className="absolute inset-0 bg-black/50 items-center justify-center">
                                            <ActivityIndicator size="large" color="white" />
                                        </View>
                                    )}
                                </View>
                                {/* Camera Icon Overlay */}
                                <View
                                    className={`absolute bottom-0 right-0 w-10 h-10 rounded-full items-center justify-center ${isDark ? 'bg-blue-600' : 'bg-blue-500'} shadow-md ${(isUploadingPhoto || loading) ? 'opacity-50' : ''}`}
                                    style={{
                                        shadowColor: '#000',
                                        shadowOffset: { width: 0, height: 2 },
                                        shadowOpacity: 0.25,
                                        shadowRadius: 4,
                                        elevation: 5
                                    }}
                                >
                                    {(isUploadingPhoto || loading) ? (
                                        <ActivityIndicator size="small" color="white" />
                                    ) : (
                                        <Ionicons name="camera" size={18} color="white" />
                                    )}
                                </View>
                            </ImagePickerComponent>
                        </View>
                        <ImagePickerComponent
                            onImageSelected={handleImageSelected}
                            onError={handleImageError}
                            disabled={isUploadingPhoto || loading}
                        >
                            <View
                                className={`px-6 py-3 rounded-full ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-sm ${(isUploadingPhoto || loading) ? 'opacity-50' : ''}`}
                                style={{
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 1 },
                                    shadowOpacity: 0.1,
                                    shadowRadius: 2,
                                    elevation: 2
                                }}
                            >
                                <Text className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                                    {(isUploadingPhoto || loading) ? 'Uploading...' : 'Change Photo'}
                                </Text>
                            </View>
                        </ImagePickerComponent>
                    </View>
                </View>

                {/* Form Fields */}
                <View className="px-4 mt-6">
                    <TouchableOpacity
                        onPress={() => router.push('/profile/name')}
                        className={`rounded-xl p-4 mb-4 ${isDark ? 'bg-black' : 'bg-white'}`}
                    >
                        <View className="flex-row items-center justify-between">
                            <View className="flex-1">
                                <Text className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Display Name</Text>
                                <Text className={`text-base ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>{user?.displayName || 'Enter your display name'}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => router.push('/profile/phone')}
                        className={`rounded-xl p-4 mb-4 ${isDark ? 'bg-black' : 'bg-white'}`}
                    >
                        <View className="flex-row items-center justify-between">
                            <View className="flex-1">
                                <Text className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Phone Number</Text>
                                <Text className={`text-base ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
                                    {formatPhoneDisplay(user?.phone || user?.phoneNumber || '') || 'Enter your phone number'}
                                </Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => router.push('/profile/password')}
                        className={`rounded-xl p-4 mb-4 ${isDark ? 'bg-black' : 'bg-white'}`}
                    >
                        <View className="flex-row items-center justify-between">
                            <View className="flex-1">
                                <Text className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Password</Text>
                                <Text className={`text-base ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>••••••••</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </LinearGradient>
    )
}