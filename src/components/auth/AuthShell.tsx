import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import '../landing/landing.css';
import './auth.css';

interface AuthShellProps {
  title: string;
  subtitle: string;
  /** Shows the Sign in / Sign up switch with this side selected. */
  tab?: 'signin' | 'signup';
  children: React.ReactNode;
}

const TABS = [
  { id: 'signin', label: 'Sign in', to: '/login' },
  { id: 'signup', label: 'Sign up', to: '/register' }
] as const;

/** Plain white page with a centred form, shared by sign in and sign up. */
export const AuthShell: React.FC<AuthShellProps> = ({ title, subtitle, tab, children }) => (
  <div className="landing-font relative flex min-h-[calc(100vh-5rem)] items-center px-4 pb-0.5 sm:px-6">
    {/* Covers the app's tinted background, including the strip behind the navbar */}
    <div className="fixed inset-0 bg-white" aria-hidden="true" />

    <div className="relative mx-auto w-full max-w-md">
      <div className="mb-3 text-center">
        <img src="/pnp_logo.jpeg" alt="Pawnsposes" className="mx-auto mb-1 h-9 w-9 rounded-full object-cover" />
        <h1 className="text-xl font-bold tracking-tight text-gray-950 sm:text-2xl">{title}</h1>
        <p className="text-sm text-gray-600">{subtitle}</p>
      </div>
      {tab && (
        <nav className="mb-3 grid grid-cols-2 rounded-full bg-gray-100 p-1" aria-label="Sign in or sign up">
          {TABS.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              replace
              aria-current={item.id === tab ? 'page' : undefined}
              className={cn(
                'rounded-full py-2 text-center text-sm font-semibold transition',
                item.id === tab ? 'bg-white text-gray-950 shadow-sm' : 'text-gray-500 hover:text-gray-900'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
      {children}
    </div>
  </div>
);
