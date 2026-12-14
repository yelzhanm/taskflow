import { Link } from 'react-router-dom';

/** PRESENTER: bell icon with the unread counter. */
export function NotificationBell({ count }) {
  return (
    <Link to="/notifications" className="bell" title="Notifications">
      🔔{count > 0 && <span className="bell-count">{count}</span>}
    </Link>
  );
}
