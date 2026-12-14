import { useState } from 'react';
import { Button } from '../../../shared/components';

/**
 * PRESENTER: only UI. Knows nothing about Redux or the API.
 * Receives data and callbacks through props.
 */
export function LoginForm({ onSubmit, isLoading, error }) {
  const [email, setEmail] = useState('demo@taskflow.dev');
  const [password, setPassword] = useState('demo123');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ email, password });
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1>TaskFlow</h1>
      <p className="muted">Sign in to manage your projects</p>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>
      {error && <div className="error-box">⚠ {error}</div>}
      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Signing in...' : 'Sign in'}
      </Button>
      <p className="muted small">Demo: demo@taskflow.dev / demo123</p>
    </form>
  );
}
