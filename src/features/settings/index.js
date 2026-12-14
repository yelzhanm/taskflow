/** Public API of the settings feature. */
export { default as settingsReducer, selectSettings, updateSetting, resetSettings, SETTINGS_STORAGE_KEY } from './model/settingsSlice';
export { SettingsPage } from './containers/SettingsPage';
