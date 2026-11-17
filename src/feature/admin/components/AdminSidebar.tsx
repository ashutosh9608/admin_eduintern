// src/feature/admin/components/AdminSidebar.tsx

import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
  ScrollView,
  Switch,
  Alert,
  Image,
  Platform,
  StatusBar as RNStatusBar,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePathname, useRouter } from "expo-router";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Award,
  Video,
  Wallet,
  UserCheck,
  ShieldCheck,
  X,
  LogOut,
  Moon,
  Sun,
  ChevronRight,
} from "lucide-react-native";
import { Images } from "../../../constants/images";
import { useSidebar } from "../../../hooks/useSidebar";
import { useTheme } from "../../../hooks/useTheme";
import { useAuth } from "../../auth/hook/useAuth";
import { Radii } from "../../../theme/tokens/radii";
import { Spacing } from "../../../theme/tokens/spacing";

const SIDEBAR_WIDTH = Math.min(Dimensions.get("window").width * 0.84, 340);

interface SidebarItem {
  id: string;
  label: string;
  path: string;
  icon: any;
  desc?: string;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/(app)/dashboard",
    icon: LayoutDashboard,
    desc: "Metrics, charts & stats",
  },
  {
    id: "students",
    label: "Students",
    path: "/(app)/students",
    icon: Users,
    desc: "Directory, exams & topics",
  },
  {
    id: "faculty",
    label: "Faculty",
    path: "/(app)/faculty",
    icon: GraduationCap,
    desc: "Instructors & assignments",
  },
  {
    id: "agents",
    label: "Agents",
    path: "/(app)/agents",
    icon: Award,
    desc: "Commission & referrals",
  },
  {
    id: "classes",
    label: "Classes & Videos",
    path: "/(app)/classes",
    icon: Video,
    desc: "Live streams & recordings",
  },
  {
    id: "cash-payments",
    label: "Cash Payments",
    path: "/(app)/cash-payments",
    icon: Wallet,
    desc: "Approve & reject offline pay",
  },
  {
    id: "profile",
    label: "Profile & Settings",
    path: "/(app)/profile",
    icon: UserCheck,
    desc: "Admin security & API",
  },
];

