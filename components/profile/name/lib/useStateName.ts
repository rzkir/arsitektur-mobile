import { useState } from 'react'

import { Alert } from 'react-native'

import { useRouter } from 'expo-router'

import { useAuth } from '@/context/AuthContext'

import { updateProfile } from 'firebase/auth'

import { doc, setDoc } from 'firebase/firestore'

import { db, auth } from '@/config/firebase/Firebase'

import Toast from 'react-native-toast-message'

export function useStateName(): UseStateNameReturn {
    const router = useRouter()
    const { user, refreshUser } = useAuth()

    const [displayName, setDisplayName] = useState(user?.displayName || '')
    const [loading, setLoading] = useState(false)

    const handleSave = async () => {
        if (!displayName.trim()) {
            Alert.alert('Error', 'Display name is required')
            return
        }

        setLoading(true)
        try {
            const currentUser = auth.currentUser
            if (currentUser) {
                await updateProfile(currentUser, {
                    displayName: displayName.trim()
                })
            }

            await setDoc(doc(db, process.env.EXPO_PUBLIC_FIREBASE_ACCOUNTS!, user!.uid), {
                displayName: displayName.trim(),
                updatedAt: new Date().toISOString()
            }, { merge: true })

            await refreshUser()

            Toast.show({
                type: 'success',
                text1: 'Display name updated successfully!'
            })

            router.back()
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Failed to update display name',
                text2: error.message || 'Please try again'
            })
        } finally {
            setLoading(false)
        }
    }

    return {
        displayName,
        setDisplayName,
        loading,
        handleSave
    }
}
