/**
 * Public API of the auth feature.
 * Other parts of the app import ONLY from here, never from inner files.
 */
export { default as authReducer, login, logout, restoreSession, selectUser } from './model/authSlice';
export { LoginPage } from './containers/LoginPage';
export { ProfilePage } from './containers/ProfilePage';
export { ProtectedRoute } from './containers/ProtectedRoute';
