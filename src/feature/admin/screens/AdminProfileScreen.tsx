// src/feature/admin/screens/AdminProfileScreen.tsx

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from "react-native";
import {
  UserCheck,
  ShieldCheck,
  Mail,
  Key,
  Moon,
  Sun,
  LogOut,
  Server,
  Info,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useAuth } from "../../auth/hook/useAuth";
import { AdminHeader } from "../components/AdminHeader";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { BASE_URL } from "../../../lib/baseApi";

export function AdminProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { currentUser, logout, isLogoutLoading } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to end your administrative session?",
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

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      {/* Header */}
      <AdminHeader title="Admin Profile & Security" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* User Badge Profile Card */}
        <Card style={styles.profileCard}>
          <View style={styles.avatarRow}>
            <View
              style={[
                styles.avatarCircle,
                { backgroundColor: colors.primary + "15" },
              ]}
            >
              <ShieldCheck size={36} color={colors.primary} />
            </View>

            <View style={styles.userCol}>
              {currentUser?.fullName ? (
                <Text style={[styles.userName, { color: colors.textPrimary }]}>
                  {currentUser.fullName}
                </Text>
              ) : null}
              {currentUser?.email ? (
                <Text style={[styles.userEmail, { color: colors.textTertiary }]}>
                  {currentUser.email}
                </Text>
              ) : null}
              <View style={styles.badgeRow}>
                <Badge label="ROLE: ADMIN" variant="primary" />
                <Badge label="PRIVILEGED ACCESS" variant="warning" />
              </View>
            </View>
          </View>
        </Card>

        {/* Security & System Info */}
        <Card style={styles.sectionCard}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            System & Session Details
          </Text>

          <View style={styles.infoRow}>
            <Key size={16} color={colors.textTertiary} />
            <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>
              Admin ID:
            </Text>
            <Text
              style={[styles.infoValue, { color: colors.textPrimary }]}
              numberOfLines={1}
            >
              {currentUser?.id || "N/A"}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Server size={16} color={colors.textTertiary} />
            <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>
              API Endpoint:
            </Text>
            <Text
              style={[styles.infoValue, { color: colors.textPrimary }]}
              numberOfLines={1}
            >
              {BASE_URL}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Info size={16} color={colors.textTertiary} />
            <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>
              Platform:
            </Text>
            <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
              EduIntern UGC Internship LMS v1.0.0
            </Text>
          </View>
        </Card>

        {/* Preferences */}
        <Card style={styles.sectionCard}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Preferences
          </Text>

          <View style={styles.prefRow}>
            <View style={styles.prefLabelRow}>
              {isDark ? (
                <Moon size={18} color={colors.primary} />
              ) : (
                <Sun size={18} color={colors.warning} />
              )}
              <Text style={[styles.prefText, { color: colors.textPrimary }]}>
                Dark Appearance
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: "#CBD5E1", true: colors.primary }}
            />
          </View>
        </Card>

        {/* Logout Button */}
        <Button
          title={isLogoutLoading ? "Logging out..." : "Sign Out of Admin Console"}
          variant="danger"
          size="lg"
          icon={<LogOut size={18} color="#FFFFFF" />}
          onPress={handleLogout}
          loading={isLogoutLoading}
          style={styles.logoutBtn}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 16,
  },
  profileCard: {
    padding: 16,
    borderRadius: 14,
  },
  avatarRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  userCol: {
    flex: 1,
    gap: 4,
  },
  userName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  userEmail: {
    fontSize: 13,
  },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 4,
  },
  sectionCard: {
    padding: 16,
    borderRadius: 14,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
  infoValue: {
    fontSize: 13,
    flex: 1,
  },
  prefRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  prefLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  prefText: {
    fontSize: 14,
    fontWeight: "600",
  },
  logoutBtn: {
    marginTop: 8,
  },
});

export default AdminProfileScreen;

