import { useSyncExternalStore } from 'react';

const KEY = 'theme';
const FADE_MS = 350;
const root = document.documentElement;
const listeners = new Set();
let fadeTimer;

// Storage can be blocked, in which case the choice lasts until the page is closed
function getSaved() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  root.classList.add('theme-fade');
  clearTimeout(fadeTimer);
  fadeTimer = setTimeout(() => root.classList.remove('theme-fade'), FADE_MS);
  root.dataset.theme = theme;
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// The current theme, 'light' or 'dark'. index.html picks it before the page loads.
export const useTheme = () => useSyncExternalStore(subscribe, () => root.dataset.theme);

export function toggleTheme() {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Not saved, but still applied below
  }
  applyTheme(theme);
}

// Follow the device if its setting changes, until the visitor picks a theme
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  if (!getSaved()) applyTheme(event.matches ? 'dark' : 'light');
});
