import React, { useMemo } from 'react';

import { Text, TouchableOpacity, ActivityIndicator, FlatList, View } from 'react-native';

import { useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import { MotiView } from 'moti';

import BlogCard from '@/components/blog/blog/BlogCard';

import { useTheme } from '@/context/ThemeProvider';

import AllBlogSkelaton from "@/components/blog/all-blog/AllBlogSkelaton"

import HeroBanner from "@/components/blog/all-blog/HeroBanner"

import SortSection from "@/components/blog/all-blog/SortSection"

import { useStateAllBlog } from '@/components/blog/all-blog/lib/useStateAllBlog';

export default function AllBlog() {
    const router = useRouter();
    const { theme } = useTheme();

    const {
        sortedBlogs,
        latestBlog,
        loading,
        loadingMore,
        sortBy,
        showSortOptions,
        sortOptions,
        loadMoreBlogs,
        handleSortChange,
        toggleSortOptions,
    } = useStateAllBlog();

    const headerComponent = useMemo(() => (
        <>
            <HeroBanner latestBlog={latestBlog} router={router} />

            <SortSection
                sortBy={sortBy}
                showSortOptions={showSortOptions}
                sortOptions={sortOptions}
                handleSortChange={handleSortChange}
                toggleSortOptions={toggleSortOptions}
            />
        </>
    ), [latestBlog, router, sortBy, showSortOptions, sortOptions, handleSortChange, toggleSortOptions]);

    if (loading) {
        return (
            <AllBlogSkelaton />
        )
    }

    return (
        <View className="flex-1">
            {/* Fixed Header */}
            <MotiView
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 600 }}
                className="border-b border-gray-300 dark:border-gray-700 px-2 py-3 flex-row items-center justify-between"
            >
                <TouchableOpacity onPress={() => router.back()} className="p-2">
                    <Ionicons name="arrow-back" size={24} color={theme === 'dark' ? '#ffffff' : '#111827'} />
                </TouchableOpacity>

                <Text className="text-lg font-bold text-primary">Semua Blog</Text>

                <TouchableOpacity
                    onPress={() => router.push('/blog/search')}
                    className="p-2"
                >
                    <Ionicons name="search" size={24} color={theme === 'dark' ? '#ffffff' : '#111827'} />
                </TouchableOpacity>
            </MotiView>

            {/* Scrollable Content */}
            <FlatList
                data={sortedBlogs}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                onEndReached={loadMoreBlogs}
                onEndReachedThreshold={0.1}
                ListHeaderComponent={headerComponent}
                renderItem={({ item, index }) => (
                    <MotiView
                        from={{ opacity: 0, translateX: -20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ type: 'timing', duration: 500, delay: 800 + (index * 100) }}
                    >
                        <BlogCard blog={item} />
                    </MotiView>
                )}
                ListFooterComponent={() => (
                    loadingMore ? (
                        <MotiView
                            from={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ type: 'timing', duration: 300 }}
                            className="py-4 items-center"
                        >
                            <ActivityIndicator
                                size="small"
                                color={theme === 'dark' ? '#ffffff' : '#111827'}
                            />
                            <Text className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                                Loading more...
                            </Text>
                        </MotiView>
                    ) : null
                )}
                contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 20 }}
            />
        </View>
    );
}