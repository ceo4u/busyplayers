import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { prefersReducedMotion } from '../../lib/motion';

/**
 * Top-of-page 2px cobalt progress bar on route transitions (200ms in, 200ms out).
 * Uses transform (scaleX) and opacity only; zero layout shift.
 */
export const RouteProgress: React.FC = () => {
  const { pathname, search } = useLocation();
  const isFirstMount = useRef(true);
  const [phase, setPhase] = useState<'idle' | 'in' | 'out'>('idle');

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (prefersReducedMotion()) {
      return;
    }

    setPhase('in');
    const outTimer = window.setTimeout(() => {
      setPhase('out');
    }, 200);
    const doneTimer = window.setTimeout(() => {
      setPhase('idle');
    }, 420);

    return () => {
      window.clearTimeout(outTimer);
      window.clearTimeout(doneTimer);
    };
  }, [pathname, search]);

  if (phase === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none origin-left bg-[#0284C7]"
      style={{
        transform: phase === 'in' ? 'scaleX(0.92)' : 'scaleX(1)',
        opacity: phase === 'out' ? 0 : 1,
        transition:
          phase === 'in'
            ? 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 100ms ease-out'
            : 'transform 160ms ease-out, opacity 200ms ease-out',
      }}
    />
  );
};
