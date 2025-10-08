import { Stack } from 'expo-router';

export default function ProfilesLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="edit" />
            <Stack.Screen name="phone" />
            <Stack.Screen name="password" />
            <Stack.Screen name="name" />
            <Stack.Screen name="about" />
            <Stack.Screen name="faqs" />
            <Stack.Screen name="social-media" />
            <Stack.Screen name="notification-settings" />
        </Stack>
    );
}
