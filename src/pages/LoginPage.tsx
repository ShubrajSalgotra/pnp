import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { AuthShell } from '../components/auth/AuthShell';
import {
  AuthAlert,
  AuthDivider,
  GoogleButton,
  PasswordField,
  authFieldClass
} from '../components/auth/AuthControls';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const notice = (location.state as { message?: string } | null)?.message;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/dashboard');
    } catch (error: any) {
      setError('Failed to sign in. Please check your credentials.');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Google sign-in error:', error);
      setError('Failed to sign in with Google. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell tab="signin" title="Log in to save your progress" subtitle="Track your games and keep improving.">
      {(notice || error) && (
        <div className="mb-3">
          <AuthAlert tone={error ? 'error' : 'info'}>{error || notice}</AuthAlert>
        </div>
      )}

      <GoogleButton label="Continue with Google" onClick={handleGoogleSignIn} disabled={loading} />
      <AuthDivider />

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <input
          name="email"
          type="email"
          autoComplete="email"
          aria-label="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={authFieldClass}
          placeholder="Email"
        />
        <PasswordField
          name="password"
          autoComplete="current-password"
          aria-label="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button type="submit" disabled={loading} className="landing-button-primary w-full">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </AuthShell>
  );
};

export default LoginPage;
