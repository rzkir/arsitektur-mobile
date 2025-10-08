type Theme = "light" | "dark";

type ThemeMode = "system" | Theme;

interface ThemeContextType {
    theme: Theme;
    mode: ThemeMode;
    setMode: (mode: ThemeMode) => void;
    toggleTheme: () => void;
}