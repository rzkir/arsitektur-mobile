import React from 'react';

import { View, Text, Image, TouchableOpacity } from 'react-native';

import { useRouter } from 'expo-router';

import { formatDate } from '@/hooks/formatDate';

export default function BlogCard({ blog }: { blog: BlogsItem }) {
    const router = useRouter();

    const handlePress = () => {
        router.push(`/blog/${blog.slug}`);
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            className="flex-row p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-background"
        >
            <View className="flex-1 pr-3">
                <View className="flex-row items-center mb-3">
                    <Image
                        source={{ uri: blog.author.photoURL }}
                        className="w-6 h-6 rounded-full mr-2"
                    />
                    <Text className="text-sm font-medium text-gray-800 dark:text-gray-200">{blog.author.name}</Text>
                </View>

                <Text className="text-base font-semibold text-gray-900 dark:text-white mb-3 leading-5" numberOfLines={3}>
                    {blog.title}
                </Text>

                <Text className="text-xs text-gray-500 dark:text-gray-400">{formatDate(blog.createdAt)}</Text>
            </View>

            <View className="w-32">
                <Image
                    source={{ uri: blog.thumbnail }}
                    className="w-full aspect-[3/2] rounded-lg mb-2"
                />
            </View>
        </TouchableOpacity>
    );
}