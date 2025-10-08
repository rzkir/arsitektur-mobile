import React from 'react'

import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { router } from 'expo-router'

import { useTheme } from '@/context/ThemeProvider'

import { useStateContacts } from '@/components/messages/contacts/lib/useStateContacts'

export default function ListContact() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const { loading, filtered } = useStateContacts()

    return (
        <ScrollView className={'flex-1'} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32, paddingTop: 8 }}>
            {loading ? (
                <View className={'bg-white/10 dark:bg-black/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 dark:border-gray-700/30'}>
                    <Text className={'text-primary text-center font-medium'}>Loading contacts...</Text>
                </View>
            ) : filtered.length === 0 ? (
                <View className={'bg-white/10 dark:bg-black/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 dark:border-gray-700/30'}>
                    <Text className={'text-primary text-center font-medium'}>No contacts found</Text>
                </View>
            ) : (
                filtered.map(item => (
                    <TouchableOpacity
                        key={item.uid}
                        className={'flex-row items-center py-4 px-4 rounded-3xl'}
                        onPress={() => router.push({ pathname: '/messages/[uid]', params: { uid: String(item.uid), displayName: String(item.displayName ?? 'User'), phoneNumber: String(item.phoneNumber ?? ''), photoURL: String(item.photoURL ?? '') } })}
                    >
                        <View className={'h-14 w-14 rounded-full overflow-hidden mr-4 border-2 border-white/30 dark:border-gray-600/30 shadow-lg'}>
                            {item.photoURL ? (
                                <Image source={{ uri: item.photoURL }} className={'h-full w-full'} resizeMode='cover' />
                            ) : (
                                <View className={'h-full w-full items-center justify-center bg-white/20 dark:bg-black/20'}>
                                    <Ionicons name="person" size={24} color={isDark ? "#ffffff" : "#6b7280"} />
                                </View>
                            )}
                        </View>
                        <View className={'flex-1'}>
                            <Text className={'text-primary font-bold text-base'} numberOfLines={1}>{item.displayName ?? 'User'}</Text>
                            <Text className={'text-secondary text-sm mt-1 opacity-80'} numberOfLines={1}>{item.email ?? item.phoneNumber ?? ''}</Text>
                        </View>
                        <View className={'h-8 w-8 rounded-full bg-white/20 dark:bg-black/20 items-center justify-center'}>
                            <Ionicons name="chevron-forward" size={20} color={isDark ? "#ffffff" : "#6b7280"} />
                        </View>
                    </TouchableOpacity>
                ))
            )}
        </ScrollView>
    )
}