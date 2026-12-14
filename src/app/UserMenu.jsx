import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { logout, selectUser } from '../features/auth';

/** Small user block in the top bar (composed in the app layer). */
export function UserMenu() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  if (!user) return null;
  return (
    <div className="user-menu">
      <Link to="/profile" className="avatar small">{user.name.charAt(0)}</Link>
      <span className="hide-mobile">{user.name}</span>
      <button className="btn btn-secondary" onClick={() => dispatch(logout())}>Log out</button>
    </div>
  );
}
