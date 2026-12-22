'use client';

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react';

import { THEME_STORAGE_KEY } from './themeScript';

export type Theme = 'dark' | 'light';

// 테마의 원본은 <html data-theme> 속성이다. React는 이 값을 구독해서 읽기만 한다.
const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};

interface IThemeContext {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<IThemeContext | null>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  // 서버에서는 문서가 없으므로 기본값(다크)으로 그린다
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'dark' as const);

  const toggleTheme = useCallback(() => {
    const next: Theme = readTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // 저장이 막힌 브라우저(사생활 보호 모드 등)에서는 이번 방문 동안만 적용된다
    }
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme은 ThemeProvider 안에서만 쓸 수 있습니다.');
  return context;
};
