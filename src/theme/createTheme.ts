// src/theme/createTheme.ts

import { ThemeColors, AppTheme } from "./types";

export function createTheme(colors: ThemeColors, isDark = false): AppTheme {
  return {
    colors,
    isDark,
  };
}

