import { View, Text } from 'react-native'
import React from 'react'
import { MotiView } from 'moti'
import { Easing } from 'react-native-reanimated'
import loading from '@/assets/Properties/loading.json'
import LottieView from 'lottie-react-native'
import { useTheme } from '@/context/ThemeProvider'

export default function LoadingOverlay({ title, province }: LoadingOverlayProps) {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    const getProvinceDisplayName = (slug: string) => {
        const provinceMap: { [key: string]: string } = {
            'dki-jakarta': 'DKI Jakarta',
            'jawa-barat': 'Jawa Barat',
            'jawa-tengah': 'Jawa Tengah',
            'jawa-timur': 'Jawa Timur',
            'banten': 'Banten',
            'yogyakarta': 'Yogyakarta',
            'bali': 'Bali',
            'sumatera-utara': 'Sumatera Utara',
            'sumatera-barat': 'Sumatera Barat',
            'sumatera-selatan': 'Sumatera Selatan',
            'lampung': 'Lampung',
            'riau': 'Riau',
            'kepulauan-riau': 'Kepulauan Riau',
            'jambi': 'Jambi',
            'bengkulu': 'Bengkulu',
            'aceh': 'Aceh',
            'kalimantan-barat': 'Kalimantan Barat',
            'kalimantan-tengah': 'Kalimantan Tengah',
            'kalimantan-selatan': 'Kalimantan Selatan',
            'kalimantan-timur': 'Kalimantan Timur',
            'kalimantan-utara': 'Kalimantan Utara',
            'sulawesi-utara': 'Sulawesi Utara',
            'sulawesi-tengah': 'Sulawesi Tengah',
            'sulawesi-selatan': 'Sulawesi Selatan',
            'sulawesi-tenggara': 'Sulawesi Tenggara',
            'sulawesi-barat': 'Sulawesi Barat',
            'gorontalo': 'Gorontalo',
            'maluku': 'Maluku',
            'maluku-utara': 'Maluku Utara',
            'papua': 'Papua',
            'papua-barat': 'Papua Barat',
            'papua-selatan': 'Papua Selatan',
            'papua-tengah': 'Papua Tengah',
            'papua-pegunungan': 'Papua Pegunungan',
            'papua-barat-daya': 'Papua Barat Daya'
        }
        return provinceMap[slug] || slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    }

    return (
        <View className={`flex-1 items-center justify-center ${isDark ? 'bg-background' : 'bg-gray-50'}`}>
            {/* Top loader bar */}
            <View className={`absolute top-0 left-0 right-0 h-2 ${isDark ? 'bg-white/8' : 'bg-gray-200'} overflow-hidden`}>
                <MotiView
                    from={{ translateX: -100 }}
                    animate={{ translateX: 360 }}
                    transition={{ type: 'timing', duration: 1200, easing: Easing.inOut(Easing.ease), loop: true }}
                    className='w-32 h-2 bg-blue-600'
                />
            </View>
            <View className='items-center'>
                {/* Lottie animation */}
                <View className='w-64 h-40 justify-center items-center'>
                    <LottieView source={loading} autoPlay loop={true} style={{ width: 200, height: 120 }} />
                </View>

                {/* Loading Text */}
                <MotiView
                    from={{ opacity: 0, translateY: 8 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 450 }}
                    className='max-w-sm'
                >
                    <Text className={`${isDark ? 'text-white' : 'text-gray-900'} text-lg font-semibold mt-4 text-center`}>
                        {province ? `Memuat properti di ${getProvinceDisplayName(province)}...` : (title ? `Memuat ${title}...` : 'Loading Property...')}
                    </Text>
                </MotiView>

                {/* Subtitle */}
                <MotiView
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: 'timing', duration: 600, delay: 150 }}
                    className='max-w-sm'
                >
                    <Text className={`${isDark ? 'text-zinc-400' : 'text-gray-500'} text-sm mt-2 text-center px-8`}>
                        {province ? `Mencari properti terbaik di ${getProvinceDisplayName(province)}...` : (title ? 'Mohon tunggu, kami mengambil detail properti...' : 'Please wait while we fetch the property details...')}
                    </Text>
                </MotiView>
            </View>
        </View>
    )
}


