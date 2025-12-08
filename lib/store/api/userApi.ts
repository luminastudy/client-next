import { createApi } from '@reduxjs/toolkit/query/react'
import { createAuthBaseQuery, serviceUrls } from './baseQuery'

/**
 * User profile and settings types
 */
export interface UserProfile {
  id: string
  email: string
  username?: string
  displayName?: string
  avatarUrl?: string
  universityId?: string
  facultyId?: string
  degreeId?: string
  createdAt: string
  updatedAt: string
}

export interface UserSettings {
  id: string
  userId: string
  theme: 'light' | 'dark' | 'system'
  language: 'en' | 'he' | 'es'
  notifications: {
    email: boolean
    push: boolean
    weeklyDigest: boolean
  }
  accessibility: {
    reduceMotion: boolean
    highContrast: boolean
    fontSize: 'sm' | 'md' | 'lg'
  }
}

export interface CourseEnrollment {
  id: string
  userId: string
  courseId: string
  status: 'active' | 'completed' | 'withdrawn'
  progress: number
  enrolledAt: string
  completedAt?: string
}

export interface CourseProgress {
  courseId: string
  completedModules: string[]
  currentModuleId?: string
  lastAccessedAt: string
  totalProgress: number
}

/**
 * User Service API for authenticated user operations
 * All endpoints require authentication
 */
export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: createAuthBaseQuery(serviceUrls.userService),
  tagTypes: ['Profile', 'Settings', 'Enrollment', 'Progress'],
  endpoints: (builder) => ({
    // Profile
    getProfile: builder.query<UserProfile, void>({
      query: () => '/profile',
      providesTags: ['Profile'],
    }),

    updateProfile: builder.mutation<UserProfile, Partial<UserProfile>>({
      query: (body) => ({
        url: '/profile',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Profile'],
    }),

    // Settings
    getSettings: builder.query<UserSettings, void>({
      query: () => '/settings',
      providesTags: ['Settings'],
    }),

    updateSettings: builder.mutation<UserSettings, Partial<UserSettings>>({
      query: (body) => ({
        url: '/settings',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Settings'],
    }),

    // Enrollments
    getEnrollments: builder.query<CourseEnrollment[], void>({
      query: () => '/enrollments',
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Enrollment' as const, id })),
              { type: 'Enrollment', id: 'LIST' },
            ]
          : [{ type: 'Enrollment', id: 'LIST' }],
    }),

    enrollInCourse: builder.mutation<CourseEnrollment, string>({
      query: (courseId) => ({
        url: '/enrollments',
        method: 'POST',
        body: { courseId },
      }),
      invalidatesTags: [{ type: 'Enrollment', id: 'LIST' }],
    }),

    withdrawFromCourse: builder.mutation<void, string>({
      query: (enrollmentId) => ({
        url: `/enrollments/${enrollmentId}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Enrollment', id: 'LIST' }],
    }),

    // Progress
    getCourseProgress: builder.query<CourseProgress, string>({
      query: (courseId) => `/progress/${courseId}`,
      providesTags: (_result, _error, courseId) => [{ type: 'Progress', id: courseId }],
    }),

    updateProgress: builder.mutation<CourseProgress, { courseId: string; moduleId: string; completed: boolean }>({
      query: ({ courseId, ...body }) => ({
        url: `/progress/${courseId}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (_result, _error, { courseId }) => [{ type: 'Progress', id: courseId }],
    }),
  }),
})

// Export hooks for usage in components
export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useGetEnrollmentsQuery,
  useEnrollInCourseMutation,
  useWithdrawFromCourseMutation,
  useGetCourseProgressQuery,
  useUpdateProgressMutation,
} = userApi
