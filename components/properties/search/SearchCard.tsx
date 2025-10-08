import React from 'react'

import { View, Text, TouchableOpacity, Image } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import { MotiView } from 'moti'

type SearchCardProps = {
    property: Property
    isDark: boolean
    onPress: () => void
}

export default function SearchCard({ property, isDark, onPress }: SearchCardProps) {
    return (
        <MotiView
            from={{ opacity: 0, translateY: 20, scale: 0.95 }}
            animate={{ opacity: 1, translateY: 0, scale: 1 }}
            transition={{
                type: 'spring',
                damping: 20,
                stiffness: 300,
                delay: Math.random() * 200 // Stagger animation
            }}
        >
            <MotiView
                from={{ scale: 1 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 300 }}
            >
                <TouchableOpacity
                    className={`${isDark ? 'bg-card border-card-border active:bg-card' : 'bg-white border-gray-200 active:bg-gray-50'} rounded-3xl overflow-hidden border`}
                    onPress={onPress}
                    style={{
                        shadowColor: isDark ? '#000' : '#000',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: isDark ? 0.3 : 0.1,
                        shadowRadius: 8,
                        elevation: 4,
                    }}
                    activeOpacity={0.9}
                >
                    {/* Full Width Image Section */}
                    <View className="aspect-[4/3] relative">
                        <Image
                            source={property.thumbnail ? { uri: property.thumbnail } : require('../../../assets/HomeScreen/img-1.jpg')}
                            className="w-full h-full"
                            resizeMode="cover"
                        />

                        {/* Type and Status Row */}
                        <MotiView
                            from={{ opacity: 0, translateY: 20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 500, delay: 200 }}
                            className="absolute bottom-3 left-3 right-3 flex-row gap-2"
                        >
                            {/* Property Type */}
                            <MotiView
                                from={{ scale: 0, rotate: '-10deg' }}
                                animate={{ scale: 1, rotate: '0deg' }}
                                transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 300 }}
                                className="bg-accent-blue-600 px-3 py-1.5 rounded-xl border border-white/20"
                            >
                                <Text className="text-white text-xs font-bold capitalize">{property.type}</Text>
                            </MotiView>

                            {/* Project Status */}
                            <MotiView
                                from={{ scale: 0, rotate: '10deg' }}
                                animate={{ scale: 1, rotate: '0deg' }}
                                transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 400 }}
                                className="flex-row items-center bg-status-success px-3 py-1.5 rounded-xl border border-white/20"
                            >
                                <View className="w-2 h-2 bg-white/80 rounded-full mr-2" />
                                <Text className="text-white text-xs font-bold capitalize">
                                    {property.statusProject}
                                </Text>
                            </MotiView>
                        </MotiView>
                    </View>

                    {/* Content Section */}
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 500, delay: 500 }}
                        className="p-5"
                    >
                        {/* Property Title */}
                        <MotiView
                            from={{ opacity: 0, translateX: -20 }}
                            animate={{ opacity: 1, translateX: 0 }}
                            transition={{ type: 'timing', duration: 400, delay: 600 }}
                        >
                            <Text className={`${isDark ? 'text-primary' : 'text-gray-900'} text-lg font-bold mb-3`} numberOfLines={2}>
                                {property.title}
                            </Text>
                        </MotiView>

                        {/* Address */}
                        <MotiView
                            from={{ opacity: 0, translateX: -20 }}
                            animate={{ opacity: 1, translateX: 0 }}
                            transition={{ type: 'timing', duration: 400, delay: 700 }}
                            className="flex-row items-center mb-4"
                        >
                            <Ionicons
                                name="location"
                                size={16}
                                color={isDark ? "#9ca3af" : "#6b7280"}
                                style={{ marginRight: 6 }}
                            />
                            <Text className={`${isDark ? 'text-secondary' : 'text-gray-600'} text-sm font-medium`} numberOfLines={1}>
                                {property.city}, {property.province}
                            </Text>
                        </MotiView>

                        {/* Facilities */}
                        {property.facilities && property.facilities.length > 0 && (
                            <MotiView
                                from={{ opacity: 0, translateY: 10 }}
                                animate={{ opacity: 1, translateY: 0 }}
                                transition={{ type: 'timing', duration: 400, delay: 800 }}
                                className="flex-row flex-wrap gap-2"
                            >
                                {property.facilities.slice(0, 2).map((facility: PropertyFacility, idx: number) => (
                                    <MotiView
                                        key={idx}
                                        from={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{
                                            type: 'spring',
                                            damping: 15,
                                            stiffness: 300,
                                            delay: 900 + (idx * 100)
                                        }}
                                        className={`flex-row items-center ${isDark ? 'bg-zinc-800/80' : 'bg-gray-100'} px-3 py-2 rounded-xl border ${isDark ? 'border-zinc-700/50' : 'border-gray-200'}`}
                                    >
                                        {facility.imageUrl ? (
                                            <Image
                                                source={{ uri: facility.imageUrl }}
                                                className="w-4 h-4 rounded-full mr-2 object-cover"
                                                resizeMode="cover"
                                            />
                                        ) : (
                                            <View className={`w-2 h-2 rounded-full ${isDark ? 'bg-zinc-600' : 'bg-gray-400'} mr-2`} />
                                        )}
                                        <Text className={`${isDark ? 'text-secondary' : 'text-gray-700'} text-xs font-semibold`}>{facility.title}</Text>
                                    </MotiView>
                                ))}
                                {property.facilities.length > 2 && (
                                    <MotiView
                                        from={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{
                                            type: 'spring',
                                            damping: 15,
                                            stiffness: 300,
                                            delay: 1100
                                        }}
                                        className={`${isDark ? 'bg-card' : 'bg-gray-100'} px-3 py-2 rounded-xl border ${isDark ? 'border-card-border' : 'border-gray-200'}`}
                                    >
                                        <Text className={`${isDark ? 'text-secondary' : 'text-gray-700'} text-xs font-semibold`}>
                                            +{property.facilities.length - 2} more
                                        </Text>
                                    </MotiView>
                                )}
                            </MotiView>
                        )}
                    </MotiView>
                </TouchableOpacity>
            </MotiView>
        </MotiView>
    )
}