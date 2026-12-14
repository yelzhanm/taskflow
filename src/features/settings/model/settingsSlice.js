import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'taskflow-settings';

const defaults = {
  theme: 'light', // 'light' | 'dark'
  notifyOnTaskChange: true, // create a notification when tasks change
  apiDelay: 600, // ms, imitated network delay
  simulateErrors: false, // make ~50% of API calls fail (to demo the error state)
};

function loadSettings() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return defaults;
  }
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState: loadSettings(),
  reducers: {
    updateSetting(state, action) {
      const { name, value } = action.payload;
      state[name] = value;
    },
    resetSettings() {
      return defaults;
    },
  },
});

export const { updateSetting, resetSettings } = settingsSlice.actions;
export default settingsSlice.reducer;
export const selectSettings = (state) => state.settings;
export const SETTINGS_STORAGE_KEY = STORAGE_KEY;
