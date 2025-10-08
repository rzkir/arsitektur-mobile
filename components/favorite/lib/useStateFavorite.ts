import { useState, useEffect } from 'react'

import { favoriteService } from '@/components/favorite/lib/FavoriteService'

import Toast from 'react-native-toast-message'

import { router } from 'expo-router'

export const useFavoriteState = (userUid: string | undefined) => {
    const [selectedFilter, setSelectedFilter] = useState('All')
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')
    const [favorites, setFavorites] = useState<FavoriteProperty[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [showCategoryModal, setShowCategoryModal] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [showSearch, setShowSearch] = useState(false)

    // Get unique types from favorites data
    const getAvailableTypes = () => {
        const uniqueTypes = [...new Set(favorites.map(property => property.type))]
        return ['All', ...uniqueTypes.sort()]
    }

    // Filter properties based on category and search query
    const filteredProperties = favorites.filter(property => {
        // Category filter
        const matchesCategory = selectedFilter === 'All' ||
            property.type.toLowerCase() === selectedFilter.toLowerCase()

        // Search filter
        const matchesSearch = searchQuery === '' ||
            property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.province.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.type.toLowerCase().includes(searchQuery.toLowerCase())

        return matchesCategory && matchesSearch
    })

    // Load favorites on mount
    useEffect(() => {
        if (!userUid) {
            setLoading(false)
            return
        }

        const loadFavorites = async () => {
            try {
                setLoading(true)
                setError(null)
                const userFavorites = await favoriteService.getFavorites(userUid)
                setFavorites(userFavorites)
            } catch (err) {
                setError('Gagal memuat data favorit')
                console.error('Error loading favorites:', err)
            } finally {
                setLoading(false)
            }
        }

        loadFavorites()
    }, [userUid])

    // Subscribe to real-time updates
    useEffect(() => {
        if (!userUid) return

        const unsubscribe = favoriteService.subscribeToFavorites(userUid, (updatedFavorites) => {
            setFavorites(updatedFavorites)
        })

        return unsubscribe
    }, [userUid])

    const handleRemoveFavorite = async (propertyId: string) => {
        if (!userUid) return

        try {
            await favoriteService.removeFromFavorites(userUid, propertyId)
            Toast.show({
                type: 'success',
                text1: 'Dihapus dari favorit',
                text2: 'Properti berhasil dihapus'
            })
        } catch {
            Toast.show({
                type: 'error',
                text1: 'Gagal menghapus',
                text2: 'Silakan coba lagi'
            })
        }
    }

    const retryLoadFavorites = async () => {
        if (!userUid) return

        try {
            setLoading(true)
            setError(null)
            const userFavorites = await favoriteService.getFavorites(userUid)
            setFavorites(userFavorites)
        } catch {
            setError('Gagal memuat data favorit')
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = (query: string) => {
        setSearchQuery(query)
    }

    const clearSearch = () => {
        setSearchQuery('')
        setShowSearch(false)
    }

    const toggleSearch = () => {
        setShowSearch(!showSearch)
        if (showSearch) {
            setSearchQuery('')
        }
    }

    const handlePropertyPress = (property: FavoriteProperty) => {
        router.push(`/properties/${property.slug}?type=${property.type}&province=${property.province}&title=${encodeURIComponent(property.title)}`)
    }

    return {
        // State
        selectedFilter,
        viewMode,
        favorites,
        loading,
        error,
        showCategoryModal,
        filteredProperties,
        searchQuery,
        showSearch,

        // Setters
        setSelectedFilter,
        setViewMode,
        setShowCategoryModal,

        // Functions
        getAvailableTypes,
        handleRemoveFavorite,
        retryLoadFavorites,
        handleSearch,
        clearSearch,
        toggleSearch,
        handlePropertyPress
    }
}
