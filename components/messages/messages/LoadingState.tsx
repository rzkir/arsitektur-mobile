import React from 'react'

import { View, Text } from 'react-native'

import { MotiView } from 'moti'

import { useTheme } from '@/context/ThemeProvider'

export const LoadingState: React.FC = () => {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    return (
        <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 300 }}
            className="flex-1 px-4 py-6"
        >
            {/* Header Skeleton */}
            <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 400, delay: 100 }}
                className="mb-6"
            >
                <View className={`h-8 w-48 rounded-lg ${isDark ? 'bg-white/10' : 'bg-gray-200'} mb-2`} />
                <View className={`h-4 w-32 rounded ${isDark ? 'bg-white/5' : 'bg-gray-100'}`} />
            </MotiView>

            {/* Conversation Items Skeleton */}
            {[1, 2, 3, 4, 5].map((index) => (
                <MotiView
                    key={index}
                    from={{ opacity: 0, translateX: -20 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{
                        type: 'timing',
                        duration: 300,
                        delay: 150 + (index * 100)
                    }}
                    className="mb-4"
                >
                    <View className={`flex-row items-center p-4 rounded-2xl ${isDark ? 'bg-white/5' : 'bg-white'} shadow-sm`}>
                        {/* Avatar Skeleton */}
                        <MotiView
                            from={{ scale: 0.8, opacity: 0.3 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{
                                type: 'timing',
                                duration: 800,
                                delay: 200 + (index * 100),
                                loop: true,
                                repeatReverse: true
                            }}
                        >
                            <View className={`w-12 h-12 rounded-full ${isDark ? 'bg-white/10' : 'bg-gray-200'} mr-3`} />
                        </MotiView>

                        {/* Content Skeleton */}
                        <View className="flex-1">
                            {/* Name */}
                            <MotiView
                                from={{ width: 0 }}
                                animate={{ width: Math.random() * 100 + 80 }}
                                transition={{
                                    type: 'timing',
                                    duration: 1000,
                                    delay: 300 + (index * 100),
                                    loop: true,
                                    repeatReverse: true
                                }}
                                className={`h-4 rounded mb-2 ${isDark ? 'bg-white/10' : 'bg-gray-200'}`}
                            />

                            {/* Last Message */}
                            <MotiView
                                from={{ width: 0 }}
                                animate={{ width: Math.random() * 60 + 120 }}
                                transition={{
                                    type: 'timing',
                                    duration: 1200,
                                    delay: 400 + (index * 100),
                                    loop: true,
                                    repeatReverse: true
                                }}
                                className={`h-3 rounded ${isDark ? 'bg-white/5' : 'bg-gray-100'}`}
                            />
                        </View>

                        {/* Time & Status Skeleton */}
                        <View className="items-end">
                            <MotiView
                                from={{ scale: 0.8, opacity: 0.3 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{
                                    type: 'timing',
                                    duration: 600,
                                    delay: 500 + (index * 100),
                                    loop: true,
                                    repeatReverse: true
                                }}
                            >
                                <View className={`w-8 h-3 rounded mb-2 ${isDark ? 'bg-white/5' : 'bg-gray-100'}`} />
                            </MotiView>
                            <View className={`w-6 h-6 rounded-full ${isDark ? 'bg-blue-500/20' : 'bg-blue-100'}`} />
                        </View>
                    </View>
                </MotiView>
            ))}

            {/* Bottom Loading Indicator */}
            <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 400, delay: 800 }}
                className="items-center mt-6"
            >
                <View className="flex-row items-center space-x-2">
                    {[0, 1, 2].map((index) => (
                        <MotiView
                            key={index}
                            from={{ scale: 0.5, opacity: 0.3 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{
                                type: 'timing',
                                duration: 600,
                                delay: index * 200,
                                loop: true,
                                repeatReverse: true
                            }}
                        >
                            <View className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-400' : 'bg-blue-500'}`} />
                        </MotiView>
                    ))}
                </View>
                <Text className={`text-sm mt-2 ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
                    Loading conversations...
                </Text>
            </MotiView>
        </MotiView>
    )
}
