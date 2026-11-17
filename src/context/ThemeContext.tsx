// src/context/ThemeContext.tsx

import React, { createContext, useState, useEffect, PropsWithChildren } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppTheme, ThemeColors } from "../theme/types";
import { lightTheme } from "../theme/themes/light";
import { darkTheme } from "../theme/themes/dark";

interface ThemeContextType {
  theme: AppTheme;
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: "light" | "dark") => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: lightTheme,
  colors: lightTheme.colors,
  isDark: false,
  toggleTheme: () => {},
  setThemeMode: () => {},
});

const THEME_STORAGE_KEY = "eduintern_admin_theme";

export function ThemeProvider({ children }: PropsWithChildren) {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (saved === "dark") {
          setIsDark(true);
        }
      } catch (e) {
        console.log("Error loading theme", e);
      }
    })();
  }, []);

  const toggleTheme = async () => {
    const next = !isDark;
    setIsDark(next);
    await AsyncStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
  };

  const setThemeMode = async (mode: "light" | "dark") => {
    const next = mode === "dark";
    setIsDark(next);
    await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider
      value={{
        theme,
        colors: theme.colors,
        isDark,
        toggleTheme,
        setThemeMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

