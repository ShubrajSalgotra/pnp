import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { cn } from '../../utils/cn';

export const authFieldClass =
  'block h-11 w-full rounded-xl border border-gray-200 bg-white px-4 py-0 text-base text-gray-900 placeholder:text-gray-400 transition focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 sm:text-[0.95rem]';

export const PasswordField: React.FC<Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>> = ({
  className,
  ...props
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input {...props} type={visible ? 'text' : 'password'} className={cn(authFieldClass, 'pr-11', className)} />
      <button
        type="button"
        className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-gray-700 dark:hover:text-slate-200"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? 'Hide password' : 'Show password'}
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
};

export const AuthAlert: React.FC<{ tone: 'error' | 'info'; children: React.ReactNode }> = ({ tone, children }) => (
  <div
    role="alert"
    className={cn(
      'flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-sm',
      tone === 'error'
        ? 'border-red-200 bg-red-50 text-red-800 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-200'
        : 'border-primary-200 bg-primary-50 text-primary-800 dark:border-primary-500/40 dark:bg-primary-500/15 dark:text-primary-100'
    )}
  >
    <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
    <span>{children}</span>
  </div>
);

export const AuthDivider: React.FC = () => (
  <div className="my-2.5 flex items-center gap-3 text-xs text-gray-500 dark:text-slate-400">
    <span className="h-px flex-1 bg-gray-200 dark:bg-slate-700" />
    or
    <span className="h-px flex-1 bg-gray-200 dark:bg-slate-700" />
  </div>
);

export const GoogleButton: React.FC<{ label: string; onClick: () => void; disabled: boolean }> = ({
  label,
  onClick,
  disabled
}) => (
  <button type="button" onClick={onClick} disabled={disabled} className="auth-google-button">
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
    {label}
  </button>
);
