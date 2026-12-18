'use client';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type ThemeMode = 'auto' | 'light' | 'dark';
export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'rb_theme';

export function autoTheme(): Theme {
  // Light everywhere by default (18 Dec 2026). Visitors can still pick dark.
  return 'light';
}

interface ThemeCtx { theme: Theme; mode: ThemeMode; toggle: () => void; }
const ThemeCtx = createContext<ThemeCtx>({ theme: 'light', mode: 'auto', toggle: () => {} });
export const useTheme = () => useContext(ThemeCtx);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('auto');
  const [theme, setTheme] = useState<Theme>('light');

  const apply = useCallback((m: ThemeMode) => {
    // Public pages have one look (light, no switch). Only the admin keeps the dark option.
    const t = !location.pathname.startsWith('/admin') ? 'light' : m === 'auto' ? autoTheme() : m;
    setTheme(t);
    document.documentElement.setAttribute('data-theme', t);
  }, []);

  // Init from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    const m: ThemeMode = saved === 'light' || saved === 'dark' || saved === 'auto' ? saved : 'auto';
    setMode(m);
    apply(m);
  }, [apply]);

  // Re-check every 5 min when in auto mode
  useEffect(() => {
    if (mode !== 'auto') return;
    const id = setInterval(() => apply('auto'), 5 * 60 * 1000);
    return () => clearInterval(id);
  }, [mode, apply]);

  const toggle = useCallback(() => {
    // Plain light ↔ dark everywhere.
    const next: ThemeMode = theme === 'light' ? 'dark' : 'light';
    setMode(next);
    localStorage.setItem(STORAGE_KEY, next);
    apply(next);
  }, [mode, theme, apply]);

  return <ThemeCtx.Provider value={{ theme, mode, toggle }}>{children}</ThemeCtx.Provider>;
}
