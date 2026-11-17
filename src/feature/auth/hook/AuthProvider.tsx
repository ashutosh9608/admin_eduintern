// src/feature/auth/hook/AuthProvider.tsx

import React, {
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { useRouter, useSegments } from "expo-router";
import { useLoginMutation, useLogoutMutation } from "../api/authApi";
import { baseApi } from "../../../lib/baseApi";
import { AdminUser, LoginRequest, LoginResponse } from "../types/auth.types";
import { AuthContext } from "./AuthContext";
import { decodeJwt, isTokenValid } from "../utils/jwt";
import { authEvents } from "../utils/authEvents";

export default function AuthProvider({ children }: PropsWithChildren) {
  const router = useRouter();
  const segments = useSegments();
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isInitializing, setIsInitializing] = useState<boolean>(true);
  const [sessionExpiredNotice, setSessionExpiredNotice] = useState<string | null>(null);

  const [
    loginMutation,
    { isLoading: isLoginLoading, error: loginError },
  ] = useLoginMutation();

  const [logoutMutation, { isLoading: isLogoutLoading }] = useLogoutMutation();

  const dispatch = useDispatch();

  /**
   * Handle session expiry fallback
   */
  const handleSessionExpired = useCallback(
    async (reason?: string) => {
      console.warn("🔐 [AuthProvider] Session expired fallback triggered:", reason);
      await AsyncStorage.multiRemove(["token", "eduintern_token", "admin_user"]);
      setCurrentUser(null);
      setIsAuthenticated(false);
      setSessionExpiredNotice(reason || "Session expired. Please sign in again.");
      dispatch(baseApi.util.resetApiState());
      router.replace("/(auth)/login");
    },
    [dispatch, router]
  );

  /**
   * Subscribe to global auth events (401 from API or token invalidation)
   */
  useEffect(() => {
    const unsubscribe = authEvents.subscribe((reason) => {
      handleSessionExpired(reason);
    });
    return unsubscribe;
  }, [handleSessionExpired]);

  /**
   * Restore session on mount
   */
  const restoreSession = useCallback(async () => {
    try {
      const token =
        (await AsyncStorage.getItem("token")) ||
        (await AsyncStorage.getItem("eduintern_token"));

      if (!token) {
        setIsAuthenticated(false);
        setCurrentUser(null);
        setIsInitializing(false);
        return;
      }

      // Check token expiry
      if (!isTokenValid(token)) {
        console.warn("🔐 [AuthProvider] Token expired on restore session");
        await AsyncStorage.multiRemove(["token", "eduintern_token", "admin_user"]);
        setCurrentUser(null);
        setIsAuthenticated(false);
        setSessionExpiredNotice("Your previous session expired. Please sign in.");
        setIsInitializing(false);
        return;
      }

      // Check stored user or decode
      const storedUser = await AsyncStorage.getItem("admin_user");
      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser);
          setCurrentUser(parsed);
          setIsAuthenticated(true);
        } catch {
          // If parse fails, decode from token
          const decoded = decodeJwt(token);
          const user: AdminUser = {
            id: decoded?.sub || decoded?.id || "",
            fullName: decoded?.name || decoded?.fullName || "",
            email: decoded?.email || "",
            role: decoded?.role || "admin",
          };
          setCurrentUser(user);
          await AsyncStorage.setItem("admin_user", JSON.stringify(user));
          setIsAuthenticated(true);
        }
      } else {
        const decoded = decodeJwt(token);
        if (decoded) {
          const user: AdminUser = {
            id: decoded.sub || decoded.id || "",
            fullName: decoded.name || decoded.fullName || "",
            email: decoded.email || "",
            role: decoded.role || "admin",
          };
          setCurrentUser(user);
          await AsyncStorage.setItem("admin_user", JSON.stringify(user));
          setIsAuthenticated(true);
        } else {
          throw new Error("Could not decode user from token");
        }
      }
    } catch (error) {
      console.warn("Failed to restore admin session:", error);
      await AsyncStorage.multiRemove(["token", "eduintern_token", "admin_user"]);
      setCurrentUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsInitializing(false);
    }
  }, []);

  /**
   * Login as Admin
   */
  const login = useCallback(
    async (credentials: LoginRequest): Promise<LoginResponse> => {
      try {
        const res = await loginMutation(credentials).unwrap();

        if (res && (res.ok || res.success) && res.token) {
          const token = res.token;
          await AsyncStorage.setItem("token", token);
          await AsyncStorage.setItem("eduintern_token", token);

          const decoded = decodeJwt(token);
          const adminData: AdminUser = res.admin || res.user || {
            id: decoded?.sub || decoded?.id || "",
            fullName: decoded?.name || decoded?.fullName || "",
            email: decoded?.email || credentials.email,
            role: decoded?.role || "admin",
          };

          setCurrentUser(adminData);
          await AsyncStorage.setItem("admin_user", JSON.stringify(adminData));
          setIsAuthenticated(true);
          setSessionExpiredNotice(null);
        }
        return res;
      } catch (err: any) {
        console.error("Login mutation error:", err);
        throw err;
      }
    },
    [loginMutation]
  );

  /**
   * Logout
   */
  const logout = useCallback(async () => {
    try {
      await logoutMutation().unwrap();
    } catch (e) {
      console.log("Logout server call error:", e);
    } finally {
      await AsyncStorage.multiRemove(["token", "eduintern_token", "admin_user"]);
      setCurrentUser(null);
      setIsAuthenticated(false);
      setSessionExpiredNotice(null);
      dispatch(baseApi.util.resetApiState());
      router.replace("/(auth)/login");
    }
  }, [logoutMutation, dispatch, router]);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  /**
   * Protected Route Routing Guard
   */
  useEffect(() => {
    if (isInitializing) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inAppGroup = segments[0] === "(app)";

    if (!isAuthenticated && inAppGroup) {
      router.replace("/(auth)/login");
    } else if (isAuthenticated && inAuthGroup) {
      router.replace("/(app)/dashboard");
    }
  }, [isAuthenticated, isInitializing, segments, router]);

  const clearSessionExpiredNotice = useCallback(() => {
    setSessionExpiredNotice(null);
  }, []);

  const value = useMemo(
    () => ({
      currentUser,
      loadingCurrentUser: isInitializing,
      isAuthenticated,
      login,
      isLoginLoading,
      loginError,
      logout,
      isLogoutLoading,
      refetchUser: restoreSession,
      sessionExpiredNotice,
      clearSessionExpiredNotice,
    }),
    [
      currentUser,
      isInitializing,
      isAuthenticated,
      login,
      isLoginLoading,
      loginError,
      logout,
      isLogoutLoading,
      restoreSession,
      sessionExpiredNotice,
      clearSessionExpiredNotice,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
