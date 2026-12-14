import { useDispatch, useSelector } from 'react-redux';
import { AsyncContent, Button, Card } from '../../../shared/components';
import { useDocumentTitle, useLoadOnce } from '../../../shared/hooks';
import { dismissNotification, fetchNotifications, markAllRead, selectNotifications } from '../model/notificationsSlice';
import { NotificationList } from '../components/NotificationList';

/** CONTAINER: notifications page. */
export function NotificationsPage() {
  useDocumentTitle('Notifications');
  const dispatch = useDispatch();
  const { items, status, error } = useSelector(selectNotifications);
  const reload = useLoadOnce(status, fetchNotifications);

  return (
    <div className="page">
      <h2>Notifications</h2>
      <Card
        title={`All notifications (${items.length})`}
        actions={<Button variant="secondary" onClick={() => dispatch(markAllRead())}>Mark all as read</Button>}
      >
        <AsyncContent status={status} error={error} onRetry={reload}>
          <NotificationList items={items} onDismiss={(id) => dispatch(dismissNotification(id))} />
        </AsyncContent>
      </Card>
    </div>
  );
}
