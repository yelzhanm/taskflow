import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { selectIsAuthenticated, selectSessionChecked } from '../model/authSlice';
import { Loader } from '../../../shared/components';

/** Lets the user into child routes only if logged in, otherwise redirects to /login. */
export function ProtectedRoute() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const sessionChecked = useSelector(selectSessionChecked);

  if (!sessionChecked) return <Loader text="Checking session..." />;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
