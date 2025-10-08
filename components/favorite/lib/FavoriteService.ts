import { ref as rtdbRef, set as rtdbSet, remove as rtdbRemove, get as rtdbGet, onValue } from 'firebase/database'

import { realtimeDb } from '@/config/firebase/Firebase'

class FavoriteService {
    private getFavoritesRef(userId: string) {
        return rtdbRef(realtimeDb, `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_FAVORITES}/${userId}`)
    }

    private getPropertyRef(userId: string, propertyId: string) {
        return rtdbRef(realtimeDb, `${process.env.EXPO_PUBLIC_REALTIME_FIREBASE_FAVORITES}/${userId}/${propertyId}`)
    }

    /**
     * Add a property to user's favorites
     */
    async addToFavorites(userId: string, property: FavoriteProperty): Promise<void> {
        try {
            const propertyRef = this.getPropertyRef(userId, property.id)
            await rtdbSet(propertyRef, {
                ...property,
                addedAt: Date.now()
            })
        } catch (error) {
            console.error('Error adding to favorites:', error)
            throw new Error('Gagal menambahkan ke favorit')
        }
    }

    /**
     * Remove a property from user's favorites
     */
    async removeFromFavorites(userId: string, propertyId: string): Promise<void> {
        try {
            const propertyRef = this.getPropertyRef(userId, propertyId)
            await rtdbRemove(propertyRef)
        } catch (error) {
            console.error('Error removing from favorites:', error)
            throw new Error('Gagal menghapus dari favorit')
        }
    }

    /**
     * Check if a property is in user's favorites
     */
    async isFavorite(userId: string, propertyId: string): Promise<boolean> {
        try {
            const propertyRef = this.getPropertyRef(userId, propertyId)
            const snapshot = await rtdbGet(propertyRef)
            return snapshot.exists()
        } catch (error) {
            console.error('Error checking favorite status:', error)
            return false
        }
    }

    /**
     * Get all user's favorite properties
     */
    async getFavorites(userId: string): Promise<FavoriteProperty[]> {
        try {
            const favoritesRef = this.getFavoritesRef(userId)
            const snapshot = await rtdbGet(favoritesRef)

            if (!snapshot.exists()) {
                return []
            }

            const favoritesData = snapshot.val() as FavoriteData
            const favorites = Object.values(favoritesData)

            // Remove duplicates based on property ID, keeping the latest one
            const uniqueFavorites = favorites.reduce((acc, current) => {
                const existingIndex = acc.findIndex(item => item.id === current.id)
                if (existingIndex === -1) {
                    acc.push(current)
                } else if (current.addedAt > acc[existingIndex].addedAt) {
                    acc[existingIndex] = current
                }
                return acc
            }, [] as FavoriteProperty[])

            return uniqueFavorites.sort((a, b) => b.addedAt - a.addedAt)
        } catch (error) {
            console.error('Error getting favorites:', error)
            throw new Error('Gagal mengambil data favorit')
        }
    }

    /**
     * Listen to real-time changes in user's favorites
     */
    subscribeToFavorites(
        userId: string,
        callback: (favorites: FavoriteProperty[]) => void
    ): () => void {
        const favoritesRef = this.getFavoritesRef(userId)

        const unsubscribe = onValue(favoritesRef, (snapshot) => {
            if (!snapshot.exists()) {
                callback([])
                return
            }

            const favoritesData = snapshot.val() as FavoriteData
            const favorites = Object.values(favoritesData)

            // Remove duplicates based on property ID, keeping the latest one
            const uniqueFavorites = favorites.reduce((acc, current) => {
                const existingIndex = acc.findIndex(item => item.id === current.id)
                if (existingIndex === -1) {
                    acc.push(current)
                } else if (current.addedAt > acc[existingIndex].addedAt) {
                    acc[existingIndex] = current
                }
                return acc
            }, [] as FavoriteProperty[])

            callback(uniqueFavorites.sort((a, b) => b.addedAt - a.addedAt))
        })

        return unsubscribe
    }

    /**
     * Toggle favorite status of a property
     */
    async toggleFavorite(userId: string, property: FavoriteProperty): Promise<boolean> {
        try {
            const isCurrentlyFavorite = await this.isFavorite(userId, property.id)

            if (isCurrentlyFavorite) {
                await this.removeFromFavorites(userId, property.id)
                return false
            } else {
                await this.addToFavorites(userId, property)
                return true
            }
        } catch (error) {
            console.error('Error toggling favorite:', error)
            throw error
        }
    }
}

export const favoriteService = new FavoriteService()