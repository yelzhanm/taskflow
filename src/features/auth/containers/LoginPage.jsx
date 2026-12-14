import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { login, selectAuthError, selectAuthStatus, selectIsAuthenticated } from '../model/authSlice';
import { LoginForm } from '../components/LoginForm';
import { useDocumentTitle } from '../../../shared/hooks';

/**
 * CONTAINER: connects the presenter (LoginForm) to the store.
 * Reads state with useSelector and sends actions with useDispatch.
 */
export function LoginPage() {
  useDocumentTitle('Sign in');
  const dispatch = useDispatch();
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  if (isAuthenticated) return <Navigate to="/" replace />;

  return (
    <div className="login-page">
      <LoginForm
        onSubmit={(credentials) => dispatch(login(credentials))}
        isLoading={status === 'loading'}
        error={status === 'failed' ? error : null}
      />
    </div>
  );
}
