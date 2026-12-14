import { Button } from './Button';

/** Shown when a request failed (the "error" state). Offers a retry. */
export function ErrorMessage({ message, onRetry, retryLabel = 'Retry' }) {
  return (
    <div className="error-box" role="alert">
      <span>⚠ {message}</span>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
