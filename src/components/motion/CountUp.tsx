import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../lib/motion';

interface CountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  durationMs?: number;
  className?: string;
}

/**
 * Animates a number smoothly on first viewport entry (once, never repeats).
 * Uses tabular-nums to prevent horizontal layout jitter.
 */
export const CountUp: React.FC<CountUpProps> = ({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  durationMs = 700,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const [displayValue, setDisplayValue] = useState<number>(() =>
    prefersReducedMotion() ? value : 0
  );

  useEffect(() => {
    if (hasAnimatedRef.current) {
      setDisplayValue(value);
      return;
    }

    if (prefersReducedMotion()) {
      hasAnimatedRef.current = true;
      setDisplayValue(value);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      hasAnimatedRef.current = true;
      setDisplayValue(value);
      return;
    }

    let rafId = 0;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth cubic-out matching athletic precision feel
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(value * eased);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayValue(value);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            runAnimation();
            break;
          }
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, durationMs]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString('en-US');

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
