import React, { useEffect } from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    Alert,
    Linking
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/context/ThemeProvider';

import { usePermissions } from '@/context/PermissionContext';

import { LinearGradient } from 'expo-linear-gradient';

import { MotiView } from 'moti';

const LocationPermissionModal: React.FC<LocationPermissionModalProps> = ({
    visible,
    onClose,
    onPermissionGranted
}) => {
    const { theme } = useTheme();
    const { requestPermissions, locationPermission } = usePermissions();
    const isDark = theme === 'dark';

    // Monitor permission changes
    useEffect(() => {
        if (visible && locationPermission) {
            onPermissionGranted();
            onClose();
        }
    }, [locationPermission, visible, onPermissionGranted, onClose]);

    const handleRequestPermission = async () => {
        try {
            await requestPermissions();
        } catch {
            Alert.alert(
                'Error',
                'Gagal meminta izin lokasi. Silakan coba lagi.',
                [{ text: 'OK' }]
            );
        }
    };

    const openAppSettings = () => {
        Linking.openSettings();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View className="flex-1 bg-black/50 justify-center items-center p-5">
                <MotiView
                    from={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'timing', duration: 300 }}
                    className={`w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl ${isDark ? 'bg-gray-800' : 'bg-white'}`}
                >
                    {/* Header with gradient background */}
                    <LinearGradient
                        colors={['#2563eb', '#1e40af']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        className="p-6 items-center"
                    >
                        <View className="items-center">
                            <View className="w-16 h-16 rounded-full bg-white/20 justify-center items-center mb-4">
                                <Ionicons name="location" size={32} color="white" />
                            </View>
                            <Text className="text-2xl font-bold text-white mb-2">Aktifkan Lokasi</Text>
                            <Text className="text-base text-white/90 text-center">
                                Untuk melihat properti di sekitar Anda
                            </Text>
                        </View>
                    </LinearGradient>

                    {/* Content */}
                    <View className="p-6">
                        <View className="mb-6">
                            <Text className={`text-base leading-6 text-center ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                                Aplikasi memerlukan akses lokasi untuk menampilkan properti terdekat dan memberikan rekomendasi yang lebih personal.
                            </Text>
                        </View>

                        {/* Benefits list */}
                        <View className="mb-8">
                            <View className="flex-row items-center mb-3">
                                <Ionicons name="checkmark-circle" size={20} color="#10b981" />
                                <Text className={`text-sm ml-3 flex-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                                    Lihat properti di sekitar Anda
                                </Text>
                            </View>
                            <View className="flex-row items-center mb-3">
                                <Ionicons name="checkmark-circle" size={20} color="#10b981" />
                                <Text className={`text-sm ml-3 flex-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                                    Dapatkan rekomendasi yang lebih akurat
                                </Text>
                            </View>
                            <View className="flex-row items-center mb-3">
                                <Ionicons name="checkmark-circle" size={20} color="#10b981" />
                                <Text className={`text-sm ml-3 flex-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                                    Navigasi yang lebih mudah
                                </Text>
                            </View>
                        </View>

                        {/* Action buttons */}
                        <View className="flex-row gap-3 mb-4">
                            <TouchableOpacity
                                className={`flex-1 border rounded-xl py-4 px-6 items-center justify-center ${isDark ? 'border-gray-600' : 'border-gray-300'}`}
                                onPress={onClose}
                            >
                                <Text className={`text-base font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                    Nanti
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                className="flex-1 rounded-xl overflow-hidden"
                                onPress={handleRequestPermission}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={['#2563eb', '#1e40af']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    className="flex-row items-center justify-center py-4 px-6"
                                >
                                    <Ionicons name="location" size={20} color="white" className="mr-2" />
                                    <Text className="text-white text-base font-semibold">
                                        Aktifkan Lokasi
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>

                        {/* Settings link */}
                        <TouchableOpacity
                            className="items-center py-2"
                            onPress={openAppSettings}
                        >
                            <Text className={`text-sm font-medium underline ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                                Buka Pengaturan Aplikasi
                            </Text>
                        </TouchableOpacity>
                    </View>
                </MotiView>
            </View>
        </Modal>
    );
};


export default LocationPermissionModal;
