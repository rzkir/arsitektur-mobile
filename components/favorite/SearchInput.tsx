import { View, TextInput, TouchableOpacity } from 'react-native'

import React from 'react'

import { Ionicons } from '@expo/vector-icons'

import { MotiView } from 'moti'

export default function SearchInput({
    searchQuery,
    onSearch,
    onClear,
    isDark,
    showSearch
}: SearchInputProps) {
    if (!showSearch) return null

    return (
        <MotiView
            from={{ opacity: 0, translateY: -10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            className="px-4 mb-4"
        >
            <View className={`flex-row items-center px-4 py-3 rounded-xl ${isDark ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-gray-200'} border`}>
                <Ionicons
                    name="search"
                    size={18}
                    color={isDark ? "#a1a1aa" : "#6b7280"}
                />
                <TextInput
                    value={searchQuery}
                    onChangeText={onSearch}
                    placeholder="Cari properti favorit..."
                    placeholderTextColor={isDark ? "#a1a1aa" : "#6b7280"}
                    className={`flex-1 ml-3 ${isDark ? 'text-white' : 'text-gray-900'} text-base`}
                    autoFocus
                />
                {searchQuery.length > 0 && (
                    <TouchableOpacity
                        onPress={onClear}
                        className="ml-2"
                    >
                        <Ionicons
                            name="close-circle"
                            size={20}
                            color={isDark ? "#a1a1aa" : "#6b7280"}
                        />
                    </TouchableOpacity>
                )}
            </View>
        </MotiView>
    )
}