import { View, Text, TouchableOpacity } from 'react-native'

import React from 'react'

import { Ionicons } from '@expo/vector-icons'

import { MotiView } from 'moti'

export default function SortSection({
    sortBy,
    showSortOptions,
    sortOptions,
    handleSortChange,
    toggleSortOptions
}: SortSectionProps) {
    return (
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 600, delay: 400 }}
            className="px-2 mb-4"
        >
            <View className="flex-row items-center justify-between">
                <Text className="text-base font-semibold text-primary">Sort by</Text>
                <TouchableOpacity
                    onPress={toggleSortOptions}
                    className="flex-row items-center bg-accent-blue-600 px-3 py-2 rounded-xl"
                >
                    <Text className="text-white font-medium mr-2">{sortBy}</Text>
                    <Ionicons name="chevron-down" size={16} color="white" />
                </TouchableOpacity>
            </View>

            {/* Sort Options Dropdown */}
            {showSortOptions && (
                <MotiView
                    from={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'timing', duration: 200 }}
                    className="mt-2 border border-gray-300 dark:border-gray-700 rounded-xl"
                >
                    {sortOptions.map((option) => (
                        <TouchableOpacity
                            key={option}
                            onPress={() => {
                                handleSortChange(option);
                            }}
                            className="px-2 py-3 border-b border-card-border last:border-b-0"
                        >
                            <Text className={`font-medium ${sortBy === option ? 'text-accent-blue-600' : 'text-primary'
                                }`}>
                                {option}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </MotiView>
            )}
        </MotiView>
    )
}