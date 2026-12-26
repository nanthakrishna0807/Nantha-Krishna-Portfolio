import { useEffect, useState } from 'react';

/**
 * First-visit portfolio loading sequence (~880ms, plays once per session).
 * Draws the NK monogram in light blue, runs a single horizontal glitch sweep,
 * then fades away to reveal the page underneath.
 */
export function IntroOverlay() {
  const [phase, setPhase] = useState<'active' | 'exit' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    try {
      return sessionStorage.getItem('nk-intro-seen') ? 'done' : 'active';
    } catch {
      return 'active';
    }
  });

  useEffect(() => {
    if (phase === 'done') return;

    try {
      sessionStorage.setItem('nk-intro-seen', '1');
    } catch {
      // Ignore storage errors
    }

    const exitTimer = window.setTimeout(() => setPhase('exit'), 640);
    const doneTimer = window.setTimeout(() => setPhase('done'), 940);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`intro-overlay${phase === 'exit' ? ' exit' : ''}`}
      aria-hidden="true"
    >
      <div className="intro-monogram-wrap">
        <svg className="intro-nk-svg" viewBox="0 0 120 76" fill="none">
          {/* N stroke */}
          <path
            className="intro-stroke"
            d="M 20 60 V 16 L 52 60 V 16"
            stroke="#70C7FF"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* K stroke */}
          <path
            className="intro-stroke"
            style={{ animationDelay: '0.12s' }}
            d="M 70 16 V 60 M 102 16 L 72 39 L 103 60"
            stroke="#C5E9FF"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="intro-glitch-sweep" />
      </div>
    </div>
  );
}

/**
 * Route navigation glitch overlay (~260ms, non-blocking).
 * Splits momentarily into horizontal bands with a light-blue scan line.
 */
interface RouteGlitchOverlayProps {
  triggerKey: string;
}

export function RouteGlitchOverlay({ triggerKey }: RouteGlitchOverlayProps) {
  const [visible, setVisible] = useState(false);
  const [prevKey, setPrevKey] = useState(triggerKey);

  if (prevKey !== triggerKey) {
    setPrevKey(triggerKey);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      setVisible(true);
    }
  }

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 280);
    return () => window.clearTimeout(timer);
  }, [visible, triggerKey]);

  if (!visible) return null;

  return (
    <div key={triggerKey} className="route-glitch-overlay" aria-hidden="true">
      <span className="glitch-band band-1" />
      <span className="glitch-band band-2" />
      <span className="glitch-band band-3" />
      <span className="glitch-band band-4" />
      <span className="glitch-scanline" />
    </div>
  );
}

/**
 * Book-page theme turn overlay (~520ms, non-blocking).
 * Shows the outgoing theme surface turning away with a curved edge & soft shadow,
 * immediately revealing the live page in the new theme underneath.
 */
interface ThemeTurnOverlayProps {
  turnEvent: { id: number; fromTheme: 'dark' | 'light'; direction: 'rtl' | 'ltr' } | null;
}

export function ThemeTurnOverlay({ turnEvent }: ThemeTurnOverlayProps) {
  if (!turnEvent) return null;

  return (
    <div
      key={turnEvent.id}
      className={`theme-turn-overlay from-${turnEvent.fromTheme} dir-${turnEvent.direction}`}
      aria-hidden="true"
    >
      <div className="theme-turn-page">
        <span className="theme-turn-curl" />
      </div>
    </div>
  );
}
