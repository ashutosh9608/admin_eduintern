// src/feature/auth/hook/AuthContext.tsx

import { createContext } from "react";
import { AdminUser, LoginRequest, LoginResponse } from "../types/auth.types";

export interface AuthContextType {
  currentUser: AdminUser | null;
  loadingCurrentUser: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<LoginResponse>;
  isLoginLoading: boolean;
  loginError: any;
  logout: () => Promise<void>;
  isLogoutLoading: boolean;
  refetchUser: () => Promise<void>;
  sessionExpiredNotice: string | null;
  clearSessionExpiredNotice: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  loadingCurrentUser: true,
  isAuthenticated: false,
  login: async () => ({ ok: false }),
  isLoginLoading: false,
  loginError: null,
  logout: async () => {},
  isLogoutLoading: false,
  refetchUser: async () => {},
  sessionExpiredNotice: null,
  clearSessionExpiredNotice: () => {},
});
