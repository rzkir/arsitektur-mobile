import React from 'react'

import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native'

import { useRouter } from 'expo-router'

import { Ionicons } from '@expo/vector-icons'

import { MotiView } from 'moti'

import LottieView from 'lottie-react-native'

import Favorite from "@/assets/Properties/favorite.json"

import FavoriteCard from '@/components/favorite/FavoriteCard'

export default function FavoriteList({
    loading,
    error,
    user,
    filteredProperties,
    viewMode,
    isDark,
    searchQuery,
    selectedFilter,
    onRetry,
    onPropertyPress,
    onRemoveFavorite
}: FavoriteListProps) {
    const router = useRouter()

    return (
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 600, delay: 200 }}
            className="flex-1 px-4"
        >
            {loading ? (
                <MotiView
                    from={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    className="flex-1 justify-center items-center py-20"
                >
                    <MotiView
                        from={{ rotate: '0deg' }}
                        animate={{ rotate: '360deg' }}
                        transition={{
                            type: 'timing',
                            duration: 2000,
                            loop: true
                        }}
                    >
                        <ActivityIndicator size="large" color="#3b82f6" />
                    </MotiView>
                    <MotiView
                        from={{ opacity: 0, translateY: 10 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 600, delay: 200 }}
                    >
                        <Text className={`${isDark ? 'text-white' : 'text-gray-900'} text-lg mt-4`}>
                            Memuat favorit...
                        </Text>
                    </MotiView>
                </MotiView>
            ) : error ? (
                <MotiView
                    from={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    className="flex-1 justify-center items-center py-20"
                >
                    <MotiView
                        from={{ scale: 0, rotate: '-10deg' }}
                        animate={{ scale: 1, rotate: '0deg' }}
                        transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                    >
                        <Ionicons name="alert-circle-outline" size={48} color={isDark ? "#ef4444" : "#dc2626"} />
                    </MotiView>
                    <MotiView
                        from={{ opacity: 0, translateY: 10 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 600, delay: 200 }}
                    >
                        <Text className={`${isDark ? 'text-white' : 'text-gray-900'} text-lg mt-4 text-center`}>
                            {error}
                        </Text>
                    </MotiView>
                    <MotiView
                        from={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 400 }}
                    >
                        <TouchableOpacity
                            onPress={onRetry}
                            className="bg-accent-blue-600 px-4 py-2 rounded-lg mt-4"
                        >
                            <Text className="text-white font-semibold">Coba Lagi</Text>
                        </TouchableOpacity>
                    </MotiView>
                </MotiView>
            ) : !user ? (
                <MotiView
                    from={{ opacity: 0, translateY: 30 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 700, delay: 200 }}
                    className="flex-1 items-center justify-center px-8"
                >
                    <MotiView
                        from={{ scale: 0, rotate: '180deg' }}
                        animate={{ scale: 1, rotate: '0deg' }}
                        transition={{ type: 'spring', delay: 400 }}
                        className="h-24 w-24 rounded-full items-center justify-center"
                    >
                        <Ionicons name="lock-closed" size={48} color={isDark ? "#ffffff" : "#0f172a"} />
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ type: 'timing', duration: 500, delay: 600 }}
                    >
                        <Text className="text-2xl font-bold text-primary text-center">
                            Login Diperlukan
                        </Text>
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ type: 'timing', duration: 500, delay: 700 }}
                    >
                        <View className={'rounded-2xl p-6 mx-4'}>
                            <Text className="text-secondary text-center leading-6 font-medium">
                                Anda harus masuk untuk melihat favorit Anda. Silakan masuk untuk melanjutkan.
                            </Text>
                        </View>
                    </MotiView>
                    <MotiView
                        from={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', delay: 800 }}
                    >
                        <TouchableOpacity
                            onPress={() => router.push('/auth/signin')}
                            className="bg-accent-blue-600 px-8 py-3 rounded-2xl"
                        >
                            <Text className="text-white font-bold text-lg">Login</Text>
                        </TouchableOpacity>
                    </MotiView>
                </MotiView>
            ) : filteredProperties.length === 0 ? (
                <View className="flex-1 justify-center items-center py-20">
                    <LottieView source={Favorite} autoPlay loop={false} style={{ width: 100, height: 100 }} />
                    <Text className={`${isDark ? 'text-white' : 'text-gray-900'} text-lg mt-4 text-center`}>
                        {searchQuery ?
                            `Tidak ada hasil untuk "${searchQuery}"` :
                            selectedFilter === 'All' ? 'Belum ada favorit' : `Tidak ada ${selectedFilter.toLowerCase()} favorit`
                        }
                    </Text>
                    <Text className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm mt-2 text-center`}>
                        {searchQuery ?
                            'Coba kata kunci lain atau hapus filter pencarian' :
                            selectedFilter === 'All'
                                ? 'Tambahkan properti ke favorit untuk melihatnya di sini'
                                : 'Coba filter lain atau tambahkan favorit baru'
                        }
                    </Text>
                    <TouchableOpacity
                        onPress={() => router.push('/(tabs)/properties')}
                        className="bg-accent-blue-600 px-4 py-2 rounded-lg mt-4"
                    >
                        <Text className="text-white font-semibold">Jelajahi</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={filteredProperties}
                    renderItem={({ item }) => (
                        <FavoriteCard
                            item={item}
                            viewMode={viewMode}
                            isDark={isDark}
                            onPress={onPropertyPress}
                            onRemoveFavorite={onRemoveFavorite}
                        />
                    )}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    numColumns={viewMode === 'grid' ? 2 : 1}
                    key={viewMode} // Force re-render when view mode changes
                    columnWrapperStyle={viewMode === 'grid' ? { justifyContent: 'space-between', paddingHorizontal: 4 } : undefined}
                />
            )}
        </MotiView>
    )
}