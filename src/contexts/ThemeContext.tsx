import React, { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  /** Shows the light theme without changing the saved preference. */
  setForceLight: (forceLight: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const STORAGE_KEY = 'pawnsposes-theme';
/** Always light: the landing page and the sign-in screens. */
const PUBLIC_PATHS = ['/', '/login', '/register'];

/** Visitors who are not signed in, and the pages above, are light from the very first paint. */
const startsLight = () =>
  typeof window !== 'undefined' &&
  (PUBLIC_PATHS.includes(window.location.pathname) || !localStorage.getItem('authToken'));

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'light';

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);

  const [forceLight, setForceLight] = useState(startsLight);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark' && !forceLight);
  }, [theme, forceLight]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const setTheme = (nextTheme: Theme) => setThemeState(nextTheme);
  const toggleTheme = () => setThemeState((current) => (current === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === 'dark', toggleTheme, setTheme, setForceLight }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
