import { useState, useCallback } from 'react'

import { doc, getDoc } from 'firebase/firestore'

import { db } from '@/config/firebase/Firebase'

export const useUserInfo = () => {
    const [userCache, setUserCache] = useState<Record<string, UserInfo>>({})

    const getUserInfo = useCallback(async (userId: string): Promise<UserInfo> => {
        if (userCache[userId]) {
            return userCache[userId]
        }

        try {
            const userDoc = await getDoc(doc(db, process.env.EXPO_PUBLIC_FIREBASE_ACCOUNTS as string, userId))
            if (userDoc.exists()) {
                const userData = userDoc.data()
                const userInfo: UserInfo = {
                    displayName: userData.displayName || 'User',
                    photoURL: userData.photoURL || ''
                }
                setUserCache(prev => ({ ...prev, [userId]: userInfo }))
                return userInfo
            }
        } catch (error) {
            console.warn('Failed to fetch user info:', error)
        }

        return { displayName: 'User', photoURL: '' }
    }, [userCache])

    return { getUserInfo }
}
