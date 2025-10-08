import React from 'react'

import { View, Text, TextInput, TouchableOpacity } from 'react-native'

import { useTheme } from '@/context/ThemeProvider'

export default function FormFields({ displayName, setDisplayName, loading, handleSave }: FormFieldsProps) {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    return (
        <View className="px-4 mt-6">
            <View className="rounded-xl p-4 mb-4">
                <Text className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Display Name</Text>
                <TextInput
                    value={displayName}
                    onChangeText={setDisplayName}
                    placeholder="Enter your display name"
                    placeholderTextColor={isDark ? '#9CA3AF' : '#6B7280'}
                    className={`text-base pb-2 ${isDark ? 'text-gray-100 border-b border-gray-800' : 'text-gray-800 border-b border-gray-200'}`}
                />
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
    )
}