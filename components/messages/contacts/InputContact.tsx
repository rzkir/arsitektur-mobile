import React from 'react'

import { TextInput, View } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useTheme } from '@/context/ThemeProvider'

import { useStateContacts } from '@/components/messages/contacts/lib/useStateContacts'

export default function InputContact() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const { queryText, setQueryText } = useStateContacts()

    return (
        <View className={'px-4 py-4'}>
            <View className={'bg-white/20 dark:bg-black/20 backdrop-blur-sm border border-white/30 dark:border-gray-600/30 rounded-3xl px-5 py-2'}>
                <View className={'flex-row items-center'}>
                    <View className={'h-10 w-10 rounded-xl items-center justify-center mr-3'}>
                        <Ionicons name="search" size={22} color={isDark ? "#ffffff" : "#6b7280"} />
                    </View>

                    <TextInput
                        placeholder='Cari kontak...'
                        placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
                        value={queryText}
                        onChangeText={setQueryText}
                        className={'flex-1 text-primary font-medium'}
                        returnKeyType="search"
                    />
                </View>
            </View>
        </View>
    )
}