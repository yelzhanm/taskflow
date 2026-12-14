import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

/**
 * Dispatches an async thunk when the component mounts,
 * but only if the data was not loaded yet (status === 'idle').
 * Returns a `reload` function for "Retry" buttons.
 */
export function useLoadOnce(status, thunk) {
  const dispatch = useDispatch();
  useEffect(() => {
    if (status === 'idle') dispatch(thunk());
  }, [status, thunk, dispatch]);
  return () => dispatch(thunk());
}
