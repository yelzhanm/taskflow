import { Loader } from './Loader';
import { ErrorMessage } from './ErrorMessage';

/**
 * Renders the right UI for an async status:
 * loading -> spinner, failed -> error + retry, succeeded -> children.
 * Every feature reuses it, so loading/error handling looks the same everywhere.
 */
export function AsyncContent({ status, error, onRetry, children }) {
  if (status === 'idle' || status === 'loading') return <Loader />;
  if (status === 'failed') return <ErrorMessage message={error} onRetry={onRetry} />;
  return children;
}
