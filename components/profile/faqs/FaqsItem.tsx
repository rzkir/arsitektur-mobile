import React from 'react'

import { View, Text, TouchableOpacity, LayoutAnimation } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

export default function FaqsItem({ faq, isExpanded, onToggle, getThemeColor, isDark }: FaqsItemProps) {
    const handleToggle = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
        onToggle(faq.id)
    }

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleToggle}
            className="mb-4 rounded-2xl border"
            style={{
                backgroundColor: getThemeColor('card'),
                borderColor: getThemeColor('border'),
                shadowColor: isDark ? '#000' : '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: isDark ? 0.3 : 0.05,
                shadowRadius: 4,
                elevation: 2,
            }}
        >
            <View className="p-5">
                <View className="flex-row items-center justify-between">
                    <View className="flex-1 mr-4">
                        <View className="flex-row items-center mb-2">
                            <View
                                className="px-2 py-1 rounded-md mr-3"
                                style={{ backgroundColor: `${getThemeColor('accent-blue-500')}15` }}
                            >
                                <Text
                                    className="text-xs font-medium"
                                    style={{ color: getThemeColor('accent-blue-500') }}
                                >
                                    {faq.category}
                                </Text>
                            </View>
                        </View>
                        <Text className="text-base font-semibold text-primary leading-5">
                            {faq.question}
                        </Text>
                    </View>
                    <View
                        className="w-8 h-8 rounded-full items-center justify-center"
                        style={{ backgroundColor: `${getThemeColor('accent-blue-500')}10` }}
                    >
                        <Ionicons
                            name={isExpanded ? "chevron-up" : "chevron-down"}
                            size={16}
                            color={getThemeColor('accent-blue-500')}
                        />
                    </View>
                </View>

                {isExpanded && (
                    <View className="mt-4 pt-4 border-t" style={{ borderColor: getThemeColor('border') }}>
                        <Text className="text-sm text-secondary leading-6">
                            {faq.answer}
                        </Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    )
}