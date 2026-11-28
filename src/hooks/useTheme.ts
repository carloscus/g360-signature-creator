import { createSignal, createEffect } from 'solid-js';

export function useTheme() {
  const getInitial = (): 'light' | 'dark' => {
    const stored = localStorage.getItem('g360-theme');
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  };

  const [theme, setTheme] = createSignal<'light' | 'dark'>(getInitial());

  const toggleTheme = () => {
    document.documentElement.classList.add('theme-transition');
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    setTimeout(() => document.documentElement.classList.remove('theme-transition'), 300);
  };

  createEffect(() => {
    const current = theme();
    document.documentElement.setAttribute('data-theme', current);
    localStorage.setItem('g360-theme', current);
  });

  return { theme, toggleTheme };
}
