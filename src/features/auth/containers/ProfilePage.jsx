import { useDispatch, useSelector } from 'react-redux';
import { logout, selectUser, updateProfile } from '../model/authSlice';
import { ProfileCard } from '../components/ProfileCard';
import { useDocumentTitle } from '../../../shared/hooks';

/** CONTAINER for the profile page. */
export function ProfilePage() {
  useDocumentTitle('Profile');
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  return (
    <div className="page">
      <h2>Profile</h2>
      <ProfileCard
        user={user}
        onSave={(changes) => dispatch(updateProfile(changes))}
        onLogout={() => dispatch(logout())}
      />
    </div>
  );
}
