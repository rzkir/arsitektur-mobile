import { useState, useEffect } from 'react'

import { useLocalSearchParams, useRouter } from 'expo-router'

import { Linking } from 'react-native'

import Toast from 'react-native-toast-message'

import { collection, getDocs, limit, query, where } from 'firebase/firestore'

import { fetchPropertiesBySlug } from '@/config/lib/FetchProperties'

import { db } from '@/config/firebase/Firebase'

import { useAuth } from '@/context/AuthContext'

import { favoriteService } from '@/components/favorite/lib/FavoriteService'

export function useStateDetailsProperties() {
    const router = useRouter()
    const { slug, type, province, title } = useLocalSearchParams<{
        slug: string;
        type: string;
        province: string;
        title?: string
    }>()
    const { user } = useAuth()

    const [data, setData] = useState<PropertyDetail | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    const [activeTab, setActiveTab] = useState<'description' | 'related' | 'facilities'>('description')
    const [scrollY, setScrollY] = useState(0)
    const [showCallSheet, setShowCallSheet] = useState(false)
    const [showShareModal, setShowShareModal] = useState(false)
    const [isFullscreen, setIsFullscreen] = useState(false)
    const [fullscreenIndex, setFullscreenIndex] = useState(0)

    const [isFavorite, setIsFavorite] = useState<boolean>(false)
    const [favoriteLoading, setFavoriteLoading] = useState<boolean>(false)

    const handleCallPress = () => {
        const phone = data?.author?.phone
        if (!phone) {
            Toast.show({
                type: 'info',
                text1: 'Nomor telepon tidak tersedia',
                text2: 'Silakan hubungi agen melalui pesan.'
            })
            return
        }
        setShowCallSheet(true)
    }

    const callNow = () => {
        const phone = data?.author?.phone
        if (!phone) return
        const phoneUri = `tel:${phone}`
        Linking.openURL(phoneUri)
        setShowCallSheet(false)
    }

    const handleMessagePress = () => {
        if (!data?.author?.uid) {
            Toast.show({
                type: 'info',
                text1: 'Tidak dapat mengirim pesan',
                text2: 'Informasi kontak tidak tersedia.'
            })
            return
        }

        router.push({
            pathname: '/messages/[uid]',
            params: {
                uid: data.author.uid,
                displayName: data.author.name || 'Agent',
                phoneNumber: data.author.phone || '',
                photoURL: data.author.photoURL || ''
            }
        })
    }

    const handleToggleFavorite = async () => {
        if (!user?.uid || !data) {
            Toast.show({
                type: 'info',
                text1: 'Login diperlukan',
                text2: 'Silakan login untuk menyimpan favorit.'
            })
            return
        }

        setFavoriteLoading(true)
        try {
            const favoriteProperty: FavoriteProperty = {
                id: data.id,
                title: data.title,
                slug: data.slug,
                type: data.type,
                province: data.province,
                city: data.city,
                thumbnail: data.images[0] || '',
                addedAt: Date.now()
            }

            const newFavoriteStatus = await favoriteService.toggleFavorite(user.uid, favoriteProperty)
            setIsFavorite(newFavoriteStatus)

            Toast.show({
                type: 'success',
                text1: newFavoriteStatus ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit',
                text2: newFavoriteStatus ? 'Properti berhasil disimpan' : 'Properti berhasil dihapus'
            })
        } catch {
            Toast.show({
                type: 'error',
                text1: 'Gagal mengupdate favorit',
                text2: 'Silakan coba lagi'
            })
        } finally {
            setFavoriteLoading(false)
        }
    }

    const handleImagePress = (idx: number) => {
        setFullscreenIndex(idx)
        setIsFullscreen(true)
    }

    const handleBackPress = () => {
        router.back()
    }

    const handleSharePress = () => {
        setShowShareModal(true)
    }

    const handleCloseShare = () => {
        setShowShareModal(false)
    }

    const handleCloseFullscreen = () => {
        setIsFullscreen(false)
    }

    const handleCloseCallSheet = () => {
        setShowCallSheet(false)
    }

    const handleScrollY = (y: number) => {
        setScrollY(y)
    }

    const handleSetFullscreenIndex = (index: number) => {
        setFullscreenIndex(index)
    }

    // Load property data
    useEffect(() => {
        const load = async () => {
            try {
                if (!slug || !type || !province) {
                    throw new Error('Missing required params')
                }
                setLoading(true)
                setError(null)
                const res = await fetchPropertiesBySlug(type, province, slug)

                let adminPhone: string | undefined = undefined
                try {
                    const accountsRef = collection(db, process.env.EXPO_PUBLIC_FIREBASE_ACCOUNTS as string)
                    // Try multiple role casings first
                    let snap = await getDocs(query(accountsRef, where('role', 'in', ['admin', 'Admin', 'ADMIN']), limit(1)))
                    if (snap.empty) {
                        // Fallback: any account with phoneNumber
                        const all = await getDocs(query(accountsRef, limit(10)))
                        const withPhone = all.docs.find(d => (d.data() as { phoneNumber?: unknown }).phoneNumber)
                        if (withPhone) {
                            snap = { empty: false, docs: [withPhone] } as unknown as typeof snap
                        }
                    }
                    if (!snap.empty) {
                        const doc = snap.docs[0]
                        const dataDoc = doc.data() as { phoneNumber?: string | number }
                        const raw = dataDoc?.phoneNumber
                        adminPhone = typeof raw === 'number' ? String(raw) : (raw ?? undefined)
                        if (adminPhone) {
                            adminPhone = adminPhone.toString().trim()
                        }
                    }
                } catch {
                    // ignore phone fetch errors, keep page working
                }

                const merged: PropertyDetail = {
                    ...res.data,
                    author: {
                        ...res.data.author,
                        phone: res.data.author?.phone ?? adminPhone
                    }
                }

                setData(merged)
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load property')
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [slug, type, province])

    // Check favorite status when data is loaded
    useEffect(() => {
        const checkFavoriteStatus = async () => {
            if (!user?.uid || !data) return

            try {
                const favoriteStatus = await favoriteService.isFavorite(user.uid, data.id)
                setIsFavorite(favoriteStatus)
            } catch (error) {
                console.error('Error checking favorite status:', error)
            }
        }

        if (data && user?.uid) {
            checkFavoriteStatus()
        }
    }, [data, user?.uid])

    return {
        // Data
        data,
        loading,
        error,
        title,

        // UI States
        activeTab,
        setActiveTab,
        scrollY,
        showCallSheet,
        showShareModal,
        isFullscreen,
        fullscreenIndex,
        isFavorite,
        favoriteLoading,

        // Action handlers
        handleCallPress,
        callNow,
        handleMessagePress,
        handleToggleFavorite,
        handleImagePress,
        handleBackPress,
        handleSharePress,
        handleCloseShare,
        handleCloseFullscreen,
        handleCloseCallSheet,
        handleScrollY,
        handleSetFullscreenIndex,
    }
}
