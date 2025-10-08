import { MotiView } from 'moti'

import { TouchableOpacity, View, Image, Text } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

export default function FavoriteCard({ item, viewMode, isDark, onPress, onRemoveFavorite }: FavoriteCardProps) {
    return (
        <MotiView
            from={{ opacity: 0, translateY: 30, scale: 0.9 }}
            animate={{ opacity: 1, translateY: 0, scale: 1 }}
            transition={{
                type: 'spring',
                damping: 20,
                stiffness: 300,
                delay: Math.random() * 200 // Stagger animation
            }}
            className={viewMode === 'grid' ? 'mb-4 flex-1 mx-1' : 'mb-4'}
        >
            <MotiView
                from={{ scale: 1 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 300 }}
            >
                <TouchableOpacity
                    onPress={() => onPress(item)}
                    className={`${isDark ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-gray-200'} rounded-2xl overflow-hidden border`}
                    style={{
                        shadowColor: isDark ? '#000' : '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: isDark ? 0.3 : 0.1,
                        shadowRadius: 4,
                        elevation: 3,
                    }}
                    activeOpacity={0.9}
                >
                    {viewMode === 'grid' ? (
                        // Grid Layout
                        <View className="flex-col">
                            {/* Image Section */}
                            <View className="w-full h-40 relative">
                                <Image
                                    source={{ uri: item.thumbnail }}
                                    className="w-full h-full"
                                    resizeMode="cover"
                                />
                                <MotiView
                                    from={{ scale: 0, rotate: '180deg' }}
                                    animate={{ scale: 1, rotate: '0deg' }}
                                    transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 300 }}
                                    className="absolute top-2 right-2"
                                >
                                    <TouchableOpacity
                                        onPress={() => onRemoveFavorite(item.id)}
                                        className="bg-red-500/90 p-1.5 rounded-full border border-white/20"
                                        activeOpacity={0.8}
                                    >
                                        <Ionicons name="heart" size={12} color="white" />
                                    </TouchableOpacity>
                                </MotiView>
                            </View>

                            {/* Content Section */}
                            <View className="p-3">
                                {/* Type */}
                                <View className="flex-row items-center justify-between mb-2">
                                    <View className="bg-accent-blue-600 px-2 py-1 rounded-lg">
                                        <Text className="text-white text-xs font-semibold capitalize">
                                            {item.type}
                                        </Text>
                                    </View>
                                </View>

                                {/* Title */}
                                <Text className={`${isDark ? 'text-white' : 'text-gray-900'} text-base font-bold mb-1`} numberOfLines={2}>
                                    {item.title}
                                </Text>

                                {/* Location */}
                                <Text className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm mb-3`} numberOfLines={1}>
                                    {item.city}, {item.province}
                                </Text>

                                {/* Status */}
                                <View className="flex-row items-center justify-between">
                                    <View className="flex-row items-center">
                                        <Ionicons
                                            name="location"
                                            size={14}
                                            color={isDark ? "#9ca3af" : "#6b7280"}
                                        />
                                        <Text className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-xs ml-1`}>
                                            {item.city}, {item.province}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    ) : (
                        // List Layout (Original)
                        <View className="flex-row">
                            {/* Image Section */}
                            <View className="w-32 h-32 relative">
                                <Image
                                    source={{ uri: item.thumbnail }}
                                    className="w-full h-full"
                                    resizeMode="cover"
                                />
                                <MotiView
                                    from={{ scale: 0, rotate: '180deg' }}
                                    animate={{ scale: 1, rotate: '0deg' }}
                                    transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 300 }}
                                    className="absolute top-2 right-2"
                                >
                                    <TouchableOpacity
                                        onPress={() => onRemoveFavorite(item.id)}
                                        className="bg-red-500/90 p-1.5 rounded-full border border-white/20"
                                        activeOpacity={0.8}
                                    >
                                        <Ionicons name="heart" size={12} color="white" />
                                    </TouchableOpacity>
                                </MotiView>
                            </View>

                            {/* Content Section */}
                            <View className="flex-1 p-3">
                                {/* Type */}
                                <View className="flex-row items-center justify-between mb-2">
                                    <View className="bg-accent-blue-600 px-2 py-1 rounded-lg">
                                        <Text className="text-white text-xs font-semibold capitalize">
                                            {item.type}
                                        </Text>
                                    </View>
                                </View>

                                {/* Title */}
                                <Text className={`${isDark ? 'text-white' : 'text-gray-900'} text-base font-bold mb-1`} numberOfLines={1}>
                                    {item.title}
                                </Text>

                                {/* Location */}
                                <Text className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm mb-3`} numberOfLines={1}>
                                    {item.city}, {item.province}
                                </Text>

                                {/* Status */}
                                <View className="flex-row items-center justify-between">
                                    <View className="flex-row items-center">
                                        <Ionicons
                                            name="location"
                                            size={14}
                                            color={isDark ? "#9ca3af" : "#6b7280"}
                                        />
                                        <Text className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-xs ml-1`}>
                                            {item.city}, {item.province}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    )}
                </TouchableOpacity>
            </MotiView>
        </MotiView>
    )
}