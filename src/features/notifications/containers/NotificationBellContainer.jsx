import { useSelector } from 'react-redux';
import { useLoadOnce } from '../../../shared/hooks';
import { fetchNotifications, selectNotifications, selectUnreadCount } from '../model/notificationsSlice';
import { NotificationBell } from '../components/NotificationBell';

/** CONTAINER: the bell in the top bar. Same data as the page — one source of truth. */
export function NotificationBellContainer() {
  const { status } = useSelector(selectNotifications);
  const count = useSelector(selectUnreadCount);
  useLoadOnce(status, fetchNotifications);
  return <NotificationBell count={count} />;
}
