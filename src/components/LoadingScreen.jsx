import { useCallback, useEffect, useRef, useState } from 'react';

const SEEN_KEY = 'mj-intro-2026';
const HOLD_MS = 1320;

/**
 * Short brand intro: his "mj devx" wordmark - the same lockup, font and brand
 * gradient the site's own navbar uses - assembling on black with a metallic
 * sheen sweeping across the letters.
 * Shows once per session, never blocks the page underneath, and any tap,
 * click or key closes it immediately.
 */
export default function LoadingScreen() {
  const [phase, setPhase] = useState('idle');
  const timer = useRef(null);
  const closed = useRef(false);

  const close = useCallback(() => {
    if (closed.current) return;
    closed.current = true;
    clearTimeout(timer.current);
    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* private mode */ }
    setPhase('out');
    timer.current = setTimeout(() => setPhase('idle'), 420);
  }, []);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === '1'; } catch { seen = false; }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce) return undefined;
    setPhase('in');
    timer.current = setTimeout(close, HOLD_MS);
    return () => clearTimeout(timer.current);
  }, [close]);

  useEffect(() => {
    if (phase !== 'in') return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, close]);

  if (phase === 'idle') return null;

  return (
    <div
      className={`intro${phase === 'out' ? ' is-out' : ''}`}
      onClick={close}
      role="presentation"
    >
      <div className="intro-glow" aria-hidden="true" />
      <div className="intro-mark" aria-hidden="true">
        <span className="intro-word">mj devx</span>
        <span className="intro-word intro-word-sheen">mj devx</span>
      </div>
      <button
        type="button"
        className="intro-skip"
        onClick={(e) => { e.stopPropagation(); close(); }}
      >
        Skip
      </button>
    </div>
  );
}
