import React from 'react'

import { View, Text, TouchableOpacity } from 'react-native'

import { useRouter } from 'expo-router'

import { Ionicons } from '@expo/vector-icons'

import { MotiView } from 'moti'

import { useTheme } from '@/context/ThemeProvider'

import { useAuth } from '@/context/AuthContext'

import { useFavoriteState } from '@/components/favorite/lib/useStateFavorite'

import CategoryModal from '@/components/favorite/CategoryModal'

import SearchInput from '@/components/favorite/SearchInput'

import FilterFavorite from '@/components/favorite/FilterFavorite'

import FavoriteList from '@/components/favorite/FavoriteList'

export default function FavoritesScreen() {
    const router = useRouter()
    const { theme } = useTheme()
    const isDark = theme === 'dark'
    const { user } = useAuth()

    const {
        selectedFilter,
        viewMode,
        favorites,
        loading,
        error,
        showCategoryModal,
        filteredProperties,
        searchQuery,
        showSearch,
        setSelectedFilter,
        setViewMode,
        setShowCategoryModal,
        getAvailableTypes,
        handleRemoveFavorite,
        retryLoadFavorites,
        handleSearch,
        clearSearch,
        toggleSearch,
        handlePropertyPress
    } = useFavoriteState(user?.uid)

    return (
        <View className={`flex-1 ${isDark ? 'bg-background' : 'bg-gray-50'}`}>
            {/* Header */}
            <MotiView
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 600, delay: 100 }}
                className={'px-4 py-4 flex-row items-center justify-between mb-2 bg-card/80 backdrop-blur-md border-b border-card-border'}
            >
                <MotiView
                    from={{ scale: 0, rotate: '-45deg' }}
                    animate={{ scale: 1, rotate: '0deg' }}
                    transition={{ type: 'spring', delay: 200 }}
                >
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className={'h-10 w-10 rounded-full items-center justify-center'}
                    >
                        <Ionicons name="arrow-back" size={22} color={isDark ? "#ffffff" : "#0f172a"} />
                    </TouchableOpacity>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', delay: 300 }}
                    className={'flex-1 items-center'}
                >
                    <Text className={'text-xl font-bold text-primary'}>Favorite</Text>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateX: 20 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ type: 'timing', duration: 500, delay: 400 }}
                >
                    <TouchableOpacity
                        onPress={toggleSearch}
                        className={'h-10 w-10 rounded-full items-center justify-center'}
                    >
                        <Ionicons name="search" size={22} color={isDark ? "#ffffff" : "#0f172a"} />
                    </TouchableOpacity>
                </MotiView>
            </MotiView>

            <SearchInput
                searchQuery={searchQuery}
                onSearch={handleSearch}
                onClear={clearSearch}
                isDark={isDark}
                showSearch={showSearch}
            />

            {user && !loading && !error && favorites.length > 0 && (
                <FilterFavorite
                    selectedFilter={selectedFilter}
                    viewMode={viewMode}
                    isDark={isDark}
                    onFilterPress={() => setShowCategoryModal(true)}
                    onViewModeChange={setViewMode}
                />
            )}

            <FavoriteList
                loading={loading}
                error={error}
                user={user}
                filteredProperties={filteredProperties}
                viewMode={viewMode}
                isDark={isDark}
                searchQuery={searchQuery}
                selectedFilter={selectedFilter}
                onRetry={retryLoadFavorites}
                onPropertyPress={handlePropertyPress}
                onRemoveFavorite={handleRemoveFavorite}
            />

            {/* Category Modal */}
            <CategoryModal
                visible={showCategoryModal}
                onClose={() => setShowCategoryModal(false)}
                categories={getAvailableTypes()}
                selectedCategory={selectedFilter}
                onSelectCategory={setSelectedFilter}
            />
        </View>
    )
}