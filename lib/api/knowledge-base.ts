/**
 * Server-side data fetching layer for SSG/ISR
 * These functions are used in Server Components and generateStaticParams
 */

const KNOWLEDGE_BASE_URL = process.env.KNOWLEDGE_BASE_URL || process.env.NEXT_PUBLIC_KNOWLEDGE_BASE_URL

// Check if API is available
const isApiAvailable = () => !!KNOWLEDGE_BASE_URL

interface Course {
  id: string
  name: string
  description: string
  universityId?: string
  modules?: unknown[]
  prerequisites?: string[]
  createdAt: string
  updatedAt: string
}

interface University {
  id: string
  name: string
  description?: string
  faculties?: Faculty[]
  createdAt: string
  updatedAt: string
}

interface Faculty {
  id: string
  name: string
  universityId: string
}

interface Question {
  id: string
  title: string
  content: string
  courseId?: string
  createdAt: string
  updatedAt: string
}

interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

/**
 * Fetch all courses (SSG with ISR)
 */
export async function fetchCourses(): Promise<PaginatedResponse<Course>> {
  if (!isApiAvailable()) {
    console.warn('KNOWLEDGE_BASE_URL not configured - returning empty courses')
    return { data: [], total: 0, page: 1, pageSize: 10 }
  }

  const res = await fetch(`${KNOWLEDGE_BASE_URL}/courses`, {
    next: { revalidate: 3600 }, // ISR: revalidate every hour
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch courses: ${res.status}`)
  }

  return res.json()
}

/**
 * Fetch a single course by ID (SSG with ISR)
 */
export async function fetchCourse(id: string): Promise<Course | null> {
  if (!isApiAvailable()) {
    console.warn('KNOWLEDGE_BASE_URL not configured - returning null course')
    return null
  }

  const res = await fetch(`${KNOWLEDGE_BASE_URL}/courses/${id}`, {
    next: { revalidate: 3600 }, // ISR: revalidate every hour
  })

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch course ${id}: ${res.status}`)
  }

  return res.json()
}

/**
 * Fetch all course IDs for static generation
 */
export async function fetchAllCourseIds(): Promise<string[]> {
  if (!isApiAvailable()) {
    console.warn('KNOWLEDGE_BASE_URL not configured - returning empty course IDs')
    return []
  }

  const res = await fetch(`${KNOWLEDGE_BASE_URL}/courses?pageSize=1000`, {
    cache: 'force-cache',
  })

  if (!res.ok) {
    console.error('Failed to fetch course IDs for static generation')
    return []
  }

  const data: PaginatedResponse<Course> = await res.json()
  return data.data.map((course) => course.id)
}

/**
 * Fetch all universities (SSG with ISR)
 */
export async function fetchUniversities(): Promise<PaginatedResponse<University>> {
  if (!isApiAvailable()) {
    console.warn('KNOWLEDGE_BASE_URL not configured - returning empty universities')
    return { data: [], total: 0, page: 1, pageSize: 10 }
  }

  const res = await fetch(`${KNOWLEDGE_BASE_URL}/universities`, {
    next: { revalidate: 3600 },
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch universities: ${res.status}`)
  }

  return res.json()
}

/**
 * Fetch a single university by ID (SSG with ISR)
 */
export async function fetchUniversity(id: string): Promise<University | null> {
  if (!isApiAvailable()) {
    console.warn('KNOWLEDGE_BASE_URL not configured - returning null university')
    return null
  }

  const res = await fetch(`${KNOWLEDGE_BASE_URL}/universities/${id}`, {
    next: { revalidate: 3600 },
  })

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch university ${id}: ${res.status}`)
  }

  return res.json()
}

/**
 * Fetch faculties for a university (SSG with ISR)
 */
export async function fetchUniversityFaculties(universityId: string): Promise<Faculty[]> {
  if (!isApiAvailable()) {
    console.warn('KNOWLEDGE_BASE_URL not configured - returning empty faculties')
    return []
  }

  const res = await fetch(`${KNOWLEDGE_BASE_URL}/universities/${universityId}/faculties`, {
    next: { revalidate: 3600 },
  })

  if (!res.ok) {
    return []
  }

  return res.json()
}

/**
 * Fetch all university IDs for static generation
 */
export async function fetchAllUniversityIds(): Promise<string[]> {
  if (!isApiAvailable()) {
    console.warn('KNOWLEDGE_BASE_URL not configured - returning empty university IDs')
    return []
  }

  const res = await fetch(`${KNOWLEDGE_BASE_URL}/universities?pageSize=1000`, {
    cache: 'force-cache',
  })

  if (!res.ok) {
    console.error('Failed to fetch university IDs for static generation')
    return []
  }

  const data: PaginatedResponse<University> = await res.json()
  return data.data.map((uni) => uni.id)
}

/**
 * Fetch questions with pagination (SSG with ISR)
 */
export async function fetchQuestions(params?: {
  page?: number
  pageSize?: number
  courseId?: string
}): Promise<PaginatedResponse<Question>> {
  if (!isApiAvailable()) {
    console.warn('KNOWLEDGE_BASE_URL not configured - returning empty questions')
    return { data: [], total: 0, page: 1, pageSize: 10 }
  }

  const searchParams = new URLSearchParams()
  if (params?.page) searchParams.set('page', String(params.page))
  if (params?.pageSize) searchParams.set('pageSize', String(params.pageSize))
  if (params?.courseId) searchParams.set('courseId', params.courseId)

  const url = `${KNOWLEDGE_BASE_URL}/questions${searchParams.toString() ? `?${searchParams}` : ''}`

  const res = await fetch(url, {
    next: { revalidate: 1800 }, // ISR: revalidate every 30 minutes
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch questions: ${res.status}`)
  }

  return res.json()
}

/**
 * Fetch a single question by ID (SSG with ISR)
 */
export async function fetchQuestion(id: string): Promise<Question | null> {
  if (!isApiAvailable()) {
    console.warn('KNOWLEDGE_BASE_URL not configured - returning null question')
    return null
  }

  const res = await fetch(`${KNOWLEDGE_BASE_URL}/questions/${id}`, {
    next: { revalidate: 1800 },
  })

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch question ${id}: ${res.status}`)
  }

  return res.json()
}

/**
 * Fetch all question IDs for static generation
 */
export async function fetchAllQuestionIds(): Promise<string[]> {
  if (!isApiAvailable()) {
    console.warn('KNOWLEDGE_BASE_URL not configured - returning empty question IDs')
    return []
  }

  const res = await fetch(`${KNOWLEDGE_BASE_URL}/questions?pageSize=1000`, {
    cache: 'force-cache',
  })

  if (!res.ok) {
    console.error('Failed to fetch question IDs for static generation')
    return []
  }

  const data: PaginatedResponse<Question> = await res.json()
  return data.data.map((q) => q.id)
}
