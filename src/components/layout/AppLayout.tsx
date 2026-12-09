import React from 'react';

interface AppLayoutProps {
  children: React.ReactNode;
}

/** Page frame for signed-in pages. Navigation lives in the top navbar. */
export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => (
  <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#071017] dark:text-slate-100">
    <main className="mx-auto w-full max-w-7xl px-4 pb-8 pt-2 sm:px-6 lg:px-8">{children}</main>
  </div>
);
