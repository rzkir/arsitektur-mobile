import React from 'react'

import { Modal, TouchableOpacity, View, Text } from 'react-native'

import { MotiView } from 'moti'

import { useTheme } from '@/context/ThemeProvider'

export default function CategoryModal({
    visible,
    onClose,
    categories,
    selectedCategory,
    onSelectCategory,
}: CategoryModalProps) {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    return (
        <Modal visible={visible} transparent animationType='none' onRequestClose={onClose}>
            <TouchableOpacity activeOpacity={1} className='flex-1' onPress={onClose}>
                <MotiView
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: 'timing', duration: 200 }}
                    className='absolute inset-0 bg-black/60'
                />
                <View className='flex-1 justify-end'>
                    <MotiView
                        from={{ translateY: 40, opacity: 0 }}
                        animate={{ translateY: 0, opacity: 1 }}
                        exit={{ translateY: 40, opacity: 0 }}
                        transition={{ type: 'timing', duration: 250 }}
                        className={`${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'} border rounded-t-3xl px-4 pt-4 pb-6`}
                    >
                        <View className='items-center mb-3'>
                            <View className={`w-12 h-1.5 rounded-full ${isDark ? 'bg-zinc-700' : 'bg-gray-300'}`} />
                        </View>
                        <Text className={`${isDark ? 'text-white' : 'text-gray-900'} text-lg font-semibold mb-3`}>Pilih Kategori</Text>

                        <View className='flex-row flex-wrap gap-2 mb-6'>
                            {categories.map((category) => (
                                <TouchableOpacity
                                    key={category}
                                    onPress={() => {
                                        onSelectCategory(category)
                                        onClose()
                                    }}
                                    className={`px-4 py-3 rounded-xl border ${selectedCategory === category
                                        ? 'bg-accent-blue-600 border-accent-blue-500'
                                        : isDark
                                            ? 'bg-zinc-800 border-zinc-700'
                                            : 'bg-gray-200 border-gray-300'
                                        }`}
                                >
                                    <Text
                                        className={`text-sm font-semibold ${selectedCategory === category
                                            ? 'text-white'
                                            : isDark
                                                ? 'text-gray-400'
                                                : 'text-gray-600'
                                            }`}
                                    >
                                        {category}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </MotiView>
                </View>
            </TouchableOpacity>
        </Modal>
    )
}
