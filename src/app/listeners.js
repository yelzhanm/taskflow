import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import { configureApi } from '../core/api/apiClient';
import { addTask, changeTaskStatus, removeTask } from '../features/tasks';
import { fetchStats } from '../features/dashboard';
import { pushNotification } from '../features/notifications';
import { logout } from '../features/auth';
import { resetSettings, updateSetting, SETTINGS_STORAGE_KEY } from '../features/settings';

/**
 * Communication between independent features.
 * Features do NOT import each other. Instead, this file (app layer) listens
 * to actions of one feature and reacts by dispatching actions of another.
 * It works like an event bus: tasks -> notifications + dashboard.
 */
export const listenerMiddleware = createListenerMiddleware();
const listen = listenerMiddleware.startListening;

// 1) A task changed -> show a notification and refresh dashboard analytics
const STATUS_TEXT = { todo: 'To do', 'in-progress': 'In progress', done: 'Done' };

listen({
  matcher: isAnyOf(addTask.fulfilled, changeTaskStatus.fulfilled, removeTask.fulfilled),
  effect: (action, api) => {
    const { settings, dashboard } = api.getState();

    if (settings.notifyOnTaskChange) {
      let message;
      if (addTask.fulfilled.match(action)) message = `Task "${action.payload.title}" was created`;
      if (changeTaskStatus.fulfilled.match(action))
        message = `Task "${action.payload.title}" moved to "${STATUS_TEXT[action.payload.status]}"`;
      if (removeTask.fulfilled.match(action)) message = 'A task was deleted';
      api.dispatch(pushNotification({ message, type: 'success' }));
    }

    // Refresh analytics only if the dashboard was already opened once
    if (dashboard.status !== 'idle') api.dispatch(fetchStats());
  },
});

// 2) A task operation failed -> show an error notification
listen({
  matcher: isAnyOf(addTask.rejected, changeTaskStatus.rejected, removeTask.rejected),
  effect: (action, api) => {
    api.dispatch(pushNotification({ message: `Operation failed: ${action.error.message}`, type: 'error' }));
  },
});

// 3) Settings changed -> save them and reconfigure the API client
function applySettings(settings) {
  configureApi({ delay: settings.apiDelay, failureRate: settings.simulateErrors ? 0.5 : 0 });
  document.documentElement.dataset.theme = settings.theme;
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    /* ignore */
  }
}

listen({
  matcher: isAnyOf(updateSetting, resetSettings),
  effect: (_action, api) => applySettings(api.getState().settings),
});

// 4) Logout -> say goodbye
listen({
  actionCreator: logout,
  effect: (_action, api) => api.dispatch(pushNotification({ message: 'You have logged out', type: 'info' })),
});

export { applySettings };
