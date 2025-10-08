import React, { createContext, useContext, useState, useEffect } from 'react';

import { useCameraPermissions } from 'expo-camera';

import * as Location from 'expo-location';

import AsyncStorage from '@react-native-async-storage/async-storage';

import * as Notifications from 'expo-notifications';

import { useSimpleNotificationListener } from '@/hooks/useSimpleNotificationListener';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

const configureNotificationChannels = async () => {
    try {
        await Notifications.setNotificationChannelAsync('default', {
            name: 'Default',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#3b82f6',
            sound: 'default',
            enableVibrate: true,
            enableLights: true,
            showBadge: true,
        });

        await Notifications.setNotificationChannelAsync('messages', {
            name: 'Messages',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#3b82f6',
            sound: 'default',
            enableVibrate: true,
            enableLights: true,
            showBadge: true,
        });

        await Notifications.setNotificationChannelAsync('properties', {
            name: 'Properties',
            importance: Notifications.AndroidImportance.HIGH,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#10b981',
            sound: 'default',
            enableVibrate: true,
            enableLights: true,
            showBadge: true,
        });
    } catch {
        // Handle error silently
    }
};

const PermissionContext = createContext<PermissionContextType | undefined>(undefined);

export const usePermissions = () => {
    const context = useContext(PermissionContext);
    if (!context) {
        throw new Error('usePermissions must be used within a PermissionProvider');
    }
    return context;
};

export const PermissionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cameraPermission, requestCameraPermission] = useCameraPermissions();
    const [locationPermission, setLocationPermission] = useState<boolean | null>(null);
    const [notificationPermission, setNotificationPermission] = useState<boolean | null>(null);
    const [loading, setLoading] = useState(true);

    // Initialize notification listener
    const { notifications, isListening } = useSimpleNotificationListener();

    const allPermissionsGranted =
        cameraPermission?.granted === true &&
        locationPermission === true &&
        notificationPermission === true;

    // Simple notification functions
    const sendLocalNotification = async (title: string, body: string, channelId: string = 'default') => {
        try {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title,
                    body,
                    sound: 'default',
                    priority: Notifications.AndroidNotificationPriority.HIGH,
                },
                trigger: null,
            });
        } catch {
            // Handle error silently
        }
    };

    // Send message notification
    const sendMessageNotification = async (senderName: string, message: string) => {
        try {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title: `Pesan dari ${senderName}`,
                    body: message,
                    sound: 'default',
                    priority: Notifications.AndroidNotificationPriority.MAX,
                    data: { type: 'message' },
                },
                trigger: null,
            });
        } catch {
            // Handle error silently
        }
    };

    // Send property notification
    const sendPropertyNotification = async (title: string, body: string) => {
        try {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title,
                    body,
                    sound: 'default',
                    priority: Notifications.AndroidNotificationPriority.HIGH,
                    data: { type: 'property' },
                },
                trigger: null,
            });
        } catch {
            // Handle error silently
        }
    };

    const checkPermissions = async () => {
        try {
            setLoading(true);

            // Check location permission
            const locationStatus = await Location.getForegroundPermissionsAsync();
            setLocationPermission(locationStatus.granted);

            // Check notification permission
            const notificationStatus = await Notifications.getPermissionsAsync();
            setNotificationPermission(notificationStatus.granted);

            // Save permission status to storage
            await AsyncStorage.setItem('permissions_checked', 'true');
        } catch {
            // Error handling
        } finally {
            setLoading(false);
        }
    };

    const requestPermissions = async () => {
        try {
            setLoading(true);

            // Request camera permission
            await requestCameraPermission();

            // Request location permission
            const locationResult = await Location.requestForegroundPermissionsAsync();
            setLocationPermission(locationResult.granted);

            // Request notification permission
            const notificationResult = await Notifications.requestPermissionsAsync();
            setNotificationPermission(notificationResult.granted);

            // Save permission status to storage
            await AsyncStorage.setItem('permissions_checked', 'true');
        } catch {
            // Error handling
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const initializeNotifications = async () => {
            await configureNotificationChannels();
            await checkPermissions();
        };
        initializeNotifications();
    }, []);

    const value: PermissionContextType = {
        cameraPermission: cameraPermission?.granted || null,
        locationPermission,
        notificationPermission,
        allPermissionsGranted,
        requestPermissions,
        checkPermissions,
        loading,
        sendLocalNotification,
        sendMessageNotification,
        sendPropertyNotification,
        notifications,
        isNotificationListening: isListening,
    };

    return (
        <PermissionContext.Provider value={value}>
            {children}
        </PermissionContext.Provider>
    );
};
