import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '../features/auth';
import { tasksReducer } from '../features/tasks';
import { dashboardReducer } from '../features/dashboard';
import { notificationsReducer } from '../features/notifications';
import { settingsReducer } from '../features/settings';
import { listenerMiddleware } from './listeners';

/**
 * Global store. Each feature owns one "slice" of the state.
 * The app layer is the ONLY place that knows about all features.
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: tasksReducer,
    dashboard: dashboardReducer,
    notifications: notificationsReducer,
    settings: settingsReducer,
  },
  middleware: (getDefault) => getDefault().prepend(listenerMiddleware.middleware),
});
