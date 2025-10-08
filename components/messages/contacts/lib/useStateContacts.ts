import { useEffect, useMemo, useState } from 'react'

import { collection, getDocs, query, where, limit } from 'firebase/firestore'

import { db } from '@/config/firebase/Firebase'

export function useStateContacts() {
    const [contacts, setContacts] = useState<Account[]>([])
    const [loading, setLoading] = useState(true)
    const [queryText, setQueryText] = useState('')

    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true)
                const accountsRef = collection(db, process.env.EXPO_PUBLIC_FIREBASE_ACCOUNTS!)
                const q = query(
                    accountsRef,
                    where('role', 'in', ['admins', 'super-admins', 'Admins', 'Super-Admins']),
                    limit(200)
                )
                const snap = await getDocs(q)
                const data: Account[] = snap.docs.map(d => {
                    const v = d.data() as Partial<Account> & { uid?: string }
                    return {
                        uid: v.uid ?? d.id,
                        displayName: v.displayName ?? 'User',
                        photoURL: v.photoURL,
                        role: v.role,
                        phoneNumber: (v as any).phoneNumber ?? (v as any).phone ?? undefined,
                        email: v.email,
                    }
                }).sort((a, b) => (a.displayName ?? '').localeCompare(b.displayName ?? ''))
                setContacts(data)
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])

    const filtered = useMemo(() => {
        const q = queryText.trim().toLowerCase()
        if (!q) return contacts
        return contacts.filter(c => (c.displayName ?? '').toLowerCase().includes(q) || (c.email ?? '').toLowerCase().includes(q))
    }, [contacts, queryText])

    return {
        contacts,
        loading,
        queryText,
        setQueryText,
        filtered
    }
}
