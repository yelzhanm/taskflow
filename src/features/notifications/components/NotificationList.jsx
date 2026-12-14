const ICONS = { info: 'ℹ️', success: '✅', warning: '⚠️', error: '❌' };

/** PRESENTER: list of notifications. */
export function NotificationList({ items, onDismiss }) {
  if (items.length === 0) return <p className="muted">No notifications yet.</p>;
  return (
    <ul className="notification-list">
      {items.map((n) => (
        <li key={n.id} className={n.read ? 'read' : 'unread'}>
          <span>{ICONS[n.type] ?? 'ℹ️'}</span>
          <div className="task-main">
            <span>{n.message}</span>
            <span className="muted small">{new Date(n.createdAt).toLocaleString()}</span>
          </div>
          <button className="icon-btn" onClick={() => onDismiss(n.id)} title="Dismiss">✕</button>
        </li>
      ))}
    </ul>
  );
}
