import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../lib/motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  minHeight?: string | number;
}

/**
 * IntersectionObserver scroll reveal wrapper.
 * Fires once (threshold 0.15, rootMargin -40px), animates only transform + opacity,
 * preserves layout space (0 CLS), and respects prefers-reduced-motion.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delayMs = 0,
  minHeight,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState<boolean>(() => prefersReducedMotion());
  const [visible, setVisible] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      const isReduced = mq.matches;
      setReduced(isReduced);
      if (isReduced) setVisible(true);
    };
    onChange();
    mq.addEventListener?.('change', onChange);

    if (mq.matches) {
      return () => mq.removeEventListener?.('change', onChange);
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return () => mq.removeEventListener?.('change', onChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.15,
        rootMargin: '-40px',
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      mq.removeEventListener?.('change', onChange);
    };
  }, []);

  const style: React.CSSProperties = reduced
    ? { minHeight }
    : {
        minHeight,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 12px, 0)',
        transitionProperty: 'opacity, transform',
        transitionDuration: '300ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: delayMs ? `${delayMs}ms` : undefined,
        willChange: visible ? 'auto' : 'opacity, transform',
      };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
};
