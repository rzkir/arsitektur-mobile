import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';

import { Stack } from 'expo-router';

import { StatusBar } from 'expo-status-bar';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import "@/global.css";

import Toast from 'react-native-toast-message';

import { AuthProvider } from '@/context/AuthContext';

import { PermissionProvider } from '@/context/PermissionContext';

import { ThemeProvider as CustomThemeProvider, useTheme as useCustomTheme } from '@/context/ThemeProvider';

import { GestureHandlerRootView } from 'react-native-gesture-handler';

export const unstable_settings = {
  anchor: '(tabs)',
};

function ThemedNavigation() {
  const { theme } = useCustomTheme();
  const isDark = theme === 'dark';
  const backgroundColor = isDark ? '#171411' : '#ffffff';
  return (
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <SafeAreaView className={theme} style={{ flex: 1, backgroundColor }}>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            animationDuration: 300,
            contentStyle: { backgroundColor },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="permissions" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="properties" />
          <Stack.Screen name="notifications" />
          <Stack.Screen name="+not-found" />
        </Stack>
        <Toast />
        <StatusBar style={isDark ? 'light' : 'dark'} />
      </SafeAreaView>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <CustomThemeProvider>
          <AuthProvider>
            <PermissionProvider>
              <ThemedNavigation />
            </PermissionProvider>
          </AuthProvider>
        </CustomThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}