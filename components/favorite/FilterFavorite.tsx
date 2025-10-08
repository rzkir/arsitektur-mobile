import { View, Text, TouchableOpacity } from 'react-native'

import React from 'react'

import { Ionicons } from '@expo/vector-icons'

import { MotiView } from 'moti'

export default function FilterFavorite({
    selectedFilter,
    viewMode,
    isDark,
    onFilterPress,
    onViewModeChange
}: FilterFavoriteProps) {
    return (
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 600, delay: 100 }}
            className="px-4 mb-4"
        >
            <View className="flex-row justify-between items-center">
                {/* Category Button */}
                <TouchableOpacity
                    onPress={onFilterPress}
                    className={`flex-row items-center px-4 py-3 rounded-xl ${isDark ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-gray-200'} border`}
                >
                    <Ionicons
                        name="filter"
                        size={18}
                        color={isDark ? "#a1a1aa" : "#6b7280"}
                    />
                    <Text className={`${isDark ? 'text-white' : 'text-gray-900'} text-sm font-semibold ml-2`}>
                        {selectedFilter}
                    </Text>
                    <Ionicons
                        name="chevron-down"
                        size={16}
                        color={isDark ? "#a1a1aa" : "#6b7280"}
                    />
                </TouchableOpacity>

                {/* View Toggle Buttons */}
                <View className={`flex-row rounded-lg ${isDark ? 'bg-zinc-800' : 'bg-gray-100'} p-1`}>
                    <TouchableOpacity
                        onPress={() => onViewModeChange('list')}
                        className={`px-3 py-1.5 rounded-md ${viewMode === 'list' ? 'bg-accent-blue-600' : ''}`}
                    >
                        <Ionicons
                            name="list"
                            size={16}
                            color={viewMode === 'list' ? "white" : (isDark ? "white" : "black")}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => onViewModeChange('grid')}
                        className={`px-3 py-1.5 rounded-md ${viewMode === 'grid' ? 'bg-accent-blue-600' : ''}`}
                    >
                        <Ionicons
                            name="grid"
                            size={16}
                            color={viewMode === 'grid' ? "white" : (isDark ? "white" : "black")}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        </MotiView>
    )
}