export function AdminSidebar() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  const { isOpen, closeSidebar } = useSidebar();
  const { colors, isDark, toggleTheme } = useTheme();
  const { currentUser, logout } = useAuth();

  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: isOpen ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [isOpen, anim]);

  if (!isOpen) return null;

  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [-SIDEBAR_WIDTH, 0],
  });

  const backdropOpacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.55],
  });

  const topPadding = Math.max(
    insets.top,
    Platform.OS === "android" ? RNStatusBar.currentHeight || 0 : 0
  );

  const handleNavigate = (path: string) => {
    closeSidebar();
    router.push(path as any);
  };

  const handleLogout = () => {
    closeSidebar();
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to exit your administrative session?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await logout();
          },
        },
      ]
    );
  };

  const displayName = currentUser?.fullName || currentUser?.email || "";
  const initial = (displayName.charAt(0) || "A").toUpperCase();

  return (
    <View style={StyleSheet.absoluteFill}>
      {/* Backdrop */}
      <TouchableWithoutFeedback onPress={closeSidebar}>
        <Animated.View
          style={[
            styles.backdrop,
            { opacity: backdropOpacity },
          ]}
        />
      </TouchableWithoutFeedback>

      {/* Drawer Panel */}
      <Animated.View
        style={[
          styles.drawer,
          {
            width: SIDEBAR_WIDTH,
            backgroundColor: colors.bgCard,
            paddingTop: topPadding + 10,
            paddingBottom: Math.max(insets.bottom, 16),
            transform: [{ translateX }],
          },
        ]}
      >
        {/* Top Header with Brand Logo & Close button */}
        <View style={[styles.header, { borderBottomColor: colors.borderPrimary + "60" }]}>
          <View style={styles.brandGroup}>
            <Image
              source={Images.headerLogo}
              resizeMode="contain"
              style={styles.headerLogo}
            />
            <View
              style={[
                styles.adminTag,
                {
                  backgroundColor: colors.primary + "14",
                  borderColor: colors.primary + "35",
                },
              ]}
            >
              <Text style={[styles.adminTagText, { color: colors.primary }]}>
                ADMIN
              </Text>
            </View>
          </View>

          <Pressable
            onPress={closeSidebar}
            style={[
              styles.closeButton,
              {
                backgroundColor: colors.bgTertiary,
                borderColor: colors.borderPrimary + "40",
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Close Navigation"
          >
            <X size={18} color={colors.textPrimary} />
          </Pressable>
        </View>

        {/* User Info Card */}
        {currentUser ? (
          <View style={[styles.userCard, { backgroundColor: colors.bgPrimary, borderColor: colors.borderPrimary + "50" }]}>
            <View style={[styles.userAvatar, { backgroundColor: colors.primary }]}>
              <Text style={styles.userAvatarText}>{initial}</Text>
            </View>
            <View style={styles.userMeta}>
              {currentUser.fullName ? (
                <Text style={[styles.userName, { color: colors.textPrimary }]} numberOfLines={1}>
                  {currentUser.fullName}
                </Text>
              ) : null}
              {currentUser.email ? (
                <Text style={[styles.userEmail, { color: colors.textTertiary }]} numberOfLines={1}>
                  {currentUser.email}
                </Text>
              ) : null}
              <View style={styles.roleRow}>
                <ShieldCheck size={12} color={colors.primary} />
                <Text style={[styles.roleLabel, { color: colors.primary }]}>Administrator</Text>
              </View>
            </View>
          </View>
        ) : null}

        {/* Navigation List */}
        <ScrollView
          contentContainerStyle={styles.navContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>
            ADMIN NAVIGATION
          </Text>

          {SIDEBAR_ITEMS.map((item) => {
            const isActive = pathname.includes(item.id);
            const Icon = item.icon;

            return (
              <Pressable
                key={item.id}
                onPress={() => handleNavigate(item.path)}
                style={({ pressed }) => [
                  styles.navCard,
                  {
                    backgroundColor: isActive
                      ? (isDark ? colors.primary + "1E" : "#EFF6FF")
                      : colors.bgCard,
                    borderColor: isActive
                      ? colors.primary
                      : colors.borderPrimary + "40",
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel={item.label}
              >
                <View
                  style={[
                    styles.iconBox,
                    {
                      backgroundColor: isActive
                        ? colors.primary
                        : (isDark ? colors.bgTertiary : "#F1F5F9"),
                    },
                  ]}
                >
                  <Icon
                    size={18}
                    color={isActive ? "#FFFFFF" : colors.textSecondary}
                  />
                </View>

                <View style={styles.navLabelContainer}>
                  <Text
                    style={[
                      styles.navTitle,
                      {
                        color: isActive ? colors.primary : colors.textPrimary,
                        fontWeight: isActive ? "700" : "600",
                      },
                    ]}
                  >
                    {item.label}
                  </Text>
                  {item.desc ? (
                    <Text
                      style={[styles.navDesc, { color: colors.textTertiary }]}
                      numberOfLines={1}
                    >
                      {item.desc}
                    </Text>
                  ) : null}
                </View>

                <ChevronRight
                  size={16}
                  color={isActive ? colors.primary : colors.textTertiary}
                />
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Footer Actions (Appearance + Logout) */}
        <View style={[styles.footer, { borderTopColor: colors.borderPrimary + "60" }]}>
          {/* Appearance Switch */}
          <View style={styles.themeToggleRow}>
            <View style={styles.themeLabelBox}>
              {isDark ? (
                <Moon size={18} color={colors.primary} />
              ) : (
                <Sun size={18} color={colors.warning} />
              )}
              <Text style={[styles.themeLabel, { color: colors.textPrimary }]}>
                Dark Appearance
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: "#CBD5E1", true: colors.primary }}
              thumbColor={Platform.OS === "android" ? (isDark ? "#FFFFFF" : "#F8FAFC") : undefined}
            />
          </View>

          {/* Logout Button */}
          <Pressable
            onPress={handleLogout}
            style={({ pressed }) => [
              styles.logoutButton,
              { opacity: pressed ? 0.85 : 1 },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Logout"
          >
            <LogOut size={18} color="#FFFFFF" />
            <Text style={styles.logoutButtonText}>Log Out</Text>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#000000",
  },
  drawer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    elevation: 16,
    shadowColor: "#000",
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  headerLogo: {
    height: 38,
    width: 140,
  },
  adminTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radii.sm,
    borderWidth: 1,
  },
  adminTagText: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    padding: Spacing.sm + 2,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: 10,
  },
  userAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  userAvatarText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  userMeta: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: "700",
  },
  userEmail: {
    fontSize: 11,
    marginTop: 1,
  },
  roleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 3,
  },
  roleLabel: {
    fontSize: 10,
    fontWeight: "700",
  },
  navContent: {
    padding: Spacing.md,
    gap: 6,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginBottom: 6,
    marginTop: 2,
  },
  navCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: Radii.xl,
    borderWidth: 1,
    marginBottom: 4,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  navLabelContainer: {
    flex: 1,
  },
  navTitle: {
    fontSize: 14,
  },
  navDesc: {
    fontSize: 11,
    marginTop: 1,
  },
  footer: {
    borderTopWidth: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    gap: 12,
  },
  themeToggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  themeLabelBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  themeLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
  logoutButton: {
    height: 46,
    borderRadius: Radii.xl,
    backgroundColor: "#EF4444",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  logoutButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});

export default AdminSidebar;
