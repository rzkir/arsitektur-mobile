import { View, Text, TouchableOpacity, Image } from 'react-native'

import React from 'react'

import { LinearGradient } from 'expo-linear-gradient'

import { MotiView } from 'moti'

import { formatDate } from '@/hooks/formatDate'

interface HeroBannerProps {
    latestBlog: any | null
    router: any
}

const HeroBanner = React.memo(({ latestBlog, router }: HeroBannerProps) => {
    return (
        <MotiView
            from={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 600, delay: 200 }}
            className="mx-2 mt-4 mb-6"
        >
            <TouchableOpacity
                onPress={() => latestBlog && router.push(`/blog/${latestBlog.slug}`)}
                className="relative rounded-2xl overflow-hidden"
            >
                <Image
                    source={{ uri: latestBlog?.thumbnail }}
                    className="w-full aspect-[4/3]"
                    resizeMode="cover"
                />
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.7)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
                />
                <View className="absolute bottom-4 left-4 right-4">
                    <Text className="text-white text-lg font-bold mb-1" numberOfLines={2}>
                        {latestBlog?.title || 'Latest Article'}
                    </Text>
                    <Text className="text-white text-sm opacity-90 mb-2" numberOfLines={2}>
                        {latestBlog?.description || 'Discover the latest insights and stories'}
                    </Text>
                    <Text className="text-white text-xs opacity-75">
                        {latestBlog?.createdAt ? formatDate(latestBlog.createdAt) : ''}
                    </Text>
                </View>
            </TouchableOpacity>
        </MotiView>
    )
});

HeroBanner.displayName = 'HeroBanner';

export default HeroBanner;