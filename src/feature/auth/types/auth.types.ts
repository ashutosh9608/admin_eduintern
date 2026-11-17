// src/feature/auth/types/auth.types.ts

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  role: string;
  [key: string]: any;
}

export interface LoginResponse {
  ok?: boolean;
  success?: boolean;
  token?: string;
  admin?: AdminUser;
  user?: AdminUser;
  error?: string;
}

export interface CurrentUserResponse {
  ok?: boolean;
  success?: boolean;
  admin?: AdminUser;
  user?: AdminUser;
  data?: AdminUser;
}

