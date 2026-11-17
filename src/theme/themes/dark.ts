// src/theme/themes/dark.ts

import { createTheme } from "../createTheme";
import { palette } from "../tokens/colors";

export const darkTheme = createTheme({
  primary: "#8B5CF6",
  primaryDark: "#7C3AED",
  secondary: "#1E293B",
  accent: "#A78BFA",

  bgPrimary: "#0B0F19",
  bgSecondary: "#111827",
  bgTertiary: "#1F2937",
  bgCard: "#1E293B",
  bgInput: "#0F172A",

  textPrimary: "#F8FAFC",
  textSecondary: "#CBD5E1",
  textTertiary: "#94A3B8",
  textMuted: "#64748B",
  textOnAccent: "#FFFFFF",

  borderPrimary: "#334155",
  borderSecondary: "#475569",

  success: "#34D399",
  successBg: "#064E3B",
  successText: "#A7F3D0",

  warning: "#FBBF24",
  warningBg: "#78350F",
  warningText: "#FDE68A",

  danger: "#F87171",
  dangerBg: "#7F1D1D",
  dangerText: "#FECACA",

  info: "#60A5FA",
  infoBg: "#1E3A8A",
  infoText: "#BFDBFE",

  liveBadgeBg: "#EF4444",
  liveBadgeText: "#FFFFFF",
}, true);

