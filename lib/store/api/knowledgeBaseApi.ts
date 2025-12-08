import { createApi } from '@reduxjs/toolkit/query/react'
import { createPublicBaseQuery, serviceUrls } from './baseQuery'

/**
 * Types for knowledge base entities
 * These match the API response shapes
 */
export interface Course {
  id: string
  name: string
  description?: string
  universityId?: string
  modules?: Module[]
  prerequisites?: string[]
  createdAt: string
  updatedAt: string
}

export interface Module {
  id: string
  name: string
  description?: string
  courseId: string
  parentModuleId?: string
  order: number
  level: number
  children?: Module[]
  createdAt: string
  updatedAt: string
}

export interface University {
  id: string
  name: string
  description?: string
  logoUrl?: string
  website?: string
  faculties?: Faculty[]
  createdAt: string
  updatedAt: string
}

export interface Faculty {
  id: string
  name: string
  universityId: string
  degrees?: Degree[]
}

export interface Degree {
  id: string
  name: string
  facultyId: string
  type: 'bachelor' | 'master' | 'doctorate' | 'other'
}

export interface Question {
  id: string
  title: string
  content: string
  type: 'selection' | 'value' | 'boolean' | 'void'
  courseId?: string
  moduleId?: string
  difficulty?: number
  answers?: Answer[]
  createdAt: string
  updatedAt: string
}

export interface Answer {
  id: string
  content: string
  isCorrect: boolean
  questionId: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore?: boolean
}

/**
 * Knowledge Base API for client-side data fetching
 * Used in CSR pages where SSG isn't appropriate
 */
export const knowledgeBaseApi = createApi({
  reducerPath: 'knowledgeBaseApi',
  baseQuery: createPublicBaseQuery(serviceUrls.knowledgeBase),
  tagTypes: ['Course', 'Module', 'University', 'Question'],
  endpoints: (builder) => ({
    // Courses
    getCourses: builder.query<PaginatedResponse<Course>, { page?: number; pageSize?: number } | void>({
      query: (params) => ({
        url: '/courses',
        params: params || {},
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'Course' as const, id })),
              { type: 'Course', id: 'LIST' },
            ]
          : [{ type: 'Course', id: 'LIST' }],
    }),

    getCourse: builder.query<Course, string>({
      query: (id) => `/courses/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Course', id }],
    }),

    // Modules
    getModules: builder.query<Module[], { courseId?: string; parentModuleId?: string } | void>({
      query: (params) => ({
        url: '/modules',
        params: params || {},
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Module' as const, id })),
              { type: 'Module', id: 'LIST' },
            ]
          : [{ type: 'Module', id: 'LIST' }],
    }),

    getModule: builder.query<Module, string>({
      query: (id) => `/modules/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Module', id }],
    }),

    // Universities
    getUniversities: builder.query<PaginatedResponse<University>, void>({
      query: () => '/universities',
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'University' as const, id })),
              { type: 'University', id: 'LIST' },
            ]
          : [{ type: 'University', id: 'LIST' }],
    }),

    getUniversity: builder.query<University, string>({
      query: (id) => `/universities/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'University', id }],
    }),

    getFaculties: builder.query<Faculty[], string>({
      query: (universityId) => `/universities/${universityId}/faculties`,
    }),

    // Questions
    getQuestions: builder.query<
      PaginatedResponse<Question>,
      { page?: number; pageSize?: number; courseId?: string; moduleId?: string } | void
    >({
      query: (params) => ({
        url: '/questions',
        params: params || {},
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'Question' as const, id })),
              { type: 'Question', id: 'LIST' },
            ]
          : [{ type: 'Question', id: 'LIST' }],
    }),

    getQuestion: builder.query<Question, string>({
      query: (id) => `/questions/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Question', id }],
    }),
  }),
})

// Export hooks for usage in components
export const {
  useGetCoursesQuery,
  useGetCourseQuery,
  useGetModulesQuery,
  useGetModuleQuery,
  useGetUniversitiesQuery,
  useGetUniversityQuery,
  useGetFacultiesQuery,
  useGetQuestionsQuery,
  useGetQuestionQuery,
} = knowledgeBaseApi
