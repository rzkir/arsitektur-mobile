import React from 'react'

import {
    View,
    Text,
    ScrollView,
    Image,
    TouchableOpacity,
    Platform,
    useColorScheme
} from 'react-native'

import { useLocalSearchParams, useRouter } from 'expo-router'

import { Ionicons } from '@expo/vector-icons'

import { BlurView } from 'expo-blur'

import { formatDate } from '@/hooks/formatDate';

import ArticleContent from '@/components/blog/details/ContentBlog'

import ShareModal from '@/components/blog/details/ShareModal'

import LoadingOverlay from '@/components/blog/details/LoadingOverlay'

import BlogNotfound from '@/components/blog/details/BlogNotfound'

import { useBlogDetails } from '@/components/blog/details/lib/useStateBlogDetails'

export default function BlogsDetails() {
    const { slug } = useLocalSearchParams<{ slug: string }>()
    const router = useRouter()
    const colorScheme = useColorScheme()
    const isDark = colorScheme === 'dark'

    const {
        blogData,
        loading,
        error,
        scrollY,
        setScrollY,
        showShareModal,
        handleShare,
        closeShareModal
    } = useBlogDetails(slug)

    if (loading) {
        return (
            <LoadingOverlay title={typeof slug === 'string' ? slug : undefined} />
        )
    }

    if (error || !blogData) {
        return (
            <BlogNotfound />
        )
    }

    return (
        <View className={`flex-1 ${isDark ? 'bg-zinc-900' : 'bg-gray-50'}`}>
            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
                onScroll={(e) => setScrollY(e.nativeEvent.contentOffset.y)}
                scrollEventThrottle={16}
            >
                {/* Hero Image */}
                <View className="relative">
                    <Image
                        source={{ uri: blogData.thumbnail }}
                        className="w-full aspect-[4/3]"
                        resizeMode="cover"
                    />
                </View>

                {/* Article Content */}
                <View className="px-4 py-6">
                    {/* Title */}
                    <Text className="text-primary text-2xl font-bold leading-tight mb-4">
                        {blogData.title}
                    </Text>

                    {/* Author Section */}
                    <View className="flex-row items-center justify-between mb-6">
                        <View className="flex-row items-center flex-1">
                            <Image
                                source={{ uri: blogData.author.photoURL }}
                                className="w-12 h-12 rounded-full mr-3"
                                style={{ aspectRatio: 1 }}
                            />
                            <View className="flex-1">
                                <Text className="text-primary font-semibold text-base">
                                    {blogData.author.name}
                                </Text>

                                <Text className="text-secondary text-sm">
                                    {formatDate(blogData.createdAt)}
                                </Text>
                            </View>
                        </View>
                        <TouchableOpacity className="bg-amber-600 px-4 py-2 rounded-lg">
                            <Text className="text-white font-semibold text-sm">Follow</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Article Description */}
                    <Text className="text-primary text-base leading-6 mb-6">
                        {blogData.description}
                    </Text>

                    {/* Article Content */}
                    <View className="mb-4">
                        <ArticleContent html={blogData.content} />
                    </View>

                    {/* Related Articles */}
                    <View>
                        <Text className="text-primary text-xl font-bold mb-4">
                            More Articles Like This
                        </Text>

                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {blogData.related.map((article: BlogRelatedItem) => (
                                <TouchableOpacity
                                    key={article.id}
                                    className="mr-4 w-48"
                                    onPress={() => router.push(`/blog/${article.slug}`)}
                                >
                                    <Image
                                        source={{ uri: article.thumbnail }}
                                        className="w-full rounded-lg mb-2"
                                        style={{ aspectRatio: 16 / 9 }}
                                        resizeMode="cover"
                                    />
                                    <Text className="text-primary font-semibold text-sm leading-tight">
                                        {article.title}
                                    </Text>
                                    <Text className="text-secondary text-xs mt-1">
                                        {formatDate(article.createdAt)}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </View>
            </ScrollView>

            {/* Persistent sticky top actions overlay */}
            <BlurView
                className={`absolute top-0 left-0 right-0 z-50 py-2 pb-2 rounded-b-3xl overflow-hidden ${isDark ? 'bg-black/40' : 'bg-white/40'}`}
                tint={isDark ? 'dark' : 'light'}
                intensity={Math.floor(Math.min(scrollY / 120, 1) * 80)}
                experimentalBlurMethod={Platform.OS === 'android' ? 'dimezisBlurView' : undefined}
            >
                <View className='px-4 flex-row justify-between'>
                    <TouchableOpacity onPress={() => router.back()} className={`h-10 w-10 rounded-full items-center justify-center border ${isDark ? 'border-white/10 bg-black/45' : 'border-gray-300/20 bg-white/45'} shadow-md`}>
                        <Ionicons name='chevron-back' size={22} color={isDark ? '#ffffff' : '#000000'} />
                    </TouchableOpacity>

                    <View className='flex-row gap-2'>
                        <TouchableOpacity onPress={handleShare} className={`h-10 w-10 rounded-full items-center justify-center border ${isDark ? 'border-white/10 bg-black/45' : 'border-gray-300/20 bg-white/45'} shadow-md`}>
                            <Ionicons name='share-outline' size={22} color={isDark ? '#ffffff' : '#000000'} />
                        </TouchableOpacity>
                    </View>
                </View>
            </BlurView>

            {/* Share Modal */}
            <ShareModal
                visible={showShareModal}
                onClose={closeShareModal}
                data={blogData}
            />
        </View>
    )
}