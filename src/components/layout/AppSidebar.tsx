import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Crown,
  CalendarPlus,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Puzzle,
  Swords,
  Target,
  User
} from 'lucide-react';
import { useBooking } from '../booking/BookingContext';
import { useAuth } from '../../contexts/AuthContext';
import { DefaultAvatar } from '../DefaultAvatar';

/** Every place a signed-in student goes. Each has its own icon and colour so kids can find it by sight. */
const ITEMS = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, tint: 'bg-emerald-100 text-emerald-700' },
  { name: 'Learn', href: '/learn', icon: BookOpen, tint: 'bg-sky-100 text-sky-700' },
  { name: 'Practice', href: '/practice-hub', icon: Target, tint: 'bg-amber-100 text-amber-700' },
  { name: 'Puzzles', href: '/practice', icon: Puzzle, tint: 'bg-rose-100 text-rose-700' },
  { name: 'Study', href: '/study', icon: GraduationCap, tint: 'bg-violet-100 text-violet-700' },
  { name: 'Opponent prep', href: '/analyze', icon: Swords, tint: 'bg-orange-100 text-orange-700' }
] as const;

const isActive = (pathname: string, href: string) => pathname === href || (href !== '/dashboard' && pathname.startsWith(href + '/'));

function ProfileMenu({ compact = false, collapsed = false }: { compact?: boolean; collapsed?: boolean }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  if (!currentUser) return null;

  const signOut = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const avatar = currentUser.avatarUrl ? (
    <img src={currentUser.avatarUrl} alt="" className="h-9 w-9 shrink-0 rounded-full object-cover" />
  ) : (
    <DefaultAvatar className="h-9 w-9 shrink-0" />
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label="Account menu"
        className={
          compact
            ? 'flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-primary-600/30'
            : `flex w-full items-center rounded-2xl p-2 text-left transition hover:bg-slate-100 dark:hover:bg-white/5 ${collapsed ? 'justify-center' : 'gap-3'}`
        }
      >
        {avatar}
        {!compact && !collapsed && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">{currentUser.displayName}</span>
              <span className="block truncate text-xs text-slate-500 dark:text-white/55">{currentUser.email}</span>
            </span>
            <ChevronUp className={`h-4 w-4 shrink-0 text-slate-400 transition ${open ? '' : 'rotate-180'}`} />
          </>
        )}
      </button>

      {open && (
        <div
          className={`absolute z-50 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-white/10 dark:bg-slate-950 ${
            compact ? 'right-0 top-12' : collapsed ? 'bottom-0 left-full ml-2' : 'bottom-full left-0 mb-2'
          }`}
        >
          {currentUser.isPremium && (
            <div className="mb-1 flex items-center gap-1 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
              <Crown className="h-3 w-3" />
              Premium
            </div>
          )}
          <Link to="/profile" className="flex items-center rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-white/85 dark:hover:bg-white/10">
            <User className="mr-2 h-4 w-4" />
            Profile & settings
          </Link>
          {!currentUser.isPremium && (
            <Link to="/premium" className="flex items-center rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-white/85 dark:hover:bg-white/10">
              <Crown className="mr-2 h-4 w-4" />
              Upgrade to Premium
            </Link>
          )}
          <button
            type="button"
            onClick={signOut}
            className="flex w-full items-center rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-white/85 dark:hover:bg-white/10"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export const AppSidebar: React.FC = () => {
  const { pathname } = useLocation();
  const openBooking = useBooking();
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('pnp_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });
  const toggle = () =>
    setCollapsed((value) => {
      try {
        localStorage.setItem('pnp_sidebar_collapsed', String(!value));
      } catch {
        /* storage blocked */
      }
      return !value;
    });

  return (
    <>
      {/* Desktop: a full-height sidebar */}
      <aside
        aria-label="Main navigation"
        className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-slate-200 bg-white py-5 transition-[width] duration-200 dark:border-white/10 dark:bg-slate-950 md:flex ${
          collapsed ? 'w-[4.5rem] px-2' : 'w-52 px-2.5'
        }`}
      >
        <div className={`mb-6 flex items-center ${collapsed ? 'flex-col gap-3' : 'justify-between px-2'}`}>
          <Link to="/dashboard" className="flex min-w-0 items-center gap-3" title="Dashboard">
            <img src="/pnp_logo.webp" alt="" className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-primary-600/20" />
            {!collapsed && <span className="truncate text-[15px] font-extrabold tracking-tight text-slate-900 dark:text-white">Pawnsposes</span>}
          </Link>
          <button
            type="button"
            onClick={toggle}
            aria-label={collapsed ? 'Expand the sidebar' : 'Minimise the sidebar'}
            title={collapsed ? 'Expand' : 'Minimise'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto">
          {ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                aria-current={active ? 'page' : undefined}
                title={collapsed ? item.name : undefined}
                className={`group flex items-center rounded-2xl py-2 text-sm font-semibold transition ${collapsed ? 'justify-center px-0' : 'gap-2.5 px-2.5'} ${
                  active
                    ? 'bg-primary-800 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-white/80 dark:hover:bg-white/5'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition group-hover:scale-105 ${
                    active ? 'bg-white/15 text-white' : item.tint
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                </span>
                {!collapsed && item.name}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={openBooking}
          title="Book a free class"
          aria-label="Book a free class"
          className="mb-3 flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#e7ac20] py-2.5 text-sm font-bold text-[#2a1d00] transition hover:bg-[#f0b52a]"
        >
          <CalendarPlus className="h-5 w-5" />
          {!collapsed && 'Book free class'}
        </button>

        <div className="border-t border-slate-100 pt-3 dark:border-white/10">
          <ProfileMenu collapsed={collapsed} />
        </div>
      </aside>

      {/* Phone: a slim top bar and tabs along the bottom */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur dark:border-white/10 dark:bg-slate-950/95 md:hidden">
        <Link to="/dashboard" className="flex items-center gap-2.5">
          <img src="/pnp_logo.webp" alt="" className="h-8 w-8 rounded-full object-cover" />
          <span className="text-[15px] font-extrabold tracking-tight text-slate-900 dark:text-white">Pawnsposes</span>
        </Link>
        <div className="flex items-center gap-2.5">
          <button type="button" onClick={openBooking} className="rounded-full bg-[#e7ac20] px-3 py-1.5 text-xs font-bold text-[#2a1d00]">
            Free class
          </button>
          <ProfileMenu compact />
        </div>
      </header>
      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:border-white/10 dark:bg-slate-950/95 md:hidden"
      >
        {ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              to={item.href}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center gap-0.5 py-2 text-[10.5px] font-semibold ${active ? 'text-primary-800 dark:text-white' : 'text-slate-500'}`}
            >
              <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${active ? item.tint : ''}`}>
                <item.icon className="h-[18px] w-[18px]" />
              </span>
              {item.name === 'Opponent prep' ? 'Opponent' : item.name}
            </Link>
          );
        })}
      </nav>
    </>
  );
};
