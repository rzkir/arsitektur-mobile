import React from 'react';

import { View, Text, TouchableOpacity, Alert } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import * as ImagePicker from 'expo-image-picker';

import { useTheme } from '@/context/ThemeProvider';

export default function ImagePickerComponent({
    onImageSelected,
    onError,
    children,
    disabled = false
}: ImagePickerComponentProps) {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const requestPermissions = async () => {
        try {
            // Request camera permissions
            const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
            if (cameraPermission.status !== 'granted') {
                Alert.alert(
                    'Izin Kamera Diperlukan',
                    'Aplikasi memerlukan izin kamera untuk mengambil foto.',
                    [{ text: 'OK' }]
                );
                return false;
            }

            // Request media library permissions
            const mediaPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (mediaPermission.status !== 'granted') {
                Alert.alert(
                    'Izin Galeri Diperlukan',
                    'Aplikasi memerlukan izin galeri untuk memilih foto.',
                    [{ text: 'OK' }]
                );
                return false;
            }

            return true;
        } catch (error) {
            console.error('Permission request error:', error);
            onError?.('Gagal meminta izin akses kamera dan galeri');
            return false;
        }
    };

    const pickImageFromCamera = async () => {
        try {
            const hasPermission = await requestPermissions();
            if (!hasPermission) return;

            const result = await ImagePicker.launchCameraAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
                base64: false,
            });

            if (!result.canceled && result.assets[0]) {
                const asset = result.assets[0];
                const imageResult: ImagePickerResult = {
                    uri: asset.uri,
                    type: asset.type || 'image',
                    name: asset.fileName || `camera_${Date.now()}.jpg`,
                    size: asset.fileSize || 0,
                };
                onImageSelected(imageResult);
            }
        } catch (error) {
            console.error('Camera error:', error);
            onError?.('Gagal mengambil foto dari kamera');
        }
    };

    const pickImageFromGallery = async () => {
        try {
            const hasPermission = await requestPermissions();
            if (!hasPermission) return;

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
                base64: false,
            });

            if (!result.canceled && result.assets[0]) {
                const asset = result.assets[0];
                const imageResult: ImagePickerResult = {
                    uri: asset.uri,
                    type: asset.type || 'image',
                    name: asset.fileName || `gallery_${Date.now()}.jpg`,
                    size: asset.fileSize || 0,
                };
                onImageSelected(imageResult);
            }
        } catch (error) {
            console.error('Gallery error:', error);
            onError?.('Gagal memilih foto dari galeri');
        }
    };

    const showImagePickerOptions = () => {
        if (disabled) return;

        Alert.alert(
            'Pilih Foto',
            'Pilih sumber foto untuk profil Anda',
            [
                {
                    text: 'Kamera',
                    onPress: pickImageFromCamera,
                    style: 'default',
                },
                {
                    text: 'Galeri',
                    onPress: pickImageFromGallery,
                    style: 'default',
                },
                {
                    text: 'Batal',
                    style: 'cancel',
                },
            ],
            { cancelable: true }
        );
    };

    if (children) {
        return (
            <TouchableOpacity
                onPress={showImagePickerOptions}
                disabled={disabled}
                activeOpacity={0.7}
            >
                {children}
            </TouchableOpacity>
        );
    }

    return (
        <View className="space-y-3">
            <TouchableOpacity
                onPress={pickImageFromCamera}
                disabled={disabled}
                className={`flex-row items-center p-4 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'
                    } ${disabled ? 'opacity-50' : ''}`}
                style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 3,
                }}
            >
                <View className={`w-12 h-12 rounded-full items-center justify-center ${isDark ? 'bg-blue-600' : 'bg-blue-500'
                    }`}>
                    <Ionicons name="camera" size={24} color="white" />
                </View>
                <View className="flex-1 ml-4">
                    <Text className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'
                        }`}>
                        Ambil Foto
                    </Text>
                    <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                        Gunakan kamera untuk mengambil foto baru
                    </Text>
                </View>
                <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={isDark ? '#9CA3AF' : '#6B7280'}
                />
            </TouchableOpacity>

            <TouchableOpacity
                onPress={pickImageFromGallery}
                disabled={disabled}
                className={`flex-row items-center p-4 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'
                    } ${disabled ? 'opacity-50' : ''}`}
                style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 3,
                }}
            >
                <View className={`w-12 h-12 rounded-full items-center justify-center ${isDark ? 'bg-green-600' : 'bg-green-500'
                    }`}>
                    <Ionicons name="images" size={24} color="white" />
                </View>
                <View className="flex-1 ml-4">
                    <Text className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'
                        }`}>
                        Pilih dari Galeri
                    </Text>
                    <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                        Pilih foto yang sudah ada di galeri
                    </Text>
                </View>
                <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={isDark ? '#9CA3AF' : '#6B7280'}
                />
            </TouchableOpacity>
        </View>
    );
}

// Hook for easier usage
export const useImagePicker = () => {
    const requestPermissions = async () => {
        try {
            const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
            const mediaPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();

            return cameraPermission.status === 'granted' && mediaPermission.status === 'granted';
        } catch (error) {
            console.error('Permission request error:', error);
            return false;
        }
    };

    const pickImage = async (source: 'camera' | 'gallery'): Promise<ImagePickerResult | null> => {
        try {
            const hasPermission = await requestPermissions();
            if (!hasPermission) {
                Alert.alert(
                    'Izin Diperlukan',
                    'Aplikasi memerlukan izin kamera dan galeri untuk memilih foto.'
                );
                return null;
            }

            const options = {
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1] as [number, number],
                quality: 0.8,
                base64: false,
            };

            const result = source === 'camera'
                ? await ImagePicker.launchCameraAsync(options)
                : await ImagePicker.launchImageLibraryAsync(options);

            if (!result.canceled && result.assets[0]) {
                const asset = result.assets[0];
                return {
                    uri: asset.uri,
                    type: asset.type || 'image',
                    name: asset.fileName || `${source}_${Date.now()}.jpg`,
                    size: asset.fileSize || 0,
                };
            }

            return null;
        } catch (error) {
            console.error(`${source} error:`, error);
            throw new Error(`Gagal ${source === 'camera' ? 'mengambil foto dari kamera' : 'memilih foto dari galeri'}`);
        }
    };

    return { pickImage, requestPermissions };
};
