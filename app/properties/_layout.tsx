import { Stack } from 'expo-router';

export default function PropertiesLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="[slug]" />
            <Stack.Screen name="search" />
            <Stack.Screen name="all-properties" />
            <Stack.Screen name="province/[province]" />
            <Stack.Screen name="type/[type]" />
        </Stack>
    );
}
