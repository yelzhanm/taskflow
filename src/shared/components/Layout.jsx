import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/tasks', label: 'Projects & Tasks', icon: '✅' },
  { to: '/notifications', label: 'Notifications', icon: '🔔' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
  { to: '/profile', label: 'Profile', icon: '👤' },
];

/**
 * Page skeleton: sidebar + top bar + page content (<Outlet />).
 * It does not know about features — the header content is passed in as a prop
 * (headerRight), so the shared layer stays independent from features.
 */
export function Layout({ headerRight }) {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">TaskFlow</div>
        <nav>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end className="nav-link">
              <span>{link.icon}</span> {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">{headerRight}</header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
