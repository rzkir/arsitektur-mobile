import React, { useState, useContext, useEffect, createContext } from "react";

import { Appearance, ColorSchemeName } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { useColorScheme as useNativeWindColorScheme } from "nativewind";

const ThemeContext = createContext<ThemeContextType>({
    theme: "light",
    mode: "system",
    setMode: () => { },
    toggleTheme: () => { },
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { setColorScheme: setNativewindColorScheme } = useNativeWindColorScheme();
    const [mode, setMode] = useState<ThemeMode>("system");
    const [systemScheme, setSystemScheme] = useState<Exclude<ColorSchemeName, null>>(Appearance.getColorScheme() ?? "light");
    // Initialize theme with system theme to prevent flickering
    const [theme, setTheme] = useState<Theme>(Appearance.getColorScheme() ?? "light");
    const [isHydrated, setIsHydrated] = useState(false);

    // Load stored mode on mount and subscribe to system scheme changes
    useEffect(() => {
        const loadInitial = async () => {
            try {
                const storedMode = await AsyncStorage.getItem("app_theme_mode");
                if (storedMode === "system" || storedMode === "light" || storedMode === "dark") {
                    setMode(storedMode);
                    // If no stored mode, save system mode to AsyncStorage
                    if (!storedMode) {
                        await AsyncStorage.setItem("app_theme_mode", "system");
                    }
                } else {
                    setMode("system");
                    // Save system mode to AsyncStorage for first time users
                    await AsyncStorage.setItem("app_theme_mode", "system");
                }
            } catch {
                setMode("system");
                // Try to save system mode even if there's an error
                try {
                    await AsyncStorage.setItem("app_theme_mode", "system");
                } catch { }
            } finally {
                setIsHydrated(true);
            }
        };

        const sub = Appearance.addChangeListener(({ colorScheme }) => {
            const scheme = colorScheme ?? "light";
            setSystemScheme(scheme);
        });

        loadInitial();
        return () => sub.remove();
    }, []);

    const toggleTheme = () => {
        // Only toggle between explicit dark and light. System is not part of the cycle.
        const currentEffective = mode === "system" ? (systemScheme === "dark" ? "dark" : "light") : mode;
        setMode(currentEffective === "dark" ? "light" : "dark");
    };

    // Compute effective theme whenever mode or system changes
    useEffect(() => {
        const effective = mode === "system" ? (systemScheme === "dark" ? "dark" : "light") : mode;
        setTheme(effective);
    }, [mode, systemScheme]);

    // Persist user mode when mode changes (skip until hydrated)
    useEffect(() => {
        if (!isHydrated) return;
        AsyncStorage.setItem("app_theme_mode", mode).catch(() => { });
    }, [mode, isHydrated]);

    // Sync NativeWind color scheme so `dark:` variants work on native
    useEffect(() => {
        setNativewindColorScheme(theme);
    }, [theme, setNativewindColorScheme]);

    return (
        <ThemeContext.Provider value={{ theme, mode, setMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
