import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Loader2 } from 'lucide-react';
import { cn } from '../utils/cn';
import { AuthShell } from '../components/auth/AuthShell';
import {
  AuthAlert,
  AuthDivider,
  GoogleButton,
  PasswordField,
  authFieldClass
} from '../components/auth/AuthControls';
import { profileAnalysisService } from '../services/profileAnalysisService';
import { reportService } from '../services/reportService';
import { ReportGenerationProgress } from '../types/report';

const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    displayName: '',
    role: 'child',
    chessPlatform: 'lichess' as 'lichess' | 'chess.com',
    chessUsername: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState<ReportGenerationProgress | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('');
  
  const { register, loginWithGoogle, logout } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!formData.email || !formData.password || !formData.confirmPassword || !formData.displayName || !formData.chessUsername) {
      setError('Please fill in all fields');
      return false;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }

    return true;
  };

  const validateChessUsername = async () => {
    setLoadingMessage('Checking chess username...');
    const isValid = await reportService.validateUserExists(formData.chessPlatform, formData.chessUsername.trim());

    if (!isValid) {
      setError(`User "${formData.chessUsername}" was not found on ${formData.chessPlatform}`);
      return false;
    }

    const isTaken = await profileAnalysisService.isChessAccountTaken(
      formData.chessPlatform,
      formData.chessUsername.trim()
    );

    if (isTaken) {
      goToLoginWithExistingAccountMessage();
      return false;
    }

    return true;
  };

  const createInitialAnalysis = async (userId: string) => {
    setLoadingMessage('Syncing all of your games...');
    profileAnalysisService.setProgressCallback(setProgress);

    await profileAnalysisService.setupProfile({
      userId,
      platform: formData.chessPlatform,
      username: formData.chessUsername.trim(),
      gameCount: 20,
      allGames: true,
      generateReport: true,
    });
  };

  const goToLoginWithExistingAccountMessage = () => {
    sessionStorage.removeItem('signupOnboardingInProgress');
    navigate('/login', {
      replace: true,
      state: { message: 'Account already exists. Please sign in.' }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setError('');
      setLoading(true);
      setProgress(null);

      const usernameIsValid = await validateChessUsername();
      if (!usernameIsValid) return;

      sessionStorage.setItem('signupOnboardingInProgress', 'true');
      setLoadingMessage('Creating account...');
      const user = await register(formData.email, formData.password, formData.displayName, formData.role);
      await createInitialAnalysis(user.id);
      sessionStorage.removeItem('signupOnboardingInProgress');
      navigate('/dashboard');
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        goToLoginWithExistingAccountMessage();
        return;
      } else if (error.code === 'auth/weak-password') {
        setError('Password is too weak');
      } else {
        setError('Failed to create account. Please try again.');
      }
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      setLoading(true);
      setProgress(null);

      if (!formData.chessUsername.trim()) {
        setError('Enter your Chess.com or Lichess ID below, then press Continue with Google.');
        document.getElementById('chessUsername')?.focus();
        return;
      }

      const usernameIsValid = await validateChessUsername();
      if (!usernameIsValid) return;

      sessionStorage.setItem('signupOnboardingInProgress', 'true');
      setLoadingMessage('Creating account...');
      const result = await loginWithGoogle();

      if (!result.isNewUser) {
        await logout();
        goToLoginWithExistingAccountMessage();
        return;
      }

      await createInitialAnalysis(result.user.id);
      sessionStorage.removeItem('signupOnboardingInProgress');
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Google sign-in error:', error);
      setError('Failed to sign in with Google. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && (loadingMessage.includes('Syncing') || loadingMessage.includes('Analyzing') || progress)) {
    return (
      <AuthShell title="Syncing your games" subtitle="This can take a few minutes for active accounts.">
        <div className="flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary-700 dark:text-primary-300" />
        </div>
        <p className="mt-4 text-center text-sm leading-6 text-gray-600 dark:text-slate-300">
          We are fetching your full game history from the chess API and saving your profile.
        </p>
        <div className="mt-5 rounded-lg bg-primary-50 p-4 dark:bg-primary-500/15">
          <div className="mb-2 flex items-center justify-between gap-3 text-sm text-primary-900 dark:text-primary-100">
            <span>{progress?.message || loadingMessage}</span>
            <span>{progress?.progress || 0}%</span>
          </div>
          <div className="h-2 rounded-full bg-primary-200 dark:bg-primary-900/60">
            <div
              className="h-2 rounded-full bg-primary-600 transition-all dark:bg-primary-400"
              style={{ width: `${progress?.progress || 8}%` }}
            />
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-gray-500 dark:text-slate-400">
          Keep this tab open. Your dashboard will appear automatically when the sync is ready.
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell tab="signup" title="Create your free account" subtitle="Track your games and keep improving.">
      {error && (
        <div className="mb-3">
          <AuthAlert tone="error">{error}</AuthAlert>
        </div>
      )}

      <GoogleButton label="Continue with Google" onClick={handleGoogleSignIn} disabled={loading} />
      <AuthDivider />

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <input
          name="displayName"
          type="text"
          autoComplete="name"
          aria-label="Name"
          required
          value={formData.displayName}
          onChange={handleChange}
          className={authFieldClass}
          placeholder="Name"
        />
        <input
          name="email"
          type="email"
          autoComplete="email"
          aria-label="Email"
          required
          value={formData.email}
          onChange={handleChange}
          className={authFieldClass}
          placeholder="Email"
        />
        <div className="flex">
          <select
            name="chessPlatform"
            aria-label="Chess platform"
            value={formData.chessPlatform}
            onChange={handleChange}
            className={cn(authFieldClass, 'w-32 shrink-0 rounded-r-none border-r-0 bg-gray-50 pr-7')}
            disabled={loading}
          >
            <option value="lichess">Lichess</option>
            <option value="chess.com">Chess.com</option>
          </select>
          <input
            id="chessUsername"
            name="chessUsername"
            type="text"
            aria-label="Chess.com or Lichess ID"
            required
            value={formData.chessUsername}
            onChange={handleChange}
            className={cn(authFieldClass, 'min-w-0 rounded-l-none')}
            placeholder="Chess ID (username)"
            disabled={loading}
          />
        </div>
        <PasswordField
          name="password"
          autoComplete="new-password"
          aria-label="Password"
          required
          value={formData.password}
          onChange={handleChange}
          placeholder="Password (at least 6 characters)"
        />
        <PasswordField
          name="confirmPassword"
          autoComplete="new-password"
          aria-label="Confirm password"
          required
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm password"
        />

        <button type="submit" disabled={loading} className="landing-button-primary w-full">
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {loadingMessage || 'Creating account...'}
            </>
          ) : (
            'Sign up'
          )}
        </button>
      </form>
      <p className="mt-3 text-center text-xs leading-5 text-gray-500">
        By signing up you agree to our{' '}
        <Link to="/terms" className="font-semibold text-gray-700 underline">Terms of Service</Link> and{' '}
        <Link to="/privacy" className="font-semibold text-gray-700 underline">Privacy Policy</Link>.
      </p>
    </AuthShell>
  );
};

export default RegisterPage;
