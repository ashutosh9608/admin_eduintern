// src/feature/auth/api/authApi.ts

import { baseApi } from "../../../lib/baseApi";
import { LoginRequest, LoginResponse } from "../types/auth.types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: "/admin/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["Auth", "AdminStats"],
    }),
    logout: builder.mutation<{ ok?: boolean; success?: boolean }, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
  overrideExisting: true,
});

export const { useLoginMutation, useLogoutMutation } = authApi;

