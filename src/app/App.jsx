import { useEffect } from 'react';
import { useDispatch, useStore } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '../shared/components';
import { LoginPage, ProfilePage, ProtectedRoute, restoreSession } from '../features/auth';
import { DashboardPage } from '../features/dashboard';
import { TasksPage } from '../features/tasks';
import { NotificationsPage, NotificationBellContainer } from '../features/notifications';
import { SettingsPage } from '../features/settings';
import { UserMenu } from './UserMenu';
import { applySettings } from './listeners';

/** Root component: application start-up and routing (which page for which URL). */
export default function App() {
  const dispatch = useDispatch();
  const store = useStore();

  useEffect(() => {
    applySettings(store.getState().settings); // theme + API config on start
    dispatch(restoreSession()); // auto-login if a token is saved
  }, [dispatch, store]);

  const header = (
    <>
      <NotificationBellContainer />
      <UserMenu />
    </>
  );

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout headerRight={header} />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
