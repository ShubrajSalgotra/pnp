import React from 'react';
import { AppSidebar } from './AppSidebar';

interface AppLayoutProps {
  children: React.ReactNode;
}

/** Frame for every page a signed-in student sees: the sidebar, and the page using the full height. */
export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => (
  <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#071017] dark:text-slate-100 md:flex">
    <AppSidebar />
    <main className="min-w-0 flex-1 px-4 pb-24 pt-4 sm:px-6 md:pb-10 md:pt-6 lg:px-10">
      <div className="mx-auto w-full max-w-[1600px]">{children}</div>
    </main>
  </div>
);
