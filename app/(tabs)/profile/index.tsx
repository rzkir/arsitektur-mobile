import React from 'react'

import { Text, View, ScrollView, Image, TouchableOpacity, StatusBar } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useRouter } from 'expo-router'

import { useTheme } from '@/context/ThemeProvider'

import { useAuth } from '@/context/AuthContext'

import VectorImage from "@/assets/messages/vector.png"

import { ListItem } from '@/components/profile/profile/ProfileList'

import { LinearGradient } from 'expo-linear-gradient'

export default function ProfileScreen() {
    const router = useRouter()
    const { theme, mode, toggleTheme } = useTheme()
    const { user, logout } = useAuth()
    const isDark = theme === 'dark'

    const handleLogout = async () => {
        try {
            await logout()
            router.replace('/auth/signin')
        } catch (error) {
            console.error('Logout error:', error)
        }
    }

    const handleLogin = () => {
        router.push('/auth/signin')
    }

    const handleProfile = () => {
        if (!user) {
            router.push('/auth/signin')
            return
        }
        router.push('/profile/edit')
    }

    const handleSocialMedia = () => {
        router.push('/profile/social-media')
    }

    const handleFAQs = () => {
        router.push('/profile/faqs')
    }

    const handleAbout = () => {
        router.push('/profile/about')
    }

    const handleNotification = () => {
        router.push('/profile/notifications')
    }

    return (
        <View className={`flex-1 ${isDark ? 'bg-background' : 'bg-gray-50'}`}>
            <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

            {/* Header with Gradient */}
            <LinearGradient
                colors={isDark ? ['#1e1b16', '#171411'] : ['#f8fafc', '#f1f5f9']}
                className="pt-5 pb-6"
            >
                <View className="flex-row items-center justify-between px-6 mb-6">
                    <TouchableOpacity
                        onPress={() => router.back()}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        className={`w-10 h-10 rounded-full items-center justify-center ${isDark ? 'bg-white/10' : 'bg-gray-200/50'}`}
                    >
                        <Ionicons name="chevron-back" size={20} color={isDark ? '#ffffff' : '#374151'} />
                    </TouchableOpacity>
                    <Text className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                        My Account
                    </Text>
                    <View className="w-10" />
                </View>

                {/* User Profile Card */}
                <TouchableOpacity
                    activeOpacity={0.8}
                    className={`mx-4 rounded-3xl ${isDark ? 'bg-card/80' : 'bg-white/80'} backdrop-blur-sm border ${isDark ? 'border-card-border' : 'border-white/20'} shadow-lg`}
                    onPress={handleProfile}
                >
                    <View className="p-6">
                        <View className="flex-row items-center gap-4">
                            <View className="relative">
                                <Image
                                    source={user?.photoURL ? { uri: user.photoURL } : VectorImage}
                                    className="w-16 h-16 rounded-2xl"
                                />
                                <View className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full items-center justify-center ${isDark ? 'bg-accent-blue-600' : 'bg-accent-blue-500'}`}>
                                    <Ionicons name="checkmark" size={12} color="white" />
                                </View>
                            </View>
                            <View className="flex-1">
                                <Text className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                                    {user?.displayName || 'Real Estate'}
                                </Text>
                                <Text className={`text-sm ${isDark ? 'text-secondary' : 'text-gray-500'}`}>
                                    {user?.email || 'realestate@example.com'}
                                </Text>
                                <View className={`mt-2 px-3 py-1 rounded-full self-start ${isDark ? 'bg-accent-blue-600/20' : 'bg-accent-blue-500/10'}`}>
                                    <Text className={`text-xs font-medium ${isDark ? 'text-accent-blue-400' : 'text-accent-blue-600'}`}>
                                        {user ? 'Verified User' : 'Guest User'}
                                    </Text>
                                </View>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={isDark ? '#71717a' : '#9CA3AF'} />
                        </View>
                    </View>
                </TouchableOpacity>
            </LinearGradient>

            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
            >
                {/* Account Settings Section */}
                <View className="mb-6">
                    <Text className={`text-sm font-semibold uppercase tracking-wide px-6 mb-4 ${isDark ? 'text-secondary' : 'text-gray-500'}`}>
                        Account Settings
                    </Text>

                    <ListItem
                        icon={<Ionicons name="notifications-outline" size={20} color={isDark ? '#60a5fa' : '#3b82f6'} />}
                        label="Notifications"
                        theme={theme}
                        onPress={handleNotification}
                    />

                    <ListItem
                        icon={<Ionicons name="share-social-outline" size={20} color={isDark ? '#60a5fa' : '#3b82f6'} />}
                        label="Social Media"
                        theme={theme}
                        onPress={handleSocialMedia}
                    />

                    <ListItem
                        icon={<Ionicons name="help-circle-outline" size={20} color={isDark ? '#60a5fa' : '#3b82f6'} />}
                        label="FAQs"
                        theme={theme}
                        onPress={handleFAQs}
                    />
                </View>

                {/* App Settings Section */}
                <View className="mb-6">
                    <Text className={`text-sm font-semibold uppercase tracking-wide px-6 mb-4 ${isDark ? 'text-secondary' : 'text-gray-500'}`}>
                        App Settings
                    </Text>

                    <ListItem
                        icon={<Ionicons name="information-circle-outline" size={20} color={isDark ? '#60a5fa' : '#3b82f6'} />}
                        label="About"
                        theme={theme}
                        onPress={handleAbout}
                    />

                    <ListItem
                        icon={<Ionicons name={isDark ? 'moon' : 'sunny'} size={20} color={isDark ? '#60a5fa' : '#3b82f6'} />}
                        label="Theme"
                        value={mode === 'system' ? 'System' : isDark ? 'Dark' : 'Light'}
                        onPress={toggleTheme}
                        theme={theme}
                    />
                </View>

                {/* Logout/Login Button */}
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={user ? handleLogout : handleLogin}
                    className={`mx-4 rounded-2xl ${isDark ? 'bg-card' : 'bg-white'} shadow-sm border ${isDark ? 'border-card-border' : 'border-gray-100'}`}
                    style={{
                        shadowColor: user ? '#ef4444' : '#10b981',
                        shadowOffset: { width: 0, height: 2 },
                        elevation: 3,
                    }}
                >
                    <View className="flex-row items-center justify-center gap-3 py-4">
                        <View className={`w-8 h-8 rounded-full items-center justify-center ${user ? 'bg-red-500/20' : 'bg-green-500/20'}`}>
                            <Ionicons
                                name={user ? "log-out-outline" : "log-in-outline"}
                                size={18}
                                color={user ? "#ef4444" : "#10b981"}
                            />
                        </View>
                        <Text className={`text-base font-semibold ${user ? 'text-red-500' : 'text-green-600'}`}>
                            {user ? 'Sign Out' : 'Sign In'}
                        </Text>
                    </View>
                </TouchableOpacity>
            </ScrollView>
        </View>
    )
}