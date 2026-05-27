import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type SettingsTab = 'Profile' | 'Security' | 'Notifications' | 'Billing'

interface UiState {
  searchQuery: string
  settingsTab: SettingsTab
}

const initialState: UiState = {
  searchQuery: '',
  settingsTab: 'Profile',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    setSettingsTab: (state, action: PayloadAction<SettingsTab>) => {
      state.settingsTab = action.payload
    },
  },
})

export const { setSearchQuery, setSettingsTab } = uiSlice.actions
export default uiSlice.reducer
