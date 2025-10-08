import { useState, useEffect, useCallback } from 'react'

import { fetchBlogsBySlug } from '@/config/lib/FetchBlog'

export const useBlogDetails = (slug: string | undefined) => {
    const [blogData, setBlogData] = useState<BlogDetailsData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [scrollY, setScrollY] = useState(0)
    const [showShareModal, setShowShareModal] = useState(false)

    const fetchBlogData = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)
            const response: BlogDetailsResponse = await fetchBlogsBySlug(slug!)
            setBlogData(response.data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load blog post')
        } finally {
            setLoading(false)
        }
    }, [slug])

    useEffect(() => {
        if (slug) {
            fetchBlogData()
        }
    }, [slug, fetchBlogData])

    const handleShare = () => {
        setShowShareModal(true)
    }

    const closeShareModal = () => {
        setShowShareModal(false)
    }

    return {
        blogData,
        loading,
        error,
        scrollY,
        setScrollY,
        showShareModal,
        handleShare,
        closeShareModal,
        fetchBlogData
    }
}
