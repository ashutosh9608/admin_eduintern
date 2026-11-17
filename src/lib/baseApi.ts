// src/lib/baseApi.ts

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import axios from "axios";
import { authEvents } from "../feature/auth/utils/authEvents";

export const DEFAULT_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL || "http://10.84.56.54:3000/api";

let currentBaseUrl = DEFAULT_BASE_URL;

// Load stored custom base URL if configured
(async () => {
  try {
    const saved = await AsyncStorage.getItem("custom_api_base_url");
    if (saved && saved.startsWith("http")) {
      currentBaseUrl = saved.trim().replace(/\/+$/, "");
      console.log(`🚀 [Admin BaseApi] Loaded custom Base URL: ${currentBaseUrl}`);
    }
  } catch (e) {
    console.error("Error reading custom_api_base_url:", e);
  }
})();

export function getBaseUrl(): string {
  return currentBaseUrl;
}

export async function setBaseUrl(newUrl: string): Promise<void> {
  const clean = newUrl.trim().replace(/\/+$/, "");
  currentBaseUrl = clean;
  await AsyncStorage.setItem("custom_api_base_url", clean);
  console.log(`🔄 [Admin BaseApi] Base URL updated to: ${clean}`);
}

export const BASE_URL = DEFAULT_BASE_URL;

// ==========================================
// Axios Instance (cacheLessApi)
// ==========================================
export const cacheLessApi = axios.create({
  baseURL: currentBaseUrl,
  withCredentials: true,
  timeout: 15000,
});

cacheLessApi.interceptors.request.use(
  async (config) => {
    config.baseURL = currentBaseUrl;

    if (config.url && config.url.startsWith("/")) {
      config.url = config.url.substring(1);
    }

    const token =
      (await AsyncStorage.getItem("token")) ||
      (await AsyncStorage.getItem("eduintern_token")) ||
      (await AsyncStorage.getItem("accessToken"));

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      config.headers.Cookie = `eduintern_token=${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

cacheLessApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";

    if (status === 401 && !url.includes("login")) {
      console.warn("🚨 [Axios 401] Unauthorized response detected. Triggering auth fail fallback.");
      authEvents.notifySessionExpired("Session expired. Please log in again.");
    }

    return Promise.reject(error);
  }
);

// ==========================================
// RTK Query Base Query with Dynamic URL & Auth Fallback
// ==========================================
const dynamicBaseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const token =
    (await AsyncStorage.getItem("token")) ||
    (await AsyncStorage.getItem("eduintern_token")) ||
    (await AsyncStorage.getItem("accessToken"));

  const rawBaseQuery = fetchBaseQuery({
    baseUrl: currentBaseUrl,
    prepareHeaders: (headers) => {
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
        headers.set("Cookie", `eduintern_token=${token}`);
      }
      return headers;
    },
    credentials: "include",
    timeout: 15000,
  });

  const url = typeof args === "string" ? args : args.url;
  const method = typeof args === "string" ? "GET" : args.method || "GET";

  console.log(`🌐 [Admin RTK Request] [${method}] ${currentBaseUrl}${url.startsWith("/") ? "" : "/"}${url}`);

  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error) {
    console.error(`❌ [Admin RTK Error] [${method}] ${url}:`, {
      status: result.error.status,
      data: result.error.data,
    });

    // 401 Session Expired Fallback trigger
    if (result.error.status === 401 && !url.includes("login")) {
      console.warn("🚨 [RTK 401] Session expired. Triggering auth fallback.");
      authEvents.notifySessionExpired("Your admin session has expired. Please log in again.");
    }
  }

  return result;
};

// ==========================================
// RTK Query Base API
// ==========================================
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: dynamicBaseQuery,
  tagTypes: [
    "Auth",
    "AdminStats",
    "AdminStudents",
    "AdminFaculty",
    "AdminAgents",
    "AdminVideos",
    "AdminCashPayments",
  ],
  endpoints: () => ({}),
});
