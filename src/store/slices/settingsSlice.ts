import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SettingsState {
  theme: 'light' | 'dark';
  aiEnabled: boolean;
  notificationsEnabled: boolean;
}

const initialState: SettingsState = {
  theme: 'light',
  aiEnabled: true,
  notificationsEnabled: true
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    setAiEnabled: (state, action: PayloadAction<boolean>) => {
      state.aiEnabled = action.payload;
    },
    setNotificationsEnabled: (state, action: PayloadAction<boolean>) => {
      state.notificationsEnabled = action.payload;
    }
  }
});

export const { setTheme, setAiEnabled, setNotificationsEnabled } = settingsSlice.actions;

export default settingsSlice.reducer;
