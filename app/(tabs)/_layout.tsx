import { Tabs } from 'expo-router';

import React from 'react';

import { AntDesign, Ionicons } from '@expo/vector-icons';

import { View, Text } from 'react-native'

import { MotiView } from 'moti'

import { useTheme } from '@/context/ThemeProvider'

export default function TabLayout() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    return (
        <View className='flex-1'>
            <Tabs
                screenOptions={{
                    tabBarShowLabel: false,
                    tabBarActiveTintColor: '#3b82f6',
                    tabBarInactiveTintColor: isDark ? '#a1a1aa' : '#6b7280',
                    tabBarStyle: {
                        backgroundColor: isDark ? '#18181b' : '#ffffff',
                        borderTopColor: isDark ? '#27272a' : '#e5e7eb',
                        borderTopWidth: 1,
                        height: 56,
                        paddingHorizontal: 12,
                    },
                    tabBarItemStyle: {
                        paddingVertical: 8,
                    },
                    headerShown: false,
                }}>
                <Tabs.Screen
                    name="properties"
                    options={{
                        title: 'Properties',
                        tabBarIcon: ({ focused }: { focused: boolean }) => (
                            <MotiView
                                from={{ scale: 0.8, opacity: 0.6 }}
                                animate={{
                                    scale: focused ? 1.1 : 1,
                                    opacity: focused ? 1 : 0.6
                                }}
                                transition={{
                                    type: 'spring',
                                    damping: 15,
                                    stiffness: 200
                                }}
                                className={`relative flex-row items-center gap-2 rounded-full px-3 h-[36px] w-[92px] justify-center ${focused ? 'bg-[#3b82f6]' : ''}`}
                            >
                                <MotiView
                                    from={{ rotate: '0deg' }}
                                    animate={{ rotate: focused ? '360deg' : '0deg' }}
                                    transition={{ type: 'timing', duration: 300 }}
                                >
                                    <Ionicons size={20} name="home" color={focused ? '#ffffff' : (isDark ? '#a1a1aa' : '#6b7280')} />
                                </MotiView>
                                <MotiView
                                    from={{ opacity: 0, translateX: -10 }}
                                    animate={{
                                        opacity: focused ? 1 : 0,
                                        translateX: focused ? 0 : -10
                                    }}
                                    transition={{ type: 'timing', duration: 200 }}
                                >
                                    <Text className={`text-xs font-medium ${focused ? 'text-white' : 'opacity-0 absolute'}`}>Beranda</Text>
                                </MotiView>
                            </MotiView>
                        ),
                    }}
                />
                <Tabs.Screen
                    name="favorite"
                    options={{
                        title: 'Favorite',
                        tabBarIcon: ({ focused }: { focused: boolean }) => (
                            <MotiView
                                from={{ scale: 0.8, opacity: 0.6 }}
                                animate={{
                                    scale: focused ? 1.1 : 1,
                                    opacity: focused ? 1 : 0.6
                                }}
                                transition={{
                                    type: 'spring',
                                    damping: 15,
                                    stiffness: 200
                                }}
                                className={`relative flex-row items-center gap-2 rounded-full px-3 h-[36px] w-[92px] justify-center ${focused ? 'bg-[#3b82f6]' : ''}`}
                            >
                                <MotiView
                                    from={{ scale: 1 }}
                                    animate={{ scale: focused ? 1.2 : 1 }}
                                    transition={{ type: 'spring', damping: 10, stiffness: 300 }}
                                >
                                    <Ionicons size={20} name="heart" color={focused ? '#ffffff' : (isDark ? '#a1a1aa' : '#6b7280')} />
                                </MotiView>
                                <MotiView
                                    from={{ opacity: 0, translateX: -10 }}
                                    animate={{
                                        opacity: focused ? 1 : 0,
                                        translateX: focused ? 0 : -10
                                    }}
                                    transition={{ type: 'timing', duration: 200 }}
                                >
                                    <Text className={`text-xs font-medium ${focused ? 'text-white' : 'opacity-0 absolute'}`}>Favorite</Text>
                                </MotiView>
                            </MotiView>
                        ),
                    }}
                />
                <Tabs.Screen
                    name="message"
                    options={{
                        title: 'Message',
                        tabBarIcon: ({ focused }: { focused: boolean }) => (
                            <MotiView
                                from={{ scale: 0.8, opacity: 0.6 }}
                                animate={{
                                    scale: focused ? 1.1 : 1,
                                    opacity: focused ? 1 : 0.6
                                }}
                                transition={{
                                    type: 'spring',
                                    damping: 15,
                                    stiffness: 200
                                }}
                                className={`relative flex-row items-center gap-2 rounded-full px-3 h-[36px] w-[92px] justify-center ${focused ? 'bg-[#3b82f6]' : ''}`}
                            >
                                <MotiView
                                    from={{ translateY: 0 }}
                                    animate={{ translateY: focused ? -2 : 0 }}
                                    transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                                >
                                    <AntDesign size={20} name="message" color={focused ? '#ffffff' : (isDark ? '#a1a1aa' : '#6b7280')} />
                                </MotiView>
                                <MotiView
                                    from={{ opacity: 0, translateX: -10 }}
                                    animate={{
                                        opacity: focused ? 1 : 0,
                                        translateX: focused ? 0 : -10
                                    }}
                                    transition={{ type: 'timing', duration: 200 }}
                                >
                                    <Text className={`text-xs font-medium ${focused ? 'text-white' : 'opacity-0 absolute'}`}>Pesan</Text>
                                </MotiView>
                            </MotiView>
                        ),
                    }}
                />
                <Tabs.Screen
                    name="profile"
                    options={{
                        title: 'Profile',
                        tabBarIcon: ({ focused }: { focused: boolean }) => (
                            <MotiView
                                from={{ scale: 0.8, opacity: 0.6 }}
                                animate={{
                                    scale: focused ? 1.1 : 1,
                                    opacity: focused ? 1 : 0.6
                                }}
                                transition={{
                                    type: 'spring',
                                    damping: 15,
                                    stiffness: 200
                                }}
                                className={`relative flex-row items-center gap-2 rounded-full px-3 h-[36px] w-[92px] justify-center ${focused ? 'bg-[#3b82f6]' : ''}`}
                            >
                                <MotiView
                                    from={{ rotate: '0deg' }}
                                    transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                                >
                                    <Ionicons size={20} name="person" color={focused ? '#ffffff' : (isDark ? '#a1a1aa' : '#6b7280')} />
                                </MotiView>
                                <MotiView
                                    from={{ opacity: 0, translateX: -10 }}
                                    animate={{
                                        opacity: focused ? 1 : 0,
                                        translateX: focused ? 0 : -10
                                    }}
                                    transition={{ type: 'timing', duration: 200 }}
                                >
                                    <Text className={`text-xs font-medium ${focused ? 'text-white' : 'opacity-0 absolute'}`}>Profile</Text>
                                </MotiView>
                            </MotiView>
                        ),
                    }}
                />
            </Tabs>
        </View>
    );
}