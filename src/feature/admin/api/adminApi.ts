// src/feature/admin/api/adminApi.ts

import { baseApi } from "../../../lib/baseApi";
import {
  AdminStats,
  StudentsResponse,
  UniqueFilterOptions,
  FilterStats,
  Student,
  Faculty,
  Agent,
  Video,
  CashPayment,
  StudentFilterParams,
} from "../types/admin.types";

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ----------------------------------------------------
    // Admin Dashboard Stats
    // ----------------------------------------------------
    getStats: builder.query<{ success: boolean; stats: AdminStats }, { session?: string; dateRange?: string }>({
      query: (filters) => {
        const queryParams = new URLSearchParams();
        if (filters.session && filters.session !== "all") {
          queryParams.append("session", filters.session);
        }
        if (filters.dateRange) {
          queryParams.append("dateRange", filters.dateRange);
        }
        return {
          url: `/admin/stats${queryParams.toString() ? `?${queryParams.toString()}` : ""}`,
          method: "GET",
        };
      },
      providesTags: ["AdminStats"],
    }),

    // ----------------------------------------------------
    // Students Management
    // ----------------------------------------------------
    getStudents: builder.query<StudentsResponse, StudentFilterParams>({
      query: (filters) => {
        const queryParams = new URLSearchParams();
        if (filters.page) queryParams.append("page", filters.page.toString());
        if (filters.limit) queryParams.append("limit", filters.limit.toString());
        if (filters.sortBy) queryParams.append("sortBy", filters.sortBy);
        if (filters.sortOrder) queryParams.append("sortOrder", filters.sortOrder);
        if (filters.search) queryParams.append("search", filters.search);
        if (filters.paymentFilter && filters.paymentFilter !== "all") queryParams.append("paymentFilter", filters.paymentFilter);
        if (filters.genderFilter && filters.genderFilter !== "all") queryParams.append("genderFilter", filters.genderFilter);
        if (filters.collegeFilter && filters.collegeFilter !== "all") queryParams.append("collegeFilter", filters.collegeFilter);
        if (filters.universityFilter && filters.universityFilter !== "all") queryParams.append("universityFilter", filters.universityFilter);
        if (filters.topicFilter && filters.topicFilter !== "all") queryParams.append("topicFilter", filters.topicFilter);
        if (filters.feedbackFilter && filters.feedbackFilter !== "all") queryParams.append("feedbackFilter", filters.feedbackFilter);
        if (filters.semesterFilter && filters.semesterFilter !== "all") queryParams.append("semesterFilter", filters.semesterFilter);
        if (filters.agentFilter && filters.agentFilter !== "all") queryParams.append("agentFilter", filters.agentFilter);
        if (filters.sessionFilter && filters.sessionFilter !== "all") queryParams.append("sessionFilter", filters.sessionFilter);
        if (filters.gradeFilter && filters.gradeFilter !== "all") queryParams.append("gradeFilter", filters.gradeFilter);
        if (filters.certificateFilter && filters.certificateFilter !== "all") queryParams.append("certificateFilter", filters.certificateFilter);
        if (filters.passFailFilter && filters.passFailFilter !== "all") queryParams.append("passFailFilter", filters.passFailFilter);
        if (filters.amountFilter && filters.amountFilter !== "all") queryParams.append("amountFilter", filters.amountFilter);
        if (filters.dateFrom) queryParams.append("dateFrom", filters.dateFrom);
        if (filters.dateTo) queryParams.append("dateTo", filters.dateTo);

        return {
          url: `/admin/students?${queryParams.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["AdminStudents"],
    }),

    getFilterOptions: builder.query<{ ok: boolean; filterOptions: UniqueFilterOptions & FilterStats }, void>({
      query: () => ({
        url: "/admin/students/filter-options",
        method: "GET",
      }),
    }),

    getStudentById: builder.query<{ ok: boolean; student: Student }, string>({
      query: (id) => ({
        url: `/admin/students/${id}`,
        method: "GET",
      }),
    }),

    updateStudent: builder.mutation<{ ok: boolean; message: string; student: Student }, { id: string; data: Partial<Student> }>({
      query: ({ id, data }) => ({
        url: `/admin/students/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["AdminStudents", "AdminStats"],
    }),

    deleteStudent: builder.mutation<{ ok: boolean; message: string }, string>({
      query: (id) => ({
        url: `/admin/students/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AdminStudents", "AdminStats"],
    }),

    completeAssessment: builder.mutation<
      { ok: boolean; message: string; certificateId?: string },
      { id: string; topic: string; score: number | string; grade: string; passed?: boolean }
    >({
      query: ({ id, topic, score, grade, passed }) => ({
        url: `/admin/students/${id}/assessment`,
        method: "PUT",
        body: {
          action: "completeAssessment",
          topic,
          score,
          grade,
          passed: passed !== false,
        },
      }),
      invalidatesTags: ["AdminStudents"],
    }),

    updateTopicProgress: builder.mutation<
      { ok: boolean; message: string },
      { id: string; oldTopic: string; newTopic?: string; score?: any; grade?: string }
    >({
      query: ({ id, oldTopic, newTopic, score, grade }) => ({
        url: `/admin/students/${id}/topic`,
        method: "PUT",
        body: {
          action: "updateTopicProgress",
          oldTopic,
          newTopic,
          score,
          grade,
        },
      }),
      invalidatesTags: ["AdminStudents"],
    }),

    deleteTopicProgress: builder.mutation<
      { ok: boolean; message: string },
      { id: string; topic: string }
    >({
      query: ({ id, topic }) => ({
        url: `/admin/students/${id}/topic`,
        method: "DELETE",
        body: {
          action: "deleteTopicProgress",
          topic,
        },
      }),
      invalidatesTags: ["AdminStudents"],
    }),

    // ----------------------------------------------------
    // Faculty Management
    // ----------------------------------------------------
    getFaculty: builder.query<{ success?: boolean; faculty: Faculty[] }, void>({
      query: () => ({
        url: "/admin/faculty",
        method: "GET",
      }),
      providesTags: ["AdminFaculty"],
    }),

    createFaculty: builder.mutation<{ success?: boolean; faculty: Faculty }, Partial<Faculty>>({
      query: (data) => ({
        url: "/admin/faculty",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["AdminFaculty"],
    }),

    updateFaculty: builder.mutation<{ success?: boolean; faculty: Faculty }, { id: string; data: Partial<Faculty> }>({
      query: ({ id, data }) => ({
        url: `/admin/faculty/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["AdminFaculty"],
    }),

    deleteFaculty: builder.mutation<{ success?: boolean; message?: string }, string>({
      query: (id) => ({
        url: `/admin/faculty/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AdminFaculty"],
    }),

    // ----------------------------------------------------
    // Agents Management
    // ----------------------------------------------------
    getAgents: builder.query<{ success: boolean; agents: Agent[] }, void>({
      query: () => ({
        url: "/admin/agents",
        method: "GET",
      }),
      providesTags: ["AdminAgents"],
    }),

    createAgent: builder.mutation<{ success: boolean; agent: Agent }, Partial<Agent> & { password?: string }>({
      query: (data) => ({
        url: "/admin/agents",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["AdminAgents", "AdminStats"],
    }),

    updateAgent: builder.mutation<{ success: boolean; agent: Agent }, { id: string; data: Partial<Agent> }>({
      query: ({ id, data }) => ({
        url: `/admin/agents/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["AdminAgents", "AdminStats"],
    }),

    deleteAgent: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/admin/agents/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AdminAgents", "AdminStats"],
    }),

    // ----------------------------------------------------
    // Classes / Videos Management
    // ----------------------------------------------------
    getVideos: builder.query<Video[], { topic?: string } | void>({
      query: (args) => {
        const topic = args?.topic;
        const url = topic ? `/videos?topic=${encodeURIComponent(topic)}` : "/videos";
        return {
          url,
          method: "GET",
        };
      },
      providesTags: ["AdminVideos"],
    }),

    createVideo: builder.mutation<Video, Partial<Video>>({
      query: (data) => ({
        url: "/videos",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["AdminVideos"],
    }),

    updateVideo: builder.mutation<Video, { id: string; data: Partial<Video> }>({
      query: ({ id, data }) => ({
        url: `/videos/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["AdminVideos"],
    }),

    deleteVideo: builder.mutation<{ success?: boolean }, string>({
      query: (id) => ({
        url: `/videos/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AdminVideos"],
    }),

    // ----------------------------------------------------
    // Cash Payments Management
    // ----------------------------------------------------
    getCashPayments: builder.query<{ success: boolean; payments: CashPayment[] }, void>({
      query: () => ({
        url: "/payments/cash-payments",
        method: "GET",
      }),
      providesTags: ["AdminCashPayments"],
    }),

    approveOrRejectCashPayment: builder.mutation<
      { success: boolean; message?: string },
      { studentId: string; action: "approve" | "reject"; rejectionReason?: string }
    >({
      query: (data) => ({
        url: "/payments/approve-cash-payment",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["AdminCashPayments", "AdminStudents", "AdminStats"],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetStatsQuery,
  useGetStudentsQuery,
  useGetFilterOptionsQuery,
  useGetStudentByIdQuery,
  useUpdateStudentMutation,
  useDeleteStudentMutation,
  useCompleteAssessmentMutation,
  useUpdateTopicProgressMutation,
  useDeleteTopicProgressMutation,
  useGetFacultyQuery,
  useCreateFacultyMutation,
  useUpdateFacultyMutation,
  useDeleteFacultyMutation,
  useGetAgentsQuery,
  useCreateAgentMutation,
  useUpdateAgentMutation,
  useDeleteAgentMutation,
  useGetVideosQuery,
  useCreateVideoMutation,
  useUpdateVideoMutation,
  useDeleteVideoMutation,
  useGetCashPaymentsQuery,
  useApproveOrRejectCashPaymentMutation,
} = adminApi;

