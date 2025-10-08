import React from 'react'

import { Text } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { MotiView } from 'moti'

export const EmptyState: React.FC = () => (
    <MotiView
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'timing', duration: 600 }}
        className="flex-1 items-center justify-center h-[70vh]"
    >
        <MotiView
            from={{ scale: 0, rotate: '-10deg' }}
            animate={{ scale: 1, rotate: '0deg' }}
            transition={{ type: 'spring', delay: 200 }}
        >
            <Ionicons name="chatbubbles-outline" size={48} color="#9ca3af" />
        </MotiView>
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500, delay: 400 }}
        >
            <Text className="text-secondary mt-2 text-center">
                No conversations yet
            </Text>
        </MotiView>
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500, delay: 600 }}
        >
            <Text className="text-tertiary text-sm mt-1 text-center">
                Start a conversation by tapping the + button
            </Text>
        </MotiView>
    </MotiView>
)
