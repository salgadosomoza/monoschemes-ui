import { useEffect, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark' | 'system';
export type ResolvedTheme = Exclude<Theme, 'system'>;

const themeKey = 'monoschemes-theme';
const colorScheme = '(prefers-color-scheme: dark)';

function readTheme(): Theme {
  try {
    const value = window.localStorage.getItem(themeKey);
    if (value === 'light' || value === 'dark') return value;
  } catch {
    // Storage is optional.
  }
  return 'system';
}

function resolve(theme: Theme): ResolvedTheme {
  return theme === 'system' ? (window.matchMedia?.(colorScheme).matches ? 'dark' : 'light') : theme;
}

const listeners = new Set<() => void>();
let currentTheme: Theme | undefined;
const getTheme = () => currentTheme ?? readTheme();
const getResolvedTheme = () => resolve(getTheme());
const getServerTheme = (): Theme => 'system';
const getServerResolvedTheme = (): ResolvedTheme => 'light';

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function setTheme(theme: Theme) {
  currentTheme = theme;
  try {
    window.localStorage.setItem(themeKey, theme);
  } catch {
    // Retain the choice for this session when storage is unavailable.
  }
  listeners.forEach(listener => listener());
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const resolvedTheme = useSyncExternalStore(subscribe, getResolvedTheme, getServerResolvedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    if (theme !== 'system') return;
    const preference = window.matchMedia?.(colorScheme);
    const change = () => listeners.forEach(listener => listener());
    preference?.addEventListener('change', change);
    return () => preference?.removeEventListener('change', change);
  }, [theme, resolvedTheme]);

  return { theme, resolvedTheme, setTheme };
}

/** Place this script in the document head to set the first paint's theme. */
export const themeScript = `(()=>{let t;try{t=localStorage.getItem(${JSON.stringify(themeKey)})}catch{}document.documentElement.dataset.theme=t==="light"||t==="dark"?t:matchMedia(${JSON.stringify(colorScheme)}).matches?"dark":"light"})()`;
