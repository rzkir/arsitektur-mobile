import React, { useState } from 'react'

import {
    Text,
    View,
    ScrollView,
    TouchableOpacity,
    TextInput,
    LayoutAnimation,
    Platform,
    UIManager
} from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { useRouter } from 'expo-router'

import { useTheme } from '@/context/ThemeProvider'

import { LinearGradient } from 'expo-linear-gradient'

import { faqData } from '@/components/profile/faqs/data/FaqsItem'

import FaqsItem from '@/components/profile/faqs/FaqsItem'

import ContactCta from '@/components/profile/faqs/ContactCta'

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true)
}

export default function FAQsScreen() {
    const router = useRouter()
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const [searchQuery, setSearchQuery] = useState('')
    const [expandedItems, setExpandedItems] = useState<string[]>([])
    const [selectedCategory, setSelectedCategory] = useState<string>('Semua')

    const getThemeColor = (colorKey: string) => {
        const colors = {
            primary: isDark ? '#ffffff' : '#111827',
            secondary: isDark ? '#a1a1aa' : '#6b7280',
            tertiary: isDark ? '#71717a' : '#9ca3af',
            'accent-blue-500': isDark ? '#3b82f6' : '#3b82f6',
            background: isDark ? '#000000' : '#f9fafb',
            card: isDark ? '#1f2937' : '#ffffff',
            border: isDark ? '#374151' : '#e5e7eb',
        }
        return colors[colorKey as keyof typeof colors] || colors.primary
    }

    const filteredFAQs = faqData.filter(faq => {
        const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.category.toLowerCase().includes(searchQuery.toLowerCase())

        const matchesCategory = selectedCategory === 'Semua' || faq.category === selectedCategory

        return matchesSearch && matchesCategory
    })

    const toggleExpanded = (id: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
        setExpandedItems(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        )
    }

    const categories = ['Semua', ...new Set(faqData.map(faq => faq.category))]

    return (
        <View className={`flex-1 ${isDark ? 'bg-black' : 'bg-gray-50'}`}>
            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
            >
                {/* Header with Gradient Background */}
                <LinearGradient
                    colors={isDark ? ['#1f2937', '#111827'] : ['#f8fafc', '#e2e8f0']}
                    className="py-4 px-4"
                >
                    <View className="flex-row items-center justify-between mb-6">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                            className="w-10 h-10 rounded-full bg-white/10 items-center justify-center"
                        >
                            <Ionicons name="chevron-back" size={24} color={getThemeColor('primary')} />
                        </TouchableOpacity>
                        <View className="w-10" />
                    </View>

                    <View className="items-center mb-6">
                        <View className="w-16 h-16 rounded-full bg-accent-blue-500/20 items-center justify-center mb-4">
                            <Ionicons name="help-circle" size={32} color={getThemeColor('accent-blue-500')} />
                        </View>
                        <Text className="text-2xl font-bold text-primary mb-2">
                            Frequently Asked Questions
                        </Text>
                        <Text className="text-sm text-secondary text-center max-w-xs">
                            Temukan jawaban untuk pertanyaan yang sering diajukan
                        </Text>
                    </View>

                    {/* Search Bar */}
                    <View className="relative">
                        <View className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                            <Ionicons name="search" size={20} color={getThemeColor('tertiary')} />
                        </View>
                        <TextInput
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            placeholder="Cari pertanyaan..."
                            placeholderTextColor={getThemeColor('tertiary')}
                            className="bg-white/80 rounded-2xl px-12 py-4 text-base"
                            style={{
                                color: getThemeColor('primary'),
                                backgroundColor: isDark ? 'rgba(55, 65, 81, 0.8)' : 'rgba(255, 255, 255, 0.8)'
                            }}
                        />
                    </View>
                </LinearGradient>

                {/* FAQ Categories */}
                <View className="px-4 -mt-2 mb-6">
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        className="flex-row"
                        contentContainerStyle={{ paddingHorizontal: 0 }}
                    >
                        {categories.map((category, index) => (
                            <TouchableOpacity
                                key={category}
                                onPress={() => setSelectedCategory(category)}
                                activeOpacity={0.7}
                                className="mr-3 px-4 py-2 rounded-full border"
                                style={{
                                    backgroundColor: selectedCategory === category
                                        ? getThemeColor('accent-blue-500')
                                        : getThemeColor('card'),
                                    borderColor: selectedCategory === category
                                        ? getThemeColor('accent-blue-500')
                                        : getThemeColor('border')
                                }}
                            >
                                <Text
                                    className="text-sm font-medium"
                                    style={{
                                        color: selectedCategory === category
                                            ? '#ffffff'
                                            : getThemeColor('primary')
                                    }}
                                >
                                    {category}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* FAQ Items */}
                <View className="px-4">
                    {filteredFAQs.map((faq, index) => (
                        <FaqsItem
                            key={faq.id}
                            faq={faq}
                            isExpanded={expandedItems.includes(faq.id)}
                            onToggle={toggleExpanded}
                            getThemeColor={getThemeColor}
                            isDark={isDark}
                        />
                    ))}
                </View>

                {/* Contact CTA */}
                <ContactCta getThemeColor={getThemeColor} isDark={isDark} />
            </ScrollView>
        </View>
    )
}