import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

/**
 * User data structure
 */
export interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
  phone?: string
  createdAt: string
  updatedAt: string
}

interface UserState {
  data: User | null
  isLoading: boolean
  error: string | null
}

const initialState: UserState = {
  data: null,
  isLoading: false,
  error: null,
}

/**
 * User slice for managing current user data
 */
export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.data = action.payload
      state.isLoading = false
      state.error = null
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
      state.isLoading = false
    },
    clear: (state) => {
      state.data = null
      state.isLoading = false
      state.error = null
    },
  },
})

export const { setUser, setLoading, setError, clear } = userSlice.actions
export default userSlice.reducer
