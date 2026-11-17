// src/feature/admin/components/AdminHeader.tsx

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Image,
  Platform,
  StatusBar as RNStatusBar,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { Menu, ShieldCheck, RefreshCw } from "lucide-react-native";
import { Images } from "../../../constants/images";
import { useTheme } from "../../../hooks/useTheme";
import { useSidebar } from "../../../hooks/useSidebar";
import { useAuth } from "../../auth/hook/useAuth";
import { Radii } from "../../../theme/tokens/radii";
import { Spacing } from "../../../theme/tokens/spacing";

interface AdminHeaderProps {
  title?: string;
  subtitle?: string;
  adminName?: string;
  onRefresh?: () => void;
  rightAction?: React.ReactNode;
  showMenuButton?: boolean;
  showBrandBar?: boolean;
}

export function AdminHeader({
  title,
  subtitle,
  adminName,
  onRefresh,
  rightAction,
  showMenuButton = true,
  showBrandBar = true,
}: AdminHeaderProps) {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { openSidebar } = useSidebar();
  const { currentUser } = useAuth();

  const topPadding = Math.max(
    insets.top,
    Platform.OS === "android" ? RNStatusBar.currentHeight || 0 : 0
  );

  const displayName = adminName || currentUser?.fullName || currentUser?.email || "";
  const firstName = currentUser?.fullName
    ? currentUser.fullName.trim().split(" ")[0]
    : (currentUser?.email ? currentUser.email.split("@")[0] : "");
  const initial = (displayName.trim().charAt(0) || "A").toUpperCase();

  return (
    <View
      style={[
        styles.headerWrapper,
        {
          backgroundColor: colors.bgCard,
          borderBottomColor: colors.borderPrimary,
          paddingTop: topPadding,
        },
      ]}
    >
      <StatusBar
        style={isDark ? "light" : "dark"}
        backgroundColor={colors.bgCard}
      />

      {/* Primary Brand Bar - Exact Reference from eduintern_native */}
      {showBrandBar && (
        <View style={styles.brandRow}>
          {/* Left Brand Logo & Admin Badge */}
          <Pressable
            onPress={() => router.push("/(app)/dashboard")}
            style={styles.logoWrapper}
            accessibilityRole="button"
            accessibilityLabel="EduIntern Home"
          >
            <Image
              source={Images.headerLogo}
              resizeMode="contain"
              style={styles.logoImage}
            />
            <View
              style={[
                styles.adminBadge,
                {
                  backgroundColor: colors.primary + "14",
                  borderColor: colors.primary + "35",
                },
              ]}
            >
              <Text style={[styles.adminBadgeText, { color: colors.primary }]}>
                ADMIN
              </Text>
            </View>
          </Pressable>

          {/* Right Section: Profile Pill & Menu Drawer Button */}
          <View style={styles.rightSection}>
            {currentUser && (
              <Pressable
                onPress={() => router.push("/(app)/profile")}
                style={({ pressed }) => [
                  styles.userPill,
                  {
                    backgroundColor: colors.bgPrimary,
                    borderColor: colors.borderPrimary,
                    opacity: pressed ? 0.85 : 1,
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel="View Admin Profile"
              >
                <View
                  style={[
                    styles.avatarCircle,
                    { backgroundColor: colors.primary },
                  ]}
                >
                  <Text style={styles.avatarText}>{initial}</Text>
                </View>
                {firstName ? (
                  <Text
                    style={[styles.userNameText, { color: colors.textPrimary }]}
                    numberOfLines={1}
                  >
                    {firstName}
                  </Text>
                ) : null}
              </Pressable>
            )}

            {showMenuButton && (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={openSidebar}
                style={[
                  styles.menuButton,
                  { backgroundColor: colors.bgTertiary },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Open Navigation Sidebar"
              >
                <Menu size={22} color={colors.textPrimary} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {/* Page Context Bar (Title, Metrics, Refresh, Actions) */}
      {title && (
        <View
          style={[
            styles.pageRow,
            showBrandBar && {
              borderTopWidth: 1,
              borderTopColor: colors.borderPrimary + "40",
            },
          ]}
        >
          <View style={styles.titleCol}>
            <View style={styles.titleWithShield}>
              <Text
                style={[styles.pageTitle, { color: colors.textPrimary }]}
                numberOfLines={1}
              >
                {title}
              </Text>
              <ShieldCheck size={16} color={colors.primary} />
            </View>
            {subtitle ? (
              <Text
                style={[styles.pageSubtitle, { color: colors.textTertiary }]}
                numberOfLines={1}
              >
                {subtitle}
              </Text>
            ) : null}
          </View>

          <View style={styles.actionsCol}>
            {onRefresh && (
              <TouchableOpacity
                style={[
                  styles.iconBtn,
                  { backgroundColor: colors.bgTertiary },
                ]}
                onPress={onRefresh}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                accessibilityRole="button"
                accessibilityLabel="Refresh Data"
              >
                <RefreshCw size={15} color={colors.textSecondary} />
              </TouchableOpacity>
            )}
            {rightAction}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  headerWrapper: {
    borderBottomWidth: 1,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  brandRow: {
    height: 60,
    paddingHorizontal: Spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logoWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 4,
  },
  logoImage: {
    height: 42,
    width: 145,
  },
  adminBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radii.sm,
    borderWidth: 1,
  },
  adminBadgeText: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  userPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
    gap: 6,
    maxWidth: 130,
  },
  avatarCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  userNameText: {
    fontSize: 12,
    fontWeight: "600",
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: Radii.md,
    justifyContent: "center",
    alignItems: "center",
  },
  pageRow: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  titleCol: {
    flex: 1,
    marginRight: 10,
  },
  titleWithShield: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  pageTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  pageSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  actionsCol: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: Radii.md,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default AdminHeader;
