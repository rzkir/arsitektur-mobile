import React from 'react'

import { View, FlatList, DimensionValue } from 'react-native'

import { MotiView } from 'moti'

import { useTheme } from '@/context/ThemeProvider'

const SkeletonBox = ({ width, height, className = '', delay = 0, isDark = true }: { width: DimensionValue, height: DimensionValue, className?: string, delay?: number, isDark?: boolean }) => (
    <MotiView
        from={{ opacity: 0.3 }}
        animate={{ opacity: 0.7 }}
        transition={{
            type: 'timing',
            duration: 1000,
            delay,
            loop: true,
            repeatReverse: true,
        }}
        className={`${isDark ? 'bg-zinc-800' : 'bg-gray-200'} rounded-lg ${className}`}
        style={{ width, height }}
    />
)

export default function AllBlogSkelaton() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'
    const placeholderItems = Array.from({ length: 5 }).map((_, index) => index)

    const renderSkeletonItem = ({ item, index }: { item: number, index: number }) => (
        <MotiView
            from={{ opacity: 0, translateX: -20 }}
            animate={{ opacity: 1, translateX: 0 }}
            transition={{ type: 'timing', duration: 500, delay: 800 + (index * 100) }}
        >
            <View className={`${isDark ? 'bg-background border-gray-700' : 'bg-white border-gray-200'} border-b`}>
                <View className="flex-row p-4">
                    <View className="flex-1 pr-3">
                        {/* Author section */}
                        <View className="flex-row items-center mb-3">
                            <SkeletonBox width={24} height={24} className="rounded-full mr-2" isDark={isDark} />
                            <SkeletonBox width={80} height={14} isDark={isDark} />
                        </View>

                        {/* Title */}
                        <SkeletonBox width={'90%'} height={16} className="mb-3" isDark={isDark} />
                        <SkeletonBox width={'70%'} height={16} className="mb-3" isDark={isDark} />
                        <SkeletonBox width={'50%'} height={16} className="mb-3" isDark={isDark} />

                        {/* Date */}
                        <SkeletonBox width={60} height={12} isDark={isDark} />
                    </View>

                    {/* Thumbnail */}
                    <View className="w-32">
                        <SkeletonBox width={'100%'} height={96} className="rounded-lg" isDark={isDark} />
                    </View>
                </View>
            </View>
        </MotiView>
    )

    return (
        <View className={`flex-1 ${isDark ? 'bg-background' : 'bg-gray-50'}`}>
            {/* Fixed Header */}
            <MotiView
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 600 }}
                className={`border-b ${isDark ? 'border-gray-700' : 'border-gray-300'} px-2 py-3 flex-row items-center justify-between`}
            >
                <SkeletonBox width={40} height={40} className="rounded-full" isDark={isDark} />
                <SkeletonBox width={80} height={20} isDark={isDark} />
                <SkeletonBox width={40} height={40} className="rounded-full" isDark={isDark} />
            </MotiView>

            {/* Scrollable Content */}
            <FlatList
                data={placeholderItems}
                keyExtractor={(item) => item.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={renderSkeletonItem}
                ListHeaderComponent={() => (
                    <>
                        {/* Hero Banner */}
                        <MotiView
                            from={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'timing', duration: 600, delay: 200 }}
                            className="mx-2 mt-4 mb-6"
                        >
                            <View className="relative rounded-2xl overflow-hidden">
                                <SkeletonBox width={'100%'} height={200} className="rounded-2xl" isDark={isDark} />
                                <View className="absolute bottom-4 left-4 right-4">
                                    <SkeletonBox width={'90%'} height={20} className="mb-1" isDark={isDark} />
                                    <SkeletonBox width={'70%'} height={16} className="mb-2" isDark={isDark} />
                                    <SkeletonBox width={'40%'} height={12} isDark={isDark} />
                                </View>
                            </View>
                        </MotiView>

                        {/* Sort Section */}
                        <MotiView
                            from={{ opacity: 0, translateY: 20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 600, delay: 400 }}
                            className="px-4 mb-4"
                        >
                            <View className="flex-row items-center justify-between">
                                <SkeletonBox width={60} height={16} isDark={isDark} />
                                <SkeletonBox width={80} height={36} className="rounded-xl" isDark={isDark} />
                            </View>
                        </MotiView>
                    </>
                )}
                contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 20 }}
            />
        </View>
    )
}