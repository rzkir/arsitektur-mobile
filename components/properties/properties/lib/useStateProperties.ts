import { useState, useEffect } from 'react'
import { fetchProperties } from '@/config/lib/FetchProperties'
import { fetchBlogs } from "@/config/lib/FetchBlog"
import { useUserLocation } from '@/hooks/useUserLocation'
import { useRouter } from 'expo-router'

export const useStateProperties = () => {
    const [properties, setProperties] = useState<Property[]>([])
    const [filteredProperties, setFilteredProperties] = useState<Property[]>([])
    const [blogs, setBlogs] = useState<BlogsItem[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [activeChip, setActiveChip] = useState('Recommended')
    const [searchQuery, setSearchQuery] = useState('')
    const [activeBlogTab, setActiveBlogTab] = useState('all')
    const [showLocationModal, setShowLocationModal] = useState(false)

    const router = useRouter()
    const { userLocation, provinceSlug, hasLocationPermission } = useUserLocation()

    const handleViewAllNearYou = () => {
        if (hasLocationPermission && userLocation) {
            router.push(`/properties/province/${provinceSlug}`)
        } else {
            setShowLocationModal(true)
        }
    }

    const handleLocationPermissionGranted = () => {
        if (userLocation && provinceSlug) {
            router.push(`/properties/province/${provinceSlug}`)
        }
    }

    const handleCloseLocationModal = () => {
        setShowLocationModal(false)
    }

    const handleBlogTabChange = (tab: string) => {
        setActiveBlogTab(tab)
    }

    const getFilteredBlogs = () => {
        if (activeBlogTab === 'all') {
            return blogs
        }

        const originalCategory = blogs.find(blog =>
            blog.category.toLowerCase().replace(/\s+/g, '-') === activeBlogTab
        )?.category

        if (originalCategory) {
            return blogs.filter(blog => blog.category === originalCategory)
        }

        return blogs
    }

    const filteredBlogs = getFilteredBlogs()

    const loadProperties = async () => {
        try {
            setLoading(true)
            setError(null)
            const response = await fetchProperties(1)
            setProperties(response.data)
            setFilteredProperties(response.data)
            const blogsResponse = await fetchBlogs(1)
            setBlogs(blogsResponse.data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load properties')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadProperties()
    }, [])

    useEffect(() => {
        let filtered = [...properties]

        switch (activeChip) {
            case 'Top Rated':
                filtered = filtered.sort((a, b) => b.title.length - a.title.length)
                break
            case 'Most Viewed':
                filtered = filtered.sort((a, b) =>
                    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                )
                break
            case 'Recommended':
            default:
                break
        }

        setFilteredProperties(filtered)
    }, [properties, activeChip])

    const handleChipPress = (chipLabel: string) => {
        setActiveChip(chipLabel)
    }

    const handleSearchChange = (text: string) => {
        setSearchQuery(text)
    }

    const handlePropertyClick = (property: Property) => {
        const query = new URLSearchParams({
            type: property.type,
            province: property.province,
            title: property.title,
        }).toString()
        router.push(`/properties/${property.slug}?${query}`)
    }

    const handleAllProperties = () => {
        router.push('/properties/all-properties')
    }

    const handleAllBlog = () => {
        router.push('/blog/all-blog')
    }

    return {
        // State
        properties,
        filteredProperties,
        blogs,
        loading,
        error,
        activeChip,
        searchQuery,
        activeBlogTab,
        showLocationModal,
        filteredBlogs,

        // Location
        userLocation,
        provinceSlug,
        hasLocationPermission,

        // Handlers
        handleViewAllNearYou,
        handleLocationPermissionGranted,
        handleCloseLocationModal,
        handleBlogTabChange,
        handleChipPress,
        handleSearchChange,
        handlePropertyClick,
        handleAllProperties,
        handleAllBlog,

        // Setters
        setSearchQuery
    }
}
