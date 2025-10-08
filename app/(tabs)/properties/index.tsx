import React, { useCallback } from 'react'

import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import PropertiesNotfound from "@/components/properties/properties/PropertiesNotfound"

import { LinearGradient } from 'expo-linear-gradient';

import { useFocusEffect, useRouter } from 'expo-router';

import { MotiView } from 'moti'

import ProperstiesSkelaton from "@/components/properties/properties/ProperstiesSkelaton"

import BlogCard from "@/components/blog/blog/BlogCard"

import BlogTabs from "@/components/blog/blog/BlogTabs"

import LocationPermissionModal from "@/components/properties/locations/LocationPermissionModal"

import { useAuth } from '@/context/AuthContext'

import { useStateProperties } from '@/components/properties/properties/lib/useStateProperties'

import Vector from "@/assets/messages/vector.png"

import { useTheme } from '@/context/ThemeProvider'

export default function Index() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'
    const { user } = useAuth()
    const router = useRouter()
    const {
        filteredProperties,
        blogs,
        loading,
        error,
        activeChip,
        searchQuery,
        activeBlogTab,
        showLocationModal,
        filteredBlogs,

        userLocation,

        handleViewAllNearYou,
        handleLocationPermissionGranted,
        handleCloseLocationModal,
        handleBlogTabChange,
        handleChipPress,
        handleSearchChange,
        handlePropertyClick,
        handleAllProperties,
        handleAllBlog,

        setSearchQuery
    } = useStateProperties()

    useFocusEffect(
        useCallback(() => {
            setSearchQuery('')
        }, [setSearchQuery])
    )

    if (loading) {
        return (
            <ProperstiesSkelaton />
        )
    }

    if (error) {
        return (
            <PropertiesNotfound />
        )
    }

    return (
        <>
            <ScrollView className={`flex-1 ${isDark ? 'bg-background' : 'bg-gray-50'}`} showsVerticalScrollIndicator={true}>
                <View className='py-2'>
                    {/* Properties */}
                    <MotiView
                        from={{ opacity: 0, translateY: -20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 600 }}
                        className='px-2'
                    >
                        <View className='flex-row items-center justify-between mt-2'>
                            <View className='flex flex-col gap-1'>
                                <Text className='text-gray-500 dark:text-gray-400'>Halo {user?.displayName || '👋'}</Text>
                                <Text className='text-primary text-2xl font-semibold'>Mari Cari Rumah Impian</Text>
                            </View>
                            <TouchableOpacity className={'h-10 w-10 rounded-full overflow-hidden border border-gray-300 dark:border-gray-700'}>
                                {user?.photoURL ? (
                                    <Image source={{ uri: user.photoURL }} className='h-full w-full' resizeMode='cover' />
                                ) : (
                                    <Image source={Vector} className='h-full w-full' resizeMode='cover' />
                                )}
                            </TouchableOpacity>
                        </View>
                    </MotiView>

                    {/* Search */}
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 600, delay: 500 }}
                        className='px-2 '
                    >
                        <View className={'mt-4 border border-gray-300 dark:border-gray-700 rounded-2xl px-4 py-3'}>
                            <View className='flex-row items-center'>
                                <View className={'h-9 w-9 rounded-xl items-center justify-center mr-3'}>
                                    <Ionicons name="search" size={20} color="#9ca3af" />
                                </View>
                                <TextInput
                                    placeholder='Search by Address, City, or ZIP'
                                    placeholderTextColor={'#9ca3af'}
                                    className={'flex-1 text-gray-900 dark:text-white'}
                                    value={searchQuery}
                                    onChangeText={handleSearchChange}
                                    onSubmitEditing={() => {
                                        if (searchQuery.trim()) {
                                            router.push(`/properties/search?q=${encodeURIComponent(searchQuery)}`)
                                        }
                                    }}
                                    returnKeyType="search"
                                />
                            </View>
                        </View>
                    </MotiView>

                    {/* Banner */}
                    <MotiView
                        from={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'timing', duration: 600, delay: 500 }}
                        className='px-2 mt-5'
                    >
                        <View className='rounded-2xl p-6 relative overflow-hidden'>
                            <LinearGradient
                                colors={['#2563eb', '#3b82f6']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                className="absolute top-0 left-0 right-0 bottom-0 rounded-2xl"
                            />
                            {/* Background Pattern */}
                            <View className='absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-16 translate-x-16' />
                            <View className='absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full translate-y-12 -translate-x-12' />

                            {/* Content */}
                            <View className='relative z-10'>
                                <View className='flex-row items-center justify-between'>
                                    <View className='flex-1'>
                                        <Text className='text-white text-2xl font-bold mb-2'>Temukan Rumah Impian Anda</Text>
                                        <Text className='text-white text-base mb-4 leading-5'>
                                            Temukan properti eksklusif dengan fasilitas premium dan desain modern
                                        </Text>
                                        <TouchableOpacity className='bg-white/20 px-6 py-3 rounded-xl border border-white/30 self-start' onPress={handleAllProperties}>
                                            <Text className='text-white font-semibold'>Jelajahi Sekarang</Text>
                                        </TouchableOpacity>
                                    </View>

                                    {/* Property Icon */}
                                    <View className='ml-4'>
                                        <View className='w-20 h-20 rounded-2xl items-center justify-center border border-white/30'>
                                            <Ionicons name="home" size={40} color="white" />
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </MotiView>

                    {/* Chips */}
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 600, delay: 500 }}
                        className='px-2'
                    >
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} className='mt-6' contentContainerStyle={{ gap: 8 }}>
                            {['Recommended', 'Top Rated', 'Most Viewed'].map((label, index) => (
                                <MotiView
                                    key={label}
                                    from={{ opacity: 0, translateX: -20 }}
                                    animate={{ opacity: 1, translateX: 0 }}
                                    transition={{ type: 'timing', duration: 500, delay: 500 + (index * 75) }}

                                >
                                    <MotiView
                                        animate={{
                                            scale: activeChip === label ? 1.05 : 1,
                                        }}
                                        transition={{ type: 'timing', duration: 200 }}
                                        className={`border rounded-xl overflow-hidden ${activeChip === label ? 'border-blue-600' : 'border-gray-600'} dark:border-gray-700`}
                                    >
                                        <TouchableOpacity
                                            className={`px-4 py-2 rounded-xl ${activeChip === label ? 'bg-accent-blue-600' : 'bg-chip-inactive'}`}
                                            onPress={() => handleChipPress(label)}
                                        >
                                            <Text className={activeChip === label ? 'text-white' : 'text-primary'}>{label}</Text>
                                        </TouchableOpacity>
                                    </MotiView>
                                </MotiView>
                            ))}
                        </ScrollView>
                    </MotiView>

                    {/* Featured Carousel */}
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 600, delay: 500 }}
                    >
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} className='mt-6' contentContainerStyle={{ paddingLeft: 8 }}>
                            {filteredProperties.slice(0, 3).map((property, index) => (
                                <MotiView
                                    key={property.id}
                                    from={{ opacity: 0, translateX: 50 }}
                                    animate={{ opacity: 1, translateX: 0 }}
                                    transition={{ type: 'timing', duration: 500, delay: 800 + (index * 75) }}
                                >
                                    <TouchableOpacity
                                        className='mr-4 w-80 aspect-[5/5] rounded-2xl overflow-hidden relative'
                                        onPress={() => handlePropertyClick(property)}
                                    >
                                        {/* Full Background Image */}
                                        <Image
                                            source={property.thumbnail ? { uri: property.thumbnail } : require('../../../assets/HomeScreen/img-1.jpg')}
                                            className='w-full h-full'
                                            resizeMode='cover'
                                            defaultSource={require('../../../assets/HomeScreen/img-1.jpg')}
                                        />

                                        {/* Dark Overlay */}
                                        <LinearGradient
                                            colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)']}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 0, y: 1 }}
                                            className="absolute top-0 left-0 right-0 bottom-0"
                                        />

                                        {/* Content Overlay - Fixed height container */}
                                        <View className='absolute bottom-0 left-0 right-0 h-40 p-4'>
                                            {/* Top Section - Property Type & Title */}
                                            <View className='mb-3'>
                                                {/* Property Type */}
                                                <View className='self-start mb-2'>
                                                    <Text className='bg-accent-blue-600 px-3 py-1.5 rounded-lg border border-white/20 text-white text-xs font-semibold'>{property.type}</Text>
                                                </View>

                                                {/* Property Title - Fixed height */}
                                                <View className='h-6 mb-2'>
                                                    <Text className='text-white text-lg font-bold' numberOfLines={1}>
                                                        {property.title}
                                                    </Text>
                                                </View>

                                                {/* Address - Fixed height */}
                                                <View className='h-4'>
                                                    <View className='flex-row items-center'>
                                                        <Ionicons name="location" size={12} color="white" className="mr-1" />
                                                        <Text className='text-zinc-300 text-xs' numberOfLines={1}>
                                                            {property.city}, {property.province}
                                                        </Text>
                                                    </View>
                                                </View>
                                            </View>

                                            {/* Bottom Section - Facilities - Fixed height */}
                                            <View className='h-8 justify-center'>
                                                {property.facilities && property.facilities.length > 0 ? (
                                                    <View className='flex-row flex-wrap gap-1'>
                                                        {property.facilities.slice(0, 2).map((facility: PropertyFacility, idx: number) => (
                                                            <View key={idx} className='flex-row items-center bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/30'>
                                                                {facility.imageUrl ? (
                                                                    <Image
                                                                        source={{ uri: facility.imageUrl }}
                                                                        className='w-4 h-4 rounded-full mr-1 object-cover bg-white/30 border border-white/30 p-0.5 mix-blend-screen'
                                                                        resizeMode='cover'
                                                                    />
                                                                ) : (
                                                                    <View className='w-2 h-2 rounded-full bg-white/30 mr-1' />
                                                                )}
                                                                <Text className='text-white text-xs font-medium' numberOfLines={1}>{facility.title}</Text>
                                                            </View>
                                                        ))}
                                                        {property.facilities.length > 2 && (
                                                            <View className='bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/30'>
                                                                <Text className='text-white text-xs font-medium'>
                                                                    +{property.facilities.length - 2} more
                                                                </Text>
                                                            </View>
                                                        )}
                                                    </View>
                                                ) : (
                                                    <View className='h-6' />
                                                )}
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                </MotiView>
                            ))}
                        </ScrollView>
                    </MotiView>

                    {/* Near You */}
                    <View className='mt-8 px-2'>
                        {/* Modern Section Header */}
                        <MotiView
                            from={{ opacity: 0, translateY: 20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 600, delay: 300 }}
                        >
                            <View className='mb-6'>
                                {/* Main Header Row */}
                                <View className='flex-row items-center justify-between mb-4'>
                                    <View className='flex-row items-center flex-1'>
                                        {/* Modern Accent Line with Gradient */}
                                        <LinearGradient
                                            colors={['#2563eb', '#1e40af']}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 0, y: 1 }}
                                            className='w-1 h-8 rounded-full mr-4'
                                        />

                                        {/* Header Content */}
                                        <View className='flex-1'>
                                            <View className='flex-row items-center mb-1'>
                                                <Text className={'text-primary text-2xl font-bold tracking-tight'}>Properti Dekat Anda</Text>
                                            </View>

                                            <Text className={'text-gray-500 dark:text-gray-400 text-base leading-relaxed'}>
                                                {userLocation ? `Properti terpilih di ${userLocation.province}` : 'Aktifkan lokasi untuk melihat properti di sekitar Anda'}
                                            </Text>
                                        </View>
                                    </View>

                                    {/* Modern Action Button with Enhanced Interactions */}
                                    <MotiView
                                        animate={{
                                            scale: 1,
                                        }}
                                        transition={{ type: 'timing', duration: 200 }}
                                    >
                                        <TouchableOpacity
                                            onPress={handleViewAllNearYou}
                                            className={'flex-row items-center bg-gradient-to-r from-blue-700 to-blue-800 dark:from-blue-600 dark:to-blue-700 border border-gray-300 dark:border-gray-700 px-5 py-3 rounded-2xl shadow-lg active:scale-95'}
                                            activeOpacity={0.8}
                                        >
                                            <Text className='text-primary font-semibold text-sm mr-2'>Lihat Semua</Text>
                                            <MotiView
                                                animate={{
                                                    translateX: [0, 2, 0],
                                                }}
                                                transition={{
                                                    type: 'timing',
                                                    duration: 1500,
                                                    loop: true,
                                                }}
                                            >
                                                <View className='w-5 h-5 b rounded-full items-center justify-center'>
                                                    <Ionicons name="arrow-forward" size={12} color="#9ca3af" />
                                                </View>
                                            </MotiView>
                                        </TouchableOpacity>
                                    </MotiView>
                                </View>
                            </View>
                        </MotiView>

                        {/* Properties List */}
                        <View className='flex flex-col gap-4'>
                            {
                                filteredProperties.slice(3).map((property, index) => (
                                    <MotiView
                                        key={property.id}
                                        from={{ opacity: 0, translateY: 30 }}
                                        animate={{ opacity: 1, translateY: 0 }}
                                        transition={{ type: 'timing', duration: 500, delay: 1000 + (index * 75) }}
                                    >
                                        <TouchableOpacity
                                            className={'bg-white dark:bg-background border border-gray-300 dark:border-gray-700 active:bg-card rounded-2xl overflow-hidden shadow-sm'}
                                            onPress={() => handlePropertyClick(property)}
                                        >
                                            <View className='flex-row'>
                                                {/* Image Section - Left */}
                                                <View className='w-44 h-44 relative'>
                                                    <Image
                                                        source={property.thumbnail ? { uri: property.thumbnail } : require('../../../assets/HomeScreen/img-2.jpg')}
                                                        className='w-full h-full'
                                                        resizeMode='cover'
                                                        defaultSource={require('../../../assets/HomeScreen/img-2.jpg')}
                                                    />
                                                    {/* Dark Overlay */}
                                                    <LinearGradient
                                                        colors={['transparent', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.5)']}
                                                        start={{ x: 0, y: 0 }}
                                                        end={{ x: 0, y: 1 }}
                                                        className="absolute top-0 left-0 right-0 bottom-0"
                                                    />
                                                    {/* Property Type */}
                                                    <View className='absolute bottom-2 left-2'>
                                                        <View className='bg-accent-blue-600/90 border border-white/20 px-2 py-1 rounded-md'>
                                                            <Text className='text-white text-xs font-semibold capitalize'>{property.type}</Text>
                                                        </View>
                                                    </View>
                                                </View>

                                                {/* Text Details Section - Right */}
                                                <View className='flex-1 p-4 justify-between'>
                                                    {/* Property Title */}
                                                    <Text className={'text-primary text-lg font-bold mb-2'} numberOfLines={1}>
                                                        {property.title}
                                                    </Text>

                                                    {/* Address */}
                                                    <View className='flex-row items-center mb-3'>
                                                        <Ionicons name="location" size={12} color="#6b7280" className="mr-1" />
                                                        <Text className={'text-gray-500 dark:text-gray-400 text-xs'} numberOfLines={1}>
                                                            {property.city}, {property.province}
                                                        </Text>
                                                    </View>

                                                    {/* Facilities */}
                                                    {property.facilities && property.facilities.length > 0 && (
                                                        <View className='flex-row flex-wrap gap-2'>
                                                            {property.facilities.slice(0, 2).map((facility: PropertyFacility, idx: number) => (
                                                                <View key={idx} className={'flex-row items-center bg-chip-inactive border border-gray-300 dark:border-gray-700 backdrop-blur-sm px-2 py-1 rounded-lg'}>
                                                                    {facility.imageUrl ? (
                                                                        <Image
                                                                            source={{ uri: facility.imageUrl }}
                                                                            className={'w-6 h-6 rounded-full mr-1 object-cover border border-gray-300 dark:border-gray-700 p-1'}
                                                                            resizeMode='cover'
                                                                        />
                                                                    ) : (
                                                                        <View className={'w-3 h-3 rounded-full bg-chip-inactive mr-1'} />
                                                                    )}
                                                                    <Text className={'text-primary text-xs font-medium'}>{facility.title}</Text>
                                                                </View>
                                                            ))}
                                                            {property.facilities.length > 2 && (
                                                                <View className={'bg-chip-inactive border border-gray-300 dark:border-gray-700 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center justify-center'}>
                                                                    <Text className={'text-gray-900 dark:text-white text-xs font-medium'}>
                                                                        +{property.facilities.length - 2} more
                                                                    </Text>
                                                                </View>
                                                            )}
                                                        </View>
                                                    )}
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                    </MotiView>
                                ))
                            }
                        </View>
                    </View>

                    {/* Blogs */}
                    <View className='mt-8 px-2'>
                        {/* Modern Section Header */}
                        <MotiView
                            from={{ opacity: 0, translateY: 20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 600, delay: 1800 }}
                        >
                            <View className=''>
                                {/* Main Header Row */}
                                <View className='flex-row items-center justify-between mb-4'>
                                    <View className='flex-row items-center flex-1'>
                                        {/* Modern Accent Line with Gradient */}
                                        <LinearGradient
                                            colors={['#2563eb', '#1e40af']}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            className='w-1 h-8 rounded-full mr-3'
                                        />
                                        <View className='flex-1'>
                                            <Text className='text-2xl font-bold text-gray-900 dark:text-white'>
                                                Blog & Artikel
                                            </Text>
                                            <Text className='text-sm text-gray-500 dark:text-gray-400 mt-1'>
                                                Tips dan informasi terbaru
                                            </Text>
                                        </View>
                                    </View>

                                    {/* Modern Action Button with Enhanced Interactions */}
                                    <MotiView
                                        animate={{
                                            scale: 1,
                                        }}
                                        transition={{ type: 'timing', duration: 200 }}
                                    >
                                        <TouchableOpacity
                                            onPress={handleAllBlog}
                                            className={'flex-row items-center bg-gradient-to-r from-blue-700 to-blue-800 dark:from-blue-600 dark:to-blue-700 border border-gray-300 dark:border-gray-700 px-5 py-3 rounded-2xl shadow-lg active:scale-95'}
                                            activeOpacity={0.8}
                                        >
                                            <Text className='text-primary font-semibold text-sm mr-2'>Lihat Semua</Text>
                                            <MotiView
                                                animate={{
                                                    translateX: [0, 2, 0],
                                                }}
                                                transition={{
                                                    type: 'timing',
                                                    duration: 1500,
                                                    loop: true,
                                                }}
                                            >
                                                <View className='w-5 h-5 rounded-full items-center justify-center'>
                                                    <Ionicons name="arrow-forward" size={12} color="#9ca3af" />
                                                </View>
                                            </MotiView>
                                        </TouchableOpacity>
                                    </MotiView>
                                </View>
                            </View>
                        </MotiView>

                        {/* Blog Tabs */}
                        <MotiView
                            from={{ opacity: 0, translateY: 20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 600, delay: 1900 }}
                        >
                            <BlogTabs activeTab={activeBlogTab} onTabChange={handleBlogTabChange} blogs={blogs} />
                        </MotiView>

                        {/* Blog List */}
                        <MotiView
                            from={{ opacity: 0, translateY: 20 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 600, delay: 2000 }}
                        >
                            <View className='mt-4'>
                                {filteredBlogs.map((blog, index) => (
                                    <MotiView
                                        key={blog.id}
                                        from={{ opacity: 0, translateX: -20 }}
                                        animate={{ opacity: 1, translateX: 0 }}
                                        transition={{ type: 'timing', duration: 300, delay: index * 50 }}
                                    >
                                        <BlogCard
                                            blog={blog}
                                        />
                                    </MotiView>
                                ))}
                            </View>
                        </MotiView>
                    </View>
                </View>
            </ScrollView>

            {/* Location Permission Modal */}
            <LocationPermissionModal
                visible={showLocationModal}
                onClose={handleCloseLocationModal}
                onPermissionGranted={handleLocationPermissionGranted}
            />
        </>
    )
}