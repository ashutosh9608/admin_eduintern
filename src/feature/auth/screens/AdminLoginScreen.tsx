// src/feature/auth/screens/AdminLoginScreen.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  StatusBar as RNStatusBar,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  AlertTriangle,
  Server,
  CheckCircle2,
} from "lucide-react-native";
import { useAuth } from "../hook/useAuth";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Card } from "../../../components/ui/Card";
import { Images, images } from "../../../constants/images";
import { getBaseUrl, setBaseUrl } from "../../../lib/baseApi";
import { Radii } from "../../../theme/tokens/radii";

export function AdminLoginScreen() {
  const insets = useSafeAreaInsets();
  const { login, isLoginLoading, sessionExpiredNotice, clearSessionExpiredNotice } = useAuth();
  const { colors } = useTheme();
  const { showSuccess, showError } = useFeedback();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Server URL settings toggle
  const [showServerConfig, setShowServerConfig] = useState(false);
  const [serverUrlInput, setServerUrlInput] = useState(getBaseUrl());
  const [serverSaved, setServerSaved] = useState(false);

  const handleSaveServerUrl = async () => {
    if (!serverUrlInput.trim().startsWith("http")) {
      showError("URL must start with http:// or https://");
      return;
    }
    await setBaseUrl(serverUrlInput.trim());
    setServerSaved(true);
    showSuccess("API Base URL updated!");
    setTimeout(() => setServerSaved(false), 2500);
  };

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    setErrorMessage(null);
    clearSessionExpiredNotice();

    try {
      const res = await login({ email: email.trim().toLowerCase(), password });
      if (res.ok || res.success) {
        showSuccess("Logged in successfully!");
      } else {
        setErrorMessage(res.error || "Invalid credentials.");
        showError(res.error || "Login failed");
      }
    } catch (err: any) {
      console.error("Admin login error:", err);
      let msg = "An unexpected error occurred.";

      if (err?.status === 401 || err?.data?.error?.includes("Invalid credentials")) {
        msg = "Invalid email or password.";
      } else if (err?.status === 403 || err?.data?.error?.includes("deactivated")) {
        msg = "Admin account is deactivated. Contact system administrator.";
      } else if (err?.status === "FETCH_ERROR" || err?.message?.includes("Network")) {
        msg = `Unable to connect to server at ${getBaseUrl()}. Please check network or configure server URL below.`;
      } else if (err?.data?.error) {
        msg = err.data.error;
      }

      setErrorMessage(msg);
      showError(msg);
    }
  };

  const topPadding = Math.max(
    insets.top,
    Platform.OS === "android" ? RNStatusBar.currentHeight || 0 : 0
  );
  const bottomPadding = Math.max(insets.bottom, 24);

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.bgPrimary }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: topPadding + 20,
            paddingBottom: bottomPadding,
          },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header Branding */}
        <View style={styles.header}>
          <Image
            source={Images.headerLogo}
            style={styles.logo}
            resizeMode="contain"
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
            <ShieldCheck size={14} color={colors.primary} />
            <Text style={[styles.adminBadgeText, { color: colors.primary }]}>
              ADMIN CONSOLE
            </Text>
          </View>
          <Text style={[styles.subtitle, { color: colors.textTertiary }]}>
            Secure sign in for EduIntern platform administrators
          </Text>
        </View>

        {/* Login Card */}
        <Card style={styles.card}>
          {/* Session Expired Notice if user was kicked by 401 */}
          {sessionExpiredNotice && (
            <View
              style={[
                styles.noticeBox,
                { backgroundColor: colors.warningBg, borderColor: colors.warning + "60" },
              ]}
            >
              <AlertTriangle size={18} color={colors.warningText} />
              <Text style={[styles.noticeText, { color: colors.warningText }]}>
                {sessionExpiredNotice}
              </Text>
            </View>
          )}

          {/* Security Notice */}
          <View
            style={[
              styles.securityBanner,
              { backgroundColor: colors.primary + "10", borderColor: colors.primary + "30" },
            ]}
          >
            <ShieldCheck size={18} color={colors.primary} />
            <View style={styles.bannerTextContainer}>
              <Text style={[styles.bannerTitle, { color: colors.primary }]}>
                Restricted Portal
              </Text>
              <Text style={[styles.bannerDesc, { color: colors.textSecondary }]}>
                This console is exclusively for authorized administrators. All activities are monitored.
              </Text>
            </View>
          </View>

          {/* Error Message Alert */}
          {errorMessage && (
            <View
              style={[
                styles.errorBox,
                { backgroundColor: colors.dangerBg, borderColor: colors.danger + "40" },
              ]}
            >
              <AlertCircle size={18} color={colors.danger} />
              <Text style={[styles.errorText, { color: colors.dangerText }]}>
                {errorMessage}
              </Text>
            </View>
          )}

          {/* Form */}
          <View style={styles.form}>
            <Input
              label="Admin Email"
              placeholder="Enter your admin email"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                setErrorMessage(null);
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              leftIcon={<Mail size={18} color={colors.textTertiary} />}
            />

            <Input
              label="Password"
              placeholder="Enter password"
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                setErrorMessage(null);
              }}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              leftIcon={<Lock size={18} color={colors.textTertiary} />}
              rightIcon={
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  {showPassword ? (
                    <EyeOff size={18} color={colors.primary} />
                  ) : (
                    <Eye size={18} color={colors.textTertiary} />
                  )}
                </TouchableOpacity>
              }
            />

            <Button
              title={isLoginLoading ? "Signing in..." : "Access Admin Portal"}
              onPress={handleSubmit}
              loading={isLoginLoading}
              variant="primary"
              size="lg"
              style={styles.loginBtn}
            />
          </View>

          {/* Server Config Accordion */}
          <TouchableOpacity
            style={styles.serverToggle}
            onPress={() => setShowServerConfig(!showServerConfig)}
          >
            <Server size={14} color={colors.textTertiary} />
            <Text style={[styles.serverToggleText, { color: colors.textTertiary }]}>
              {showServerConfig ? "Hide Server URL Config" : "Configure API Base URL"}
            </Text>
          </TouchableOpacity>

          {showServerConfig && (
            <View style={[styles.serverBox, { backgroundColor: colors.bgPrimary }]}>
              <Input
                label="API Base URL"
                value={serverUrlInput}
                onChangeText={setServerUrlInput}
                placeholder="http://10.0.2.2:3000/api"
                autoCapitalize="none"
              />
              <Button
                title={serverSaved ? "Saved!" : "Update Server URL"}
                variant="outline"
                size="sm"
                icon={serverSaved ? <CheckCircle2 size={14} color={colors.success} /> : undefined}
                onPress={handleSaveServerUrl}
              />
            </View>
          )}
        </Card>

        {/* Security Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textMuted }]}>
            EduIntern LMS • Official Admin Application
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  logo: {
    width: 210,
    height: 56,
    marginBottom: 12,
  },
  adminBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
    marginBottom: 8,
  },
  adminBadgeText: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  subtitle: {
    fontSize: 13,
    textAlign: "center",
    maxWidth: 280,
  },
  card: {
    padding: 20,
    borderRadius: 16,
  },
  noticeBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    gap: 10,
    marginBottom: 14,
  },
  noticeText: {
    fontSize: 13,
    fontWeight: "600",
    flex: 1,
  },
  securityBanner: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    gap: 10,
    marginBottom: 14,
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 2,
  },
  bannerDesc: {
    fontSize: 11,
    lineHeight: 16,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    gap: 10,
    marginBottom: 14,
  },
  errorText: {
    fontSize: 13,
    flex: 1,
  },
  form: {
    marginTop: 4,
  },
  loginBtn: {
    marginTop: 8,
  },
  serverToggle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 18,
    paddingVertical: 6,
  },
  serverToggleText: {
    fontSize: 12,
    fontWeight: "600",
  },
  serverBox: {
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  footer: {
    alignItems: "center",
    marginTop: 28,
  },
  footerText: {
    fontSize: 12,
  },
});

export default AdminLoginScreen;
