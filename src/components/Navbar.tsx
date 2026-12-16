import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useBooking } from './booking/BookingContext';
import { useAuth } from '../contexts/AuthContext';
import {
  BookOpen,
  LayoutDashboard,
  Swords,
  Crown,
  LogOut,
  Menu,
  Puzzle,
  User,
  X
} from 'lucide-react';
import { DefaultAvatar } from './DefaultAvatar';

const Navbar: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const openBooking = useBooking();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const isLandingPage = location.pathname === '/' && !currentUser;

  useEffect(() => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const navigation = [
    { name: 'Learn', href: '/learn' },
    { name: 'Practice', href: '/practice-hub' },
    { name: 'Puzzles', href: '/practice' },
    { name: 'Study', href: '/study' },
  ];

  const coachNavigation = [
    { name: 'Coach Tools', href: '/coach' },
    { name: 'Students', href: '/students' },
  ];

  const getNavClassName = (href: string) => {
    const isActive = location.pathname === href;
    return [
      'rounded-full px-3.5 py-1.5 text-sm font-medium transition',
      isActive
        ? 'bg-primary-100 text-primary-900 shadow-[inset_0_1px_0_rgba(18,56,38,0.06)] dark:bg-primary-500/25 dark:text-primary-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
        : 'text-slate-600 hover:bg-primary-50 hover:text-primary-900 dark:text-white/75 dark:hover:bg-primary-500/15 dark:hover:text-white',
    ].join(' ');
  };

  return (
    <>
    <nav
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 ${['/', '/login', '/register', '/learn', '/practice-hub', '/terms', '/privacy'].includes(location.pathname) ? "font-['Manrope']" : ''}`}
    >
      <div className="pointer-events-auto w-full">
        <div className="border-b border-slate-200 bg-white/95 px-3 shadow-[0_4px_18px_rgba(0,0,0,0.05)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/90 sm:px-8">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 sm:h-16 sm:gap-4 lg:px-4">
            <Link to="/" className="group flex min-w-0 shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-2 transition">
              <img
                src="/pnp_logo.webp"
                alt="Pawnsposes logo"
                className="h-8 w-8 rounded-full object-cover ring-1 ring-slate-200 dark:ring-white/20 sm:h-9 sm:w-9"
              />
              <span className="truncate text-sm font-semibold tracking-tight text-slate-900 dark:text-white sm:text-base">
                Pawnsposes
              </span>
            </Link>

            {currentUser && (
              <div className="hidden min-w-0 flex-1 items-center justify-center gap-7 sm:flex">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`relative py-1 text-sm font-semibold transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-primary-700 after:transition-transform after:duration-200 ${
                      location.pathname === item.href
                        ? 'text-primary-800 after:scale-x-100 dark:text-white'
                        : 'text-slate-600 after:scale-x-0 hover:text-slate-900 hover:after:scale-x-100 dark:text-white/75 dark:hover:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                {currentUser.role === 'coach' && coachNavigation.map((item) => (
                  <Link key={item.name} to={item.href} className={getNavClassName(item.href)}>
                    {item.name}
                  </Link>
                ))}
              </div>
            )}

            <div className="flex shrink-0 items-center justify-end gap-2">
              {!currentUser && (
                <button
                  type="button"
                  onClick={openBooking}
                  className="inline-flex items-center rounded-full bg-primary-800 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-primary-900 sm:hidden"
                >
                  Book Free Demo
                </button>
              )}
              {currentUser ? (
                <div className="relative hidden sm:block">
                  <button
                    type="button"
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    aria-label="Open your dashboard menu"
                    title="Dashboard"
                    className="flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-primary-600/40 transition hover:ring-primary-600 focus:outline-none focus:ring-primary-700"
                  >
                    {currentUser.avatarUrl ? (
                      <img
                        src={currentUser.avatarUrl}
                        alt=""
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    ) : (
                      <DefaultAvatar className="h-9 w-9" />
                    )}
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 z-50 mt-3 w-56 origin-top-right rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/95 dark:shadow-black/40">
                      <div className="space-y-1">
                        <div className="border-b border-slate-100 px-3 pb-2 pt-1 dark:border-white/10">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{currentUser.displayName}</p>
                          <p className="truncate text-xs text-slate-500 dark:text-white/60">{currentUser.email}</p>
                        </div>
                        <Link
                          to="/dashboard"
                          className="flex items-center rounded-xl px-3 py-2 text-sm font-semibold text-primary-800 hover:bg-primary-50 dark:text-primary-200 dark:hover:bg-white/10"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          Dashboard
                        </Link>
                        <Link
                          to="/analyze"
                          className="flex items-center rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-white/85 dark:hover:bg-white/10"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <Swords className="mr-2 h-4 w-4" />
                          Opponent prep
                        </Link>
                        {currentUser.isPremium && (
                          <div className="mb-1 flex items-center gap-1 rounded-xl bg-gold-100/15 px-3 py-2 text-xs font-semibold text-gold-600 dark:text-gold-200">
                            <Crown className="h-3 w-3" />
                            Premium
                          </div>
                        )}
                        <Link
                          to="/profile"
                          className="flex items-center rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-white/85 dark:hover:bg-white/10"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <User className="mr-2 h-4 w-4" />
                          Profile & settings
                        </Link>
                        {!currentUser.isPremium && (
                          <Link
                            to="/premium"
                            className="flex items-center rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-white/85 dark:hover:bg-white/10"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <Crown className="mr-2 h-4 w-4" />
                            Upgrade to Premium
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-white/85 dark:hover:bg-white/10"
                        >
                          <LogOut className="mr-2 h-4 w-4" />
                          Sign out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="hidden items-center gap-2 sm:flex">
                  {[
                    { name: 'Learn', href: '/learn' },
                    { name: 'Practice', href: '/practice-hub' }
                  ].map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={`relative mr-4 py-1 text-sm font-semibold transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-primary-700 after:transition-transform after:duration-200 ${
                        location.pathname === item.href
                          ? 'text-primary-800 after:scale-x-100 dark:text-white'
                          : 'text-slate-600 after:scale-x-0 hover:text-slate-900 hover:after:scale-x-100 dark:text-white/75 dark:hover:text-white'
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Link
                    to="/login"
                    className="inline-flex items-center rounded-full border border-slate-200 px-4 py-1.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-white/30 dark:text-white dark:hover:bg-white/10"
                  >
                    Login
                  </Link>
                  {isLandingPage && (
                    <button
                      type="button"
                      onClick={openBooking}
                      className="inline-flex items-center rounded-full bg-primary-800 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-primary-900"
                    >
                      Book Free Demo
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`${currentUser ? 'inline-flex' : 'hidden'} h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-200 dark:border-white/25 dark:text-white dark:hover:bg-white/10 dark:focus:ring-white/30 sm:hidden`}
                aria-label="Toggle navigation"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="mx-3 mt-2 rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-2xl shadow-black/5 backdrop-blur-xl dark:border-white/15 dark:bg-slate-950/90 dark:shadow-black/30 sm:hidden">
            <div className="space-y-1">
              {currentUser ? (
                <>
                  {[{ name: 'Dashboard', href: '/dashboard' }, ...navigation, { name: 'Opponent prep', href: '/analyze' }].map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`block rounded-xl px-3 py-2 text-base font-medium transition ${
                        location.pathname === item.href
                          ? 'bg-slate-900/10 text-slate-900 dark:bg-white/15 dark:text-white'
                          : 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}

                  {currentUser.role === 'coach' && coachNavigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`block rounded-xl px-3 py-2 text-base font-medium transition ${
                        location.pathname === item.href
                          ? 'bg-slate-900/10 text-slate-900 dark:bg-white/15 dark:text-white'
                          : 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}

                  <div className="mt-3 border-t border-slate-100 pt-4 dark:border-white/10">
                    <div className="flex items-center rounded-2xl bg-slate-50 px-3 py-3 dark:bg-white/10">
                      {currentUser.avatarUrl ? (
                        <img
                          src={currentUser.avatarUrl}
                          alt=""
                          className="h-10 w-10 rounded-full object-cover ring-1 ring-slate-200 dark:ring-white/20"
                        />
                      ) : (
                        <DefaultAvatar className="h-10 w-10" />
                      )}
                      <div className="ml-3 min-w-0">
                        <div className="truncate text-base font-medium text-slate-900 dark:text-white">{currentUser.displayName}</div>
                        <div className="truncate text-sm font-medium text-slate-500 dark:text-white/60">{currentUser.email}</div>
                      </div>
                    </div>
                    <div className="mt-3 space-y-1">
                      <Link
                        to="/profile"
                        className="block rounded-lg px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Profile & settings
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="block w-full rounded-lg px-3 py-2 text-left text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
                      >
                        Sign out
                      </button>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </nav>
      {!currentUser && (
        <nav
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] font-['Manrope'] backdrop-blur-xl sm:hidden"
          aria-label="Main"
        >
          {[
            { name: 'Learn', href: '/learn', icon: BookOpen },
            { name: 'Practice', href: '/practice-hub', icon: Puzzle },
            { name: 'Login', href: '/login', icon: User }
          ].map((item) => {
            const active = location.pathname === item.href || (item.href === '/login' && location.pathname === '/register');
            return (
              <Link
                key={item.name}
                to={item.href}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center gap-0.5 py-2 text-xs font-semibold transition ${active ? 'text-primary-800' : 'text-slate-500'}`}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      )}
    </>
  );
};

export default Navbar;
