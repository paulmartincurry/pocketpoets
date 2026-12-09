// Visits and how far people climb, through Vercel Web Analytics on the homepage project
// (the game is served at www.paulmartincurry.com/pocketpoets/). No cookies, nothing personal.
// Custom events need a paid plan, so each milestone is counted as a visit to a page that
// doesn't exist: /pocketpoets/climb/<milestone>. Each one counts once per browser.
import { inject, pageview } from '@vercel/analytics';

const OFF = import.meta.env.DEV || import.meta.env.VITE_STUDIO === '1';

export function startAnalytics(): void {
  if (OFF) return;
  try {
    inject({ mode: 'production' });
  } catch {
    // ignore
  }
  // A crash anywhere counts as 'error' (once per browser), so a broken build shows up in
  // the numbers even when nobody reports it.
  window.addEventListener('error', () => milestone('error'));
  window.addEventListener('unhandledrejection', () => milestone('error'));
}

export function milestone(name: string): void {
  if (OFF) return;
  try {
    const key = 'poetmon_ms_' + name;
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, '1');
    const base = location.pathname.replace(/[^/]*$/, '');
    const path = `${base}climb/${name}`;
    pageview({ route: path, path });
  } catch {
    // ignore
  }
}
