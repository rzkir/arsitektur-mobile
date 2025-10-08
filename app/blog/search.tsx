import React from 'react';

import { View, Text, TouchableOpacity } from 'react-native';

import { useRouter, useLocalSearchParams } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/context/ThemeProvider';

import ContentLayout from '@/components/blog/search/content/ContentLayout';

export default function Search() {
    const router = useRouter();
    const { theme } = useTheme();
    const { query } = useLocalSearchParams<{ query?: string }>();

    const goBack = () => {
        router.back();
    };

    return (
        <View className="flex-1">
            <View className="flex-row items-center justify-between px-4 pb-4">
                <TouchableOpacity
                    onPress={goBack}
                    className={`h-10 w-10 rounded-full ${theme === 'dark' ? 'bg-zinc-800' : 'bg-gray-100'} items-center justify-center`}
                >
                    <Ionicons name="arrow-back" size={20} color={theme === 'dark' ? "white" : "black"} />
                </TouchableOpacity>
                <Text className={`${theme === 'dark' ? 'text-primary' : 'text-gray-900'} text-lg font-semibold`}>Search Blog</Text>
                <View className="w-10" />
            </View>

            <ContentLayout initialQuery={query || ''} />
        </View>
    );
}