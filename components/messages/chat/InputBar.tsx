import React from 'react'

import { ActivityIndicator, TextInput, TouchableOpacity, View } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useTheme } from '@/context/ThemeProvider'

export const InputBar = ({
    message,
    setMessage,
    sending,
    handleSend
}: InputBarProps) => {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    return (
        <View className={'px-4 pb-6 pt-4 bg-white/10 dark:bg-black/10 backdrop-blur-sm border-t border-white/20 dark:border-gray-700/30'}>
            <View className={'flex-row items-center bg-white/20 dark:bg-black/20 backdrop-blur-sm border border-white/30 dark:border-gray-600/30 rounded-3xl px-4 py-3'}>
                <TextInput
                    className={'flex-1 text-primary px-3 py-2 font-medium'}
                    placeholder='Ketik pesan...'
                    placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
                    value={message}
                    onChangeText={setMessage}
                    multiline
                    maxLength={1000}
                />
                <TouchableOpacity
                    onPress={handleSend}
                    className={`h-11 w-11 rounded-full items-center justify-center ${sending ? 'bg-accent-blue-500' : message.trim() ? 'bg-accent-blue-600' : 'bg-gray-400'
                        }`}
                    disabled={!message.trim() || sending}
                >
                    {sending ? (
                        <ActivityIndicator size={'small'} color={'#fff'} />
                    ) : (
                        <Ionicons name="send" size={20} color="#fff" />
                    )}
                </TouchableOpacity>
            </View>
        </View>
    )
}
