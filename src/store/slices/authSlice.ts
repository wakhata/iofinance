import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface User {
  name: string
  email: string
  role: string
  initials: string
  company: string
}

interface AuthState {
  isAuthenticated: boolean
  user: User | null
}

const defaultUser: User = {
  name: 'Jane Doe',
  email: 'jane@iofinance.app',
  role: 'Admin',
  initials: 'JD',
  company: 'IOFinance Inc.',
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ email: string; name?: string }>) => {
      state.isAuthenticated = true
      const name = action.payload.name ?? defaultUser.name
      state.user = {
        ...defaultUser,
        email: action.payload.email,
        name,
        initials: name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
      }
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
    },
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
      }
    },
  },
})

export const { login, logout, updateProfile } = authSlice.actions
export default authSlice.reducer
