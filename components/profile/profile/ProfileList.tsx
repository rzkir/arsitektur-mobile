import React from 'react'

import { Text, View, TouchableOpacity } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

export function ListItem({ icon, label, value, onPress, theme }: ListItemProps) {
    const isDark = theme === 'dark'
    return (
        <TouchableOpacity
            activeOpacity={0.6}
            onPress={onPress}
            className={`mx-4 mb-3 rounded-2xl ${isDark ? 'bg-card' : 'bg-white'} shadow-sm border ${isDark ? 'border-card-border' : 'border-gray-100'}`}
            style={{
                shadowColor: isDark ? '#000' : '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: isDark ? 0.3 : 0.1,
                shadowRadius: 8,
                elevation: 3,
            }}
        >
            <View className="flex-row items-center justify-between px-5 py-4">
                <View className="flex-row items-center gap-4">
                    <View className={`w-10 h-10 rounded-xl items-center justify-center ${isDark ? 'bg-accent-blue-600/20' : 'bg-accent-blue-500/10'}`}>
                        {icon}
                    </View>
                    <Text className={`text-base font-medium ${isDark ? 'text-primary' : 'text-gray-800'}`}>{label}</Text>
                </View>
                <View className="flex-row items-center gap-2">
                    {value ? (
                        <Text className={`text-sm font-medium px-3 py-1.5 rounded-full ${isDark ? 'bg-accent-blue-600/20 text-accent-blue-400' : 'bg-accent-blue-500/10 text-accent-blue-600'}`}>
                            {value}
                        </Text>
                    ) : null}
                    <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={isDark ? '#71717a' : '#9CA3AF'}
                    />
                </View>
            </View>
        </TouchableOpacity>
    )
}
