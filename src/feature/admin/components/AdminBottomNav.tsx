// src/feature/admin/components/AdminBottomNav.tsx

import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePathname, useRouter } from "expo-router";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Wallet,
  Menu,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useSidebar } from "../../../hooks/useSidebar";
import { Radii } from "../../../theme/tokens/radii";
import { Spacing } from "../../../theme/tokens/spacing";

interface NavTab {
  id: string;
  label: string;
  icon: any;
  path?: string;
  isAction?: boolean;
}

const TABS: NavTab[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/(app)/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "students",
    label: "Students",
    path: "/(app)/students",
    icon: Users,
  },
  {
    id: "faculty",
    label: "Faculty",
    path: "/(app)/faculty",
    icon: GraduationCap,
  },
  {
    id: "cash-payments",
    label: "Cash Pay",
    path: "/(app)/cash-payments",
    icon: Wallet,
  },
  {
    id: "menu",
    label: "Menu",
    icon: Menu,
    isAction: true,
  },
];

export function AdminBottomNav() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  const { colors, isDark } = useTheme();
  const { toggleSidebar } = useSidebar();

  const isCurrent = (id: string, path?: string) => {
    if (!path) return false;
    if (id === "dashboard") {
      return pathname.includes("dashboard") || pathname === "/" || pathname === "/(app)";
    }
    return pathname.includes(id);
  };

  const isAuxiliaryActive =
    pathname.includes("agents") ||
    pathname.includes("classes") ||
    pathname.includes("profile");

  return (
    <View
      style={[
        styles.navBarContainer,
        {
          backgroundColor: colors.bgCard || "#FFFFFF",
          borderTopColor: colors.borderPrimary || "#E2E8F0",
          paddingBottom: Math.max(insets.bottom, 8),
        },
      ]}
    >
      <View style={styles.navRow}>
        {TABS.map((tab) => {
          const isActive = tab.isAction
            ? isAuxiliaryActive
            : isCurrent(tab.id, tab.path);
          const Icon = tab.icon;
          const activeColor = colors.primary || "#2563EB";
          const inactiveColor = colors.textTertiary || "#64748B";

          const handlePress = () => {
            if (tab.isAction) {
              toggleSidebar();
            } else if (tab.path) {
              if (pathname !== tab.path) {
                router.push(tab.path as any);
              }
            }
          };

          return (
            <Pressable
              key={tab.id}
              onPress={handlePress}
              style={({ pressed }) => [
                styles.navItem,
                {
                  opacity: pressed ? 0.75 : 1,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel={tab.label}
            >
              {/* Active Indicator Pill */}
              <View
                style={[
                  styles.iconPill,
                  isActive && {
                    backgroundColor: isDark ? colors.primary + "22" : "#EFF6FF",
                  },
                ]}
              >
                <Icon
                  size={20}
                  color={isActive ? activeColor : inactiveColor}
                />
              </View>

              {/* Label */}
              <Text
                style={[
                  styles.navLabel,
                  {
                    color: isActive ? activeColor : inactiveColor,
                    fontWeight: isActive ? "700" : "500",
                  },
                ]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navBarContainer: {
    borderTopWidth: 1,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    paddingTop: 6,
  },
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: Spacing.xs,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
  },
  iconPill: {
    width: 44,
    height: 28,
    borderRadius: Radii.full,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },
  navLabel: {
    fontSize: 11,
    textAlign: "center",
    letterSpacing: -0.2,
  },
});

export default AdminBottomNav;
