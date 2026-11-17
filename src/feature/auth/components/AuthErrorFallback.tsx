// src/feature/auth/components/AuthErrorFallback.tsx

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Lock, ShieldAlert, RefreshCw, LogIn } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useAuth } from "../hook/useAuth";
import { Button } from "../../../components/ui/Button";

interface AuthErrorFallbackProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
}

export function AuthErrorFallback({
  title = "Authentication Required",
  message = "Your administrative session has expired or requires re-authentication.",
  onRetry,
  isRetrying = false,
}: AuthErrorFallbackProps) {
  const { colors } = useTheme();
  const { logout } = useAuth();

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}>
        <View style={[styles.iconBox, { backgroundColor: colors.warningBg }]}>
          <ShieldAlert size={36} color={colors.warningText} />
        </View>

        <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
        <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>

        <View style={styles.actions}>
          {onRetry && (
            <Button
              title="Retry Connection"
              variant="outline"
              icon={<RefreshCw size={16} color={colors.textPrimary} />}
              onPress={onRetry}
              loading={isRetrying}
            />
          )}

          <Button
            title="Sign In Again"
            variant="primary"
            icon={<LogIn size={16} color="#FFFFFF" />}
            onPress={() => logout()}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 380,
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  message: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: "center",
    marginBottom: 20,
  },
  actions: {
    width: "100%",
    gap: 10,
  },
});

export default AuthErrorFallback;

