import React from 'react';

import { View, Text, ScrollView, TouchableOpacity, TextInput, Image } from 'react-native';

import { useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import { MotiView } from 'moti';

import BlogCard from '@/components/blog/blog/BlogCard';

import { useTheme } from '@/context/ThemeProvider';

import { formatDate } from '@/hooks/formatDate';

import { useStateSearch } from '@/components/blog/search/lib/useStateSearch';

export default function ContentLayout({ initialQuery = '' }: ContentLayoutProps) {
    const router = useRouter();
    const { theme } = useTheme();

    const {
        searchQuery,
        filteredBlogs,
        latestBlogs,
        loading,
        selectedBlog,
        activeTab,
        isGridView,
        setSelectedBlog,
        setActiveTab,
        handleSearch,
        clearSearch
    } = useStateSearch(initialQuery);

    const handleBlogPress = (blogId: string) => {
        router.push(`/blog/${blogId}`);
    };

    return (
        <>
            {/* Search Bar */}
            <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 600, delay: 200 }}
                className="border-b border-gray-300 dark:border-gray-700 px-2 py-3"
            >
                <View className="flex-row items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-3 border border-gray-300 dark:border-gray-700">
                    <Ionicons name="search" size={20} color={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                    <TextInput
                        value={searchQuery}
                        onChangeText={handleSearch}
                        placeholder="Search articles..."
                        placeholderTextColor={theme === 'dark' ? '#9CA3AF' : '#6B7280'}
                        className="flex-1 ml-3 text-primary text-base"
                        autoFocus
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={clearSearch} className="ml-2">
                            <Ionicons name="close-circle" size={20} color={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                        </TouchableOpacity>
                    )}
                </View>
            </MotiView>

            {/* Content */}
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Results Header */}
                {(filteredBlogs.length > 0 || (!searchQuery.trim() && latestBlogs.length > 0)) && (
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 600, delay: 400 }}
                        className="px-4 py-4"
                    >
                        <View className="flex-row items-center justify-between">
                            <View className="flex-1">
                                <Text className="text-sm text-gray-600 dark:text-gray-400">
                                    {loading ? 'Loading...' :
                                        searchQuery.trim() ?
                                            `${filteredBlogs.length.toLocaleString()} articles found` :
                                            'Latest articles'
                                    }
                                </Text>
                                {selectedBlog && (
                                    <Text className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                                        1 article selected
                                    </Text>
                                )}
                            </View>

                            <View className="flex-row items-center">
                                {selectedBlog && (
                                    <TouchableOpacity
                                        onPress={() => setSelectedBlog(null)}
                                        className="p-2 mr-2 bg-red-100 dark:bg-red-900/20 rounded-lg"
                                    >
                                        <Ionicons
                                            name="close"
                                            size={20}
                                            color="#DC2626"
                                        />
                                    </TouchableOpacity>
                                )}

                                <TouchableOpacity
                                    onPress={() => setActiveTab('list')}
                                    className={`p-2 mr-2 rounded-lg ${activeTab === 'list' ? 'bg-accent-blue-500' : 'bg-chip-inactive'}`}
                                >
                                    <Ionicons
                                        name="list"
                                        size={20}
                                        color={activeTab === 'list' ? '#ffffff' : (theme === 'dark' ? '#a1a1aa' : '#71717a')}
                                    />
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => setActiveTab('grid')}
                                    className={`p-2 rounded-lg ${activeTab === 'grid' ? 'bg-accent-blue-500' : 'bg-chip-inactive'}`}
                                >
                                    <Ionicons
                                        name="grid"
                                        size={20}
                                        color={activeTab === 'grid' ? '#ffffff' : (theme === 'dark' ? '#a1a1aa' : '#71717a')}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </MotiView>
                )}

                {loading ? (
                    <View className="py-8">
                        <Text className="text-center text-gray-500 dark:text-gray-400">Loading articles...</Text>
                    </View>
                ) : (filteredBlogs.length > 0 || (!searchQuery.trim() && latestBlogs.length > 0)) ? (
                    isGridView ? (
                        // Grid View
                        <View className="flex-row flex-wrap justify-between px-2">
                            {(searchQuery.trim() ? filteredBlogs : latestBlogs).map((blog, index) => (
                                <MotiView
                                    key={blog.id}
                                    from={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ type: 'timing', duration: 500, delay: 100 + (index * 50) }}
                                    className="w-[48%] mb-4"
                                >
                                    <TouchableOpacity
                                        onPress={() => handleBlogPress(blog.id)}
                                        className={`rounded-xl shadow-sm border overflow-hidden ${selectedBlog === blog.id
                                            ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 dark:border-blue-400'
                                            : 'bg-white dark:bg-card border-gray-200 dark:border-card-border'
                                            }`}
                                    >
                                        <View className="relative">
                                            <Image
                                                source={{ uri: blog.thumbnail }}
                                                className="w-full aspect-[3/2]"
                                            />
                                            {selectedBlog === blog.id && (
                                                <View className="absolute top-2 right-2 bg-blue-500 rounded-full p-1">
                                                    <Ionicons
                                                        name="checkmark"
                                                        size={16}
                                                        color="white"
                                                    />
                                                </View>
                                            )}
                                        </View>
                                        <View className="p-3">
                                            <View className="flex-row items-center mb-2">
                                                <Image
                                                    source={{ uri: blog.author.photoURL }}
                                                    className="w-5 h-5 rounded-full mr-2"
                                                />
                                                <Text className="text-xs font-medium text-gray-800 dark:text-gray-200 flex-1" numberOfLines={1}>
                                                    {blog.author.name}
                                                </Text>
                                            </View>
                                            <Text className="text-sm font-semibold text-gray-900 dark:text-white mb-2 leading-4" numberOfLines={2}>
                                                {blog.title}
                                            </Text>
                                            <Text className="text-xs text-gray-500 dark:text-gray-400">
                                                {formatDate(blog.createdAt)}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                </MotiView>
                            ))}
                        </View>
                    ) : (
                        // List View
                        <View>
                            {(searchQuery.trim() ? filteredBlogs : latestBlogs).map((blog, index) => (
                                <MotiView
                                    key={blog.id}
                                    from={{ opacity: 0, translateX: -20 }}
                                    animate={{
                                        opacity: 1,
                                        translateX: 0,
                                        scale: selectedBlog === blog.id ? 1.02 : 1
                                    }}
                                    transition={{ type: 'timing', duration: 500, delay: 100 + (index * 100) }}
                                >
                                    <TouchableOpacity
                                        onPress={() => handleBlogPress(blog.id)}
                                        className={`rounded-xl ${selectedBlog === blog.id
                                            ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500 dark:border-blue-400'
                                            : 'bg-transparent'
                                            }`}
                                    >
                                        <BlogCard
                                            blog={blog}
                                            onMoreOptions={(blogId) => console.log('More options for blog:', blogId)}
                                        />
                                    </TouchableOpacity>
                                </MotiView>
                            ))}
                        </View>
                    )
                ) : (
                    <View className="py-8 px-4">
                        <View className="items-center">
                            <View className="w-24 h-24 mb-4">
                                <Ionicons
                                    name="search-outline"
                                    size={96}
                                    color={theme === 'dark' ? '#6B7280' : '#9CA3AF'}
                                />
                            </View>
                            <Text className="text-center text-gray-500 dark:text-gray-400 text-lg font-medium mb-2">
                                {searchQuery ? `No articles found for "${searchQuery}"` : 'No articles available'}
                            </Text>
                            <Text className="text-center text-gray-400 dark:text-gray-500 text-sm">
                                {searchQuery ? 'Try a different search term' : 'Check back later for new content'}
                            </Text>
                        </View>
                    </View>
                )}
            </ScrollView>
        </>
    );
}