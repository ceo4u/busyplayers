import type { Variants } from 'framer-motion';

/**
 * Busy Players motion language: "athletic precision, editorial calm".
 * Strictly transform + opacity only. No elastic bounces or layout-shifting properties.
 */
export const ease = {
  entrance: [0.16, 1, 0.3, 1] as const,
  enter: [0.16, 1, 0.3, 1] as const,
  hover: [0.4, 0, 0.2, 1] as const,
};

export const durations = {
  micro: 0.15,
  standard: 0.22,
  entrance: 0.3,
  press: 0.09,
  pillHover: 0.18,
  modalBackdrop: 0.16,
  modalPanel: 0.22,
  crossfade: 0.16,
  sheen: 0.9,
} as const;

export const dur = {
  micro: durations.micro,
  std: durations.standard,
  enter: durations.entrance,
} as const;

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.entrance,
      ease: ease.entrance,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
};

export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: ease.entrance,
    },
  },
};

export const hoverLift = {
  y: -2,
  transition: {
    duration: durations.pillHover,
    ease: ease.hover,
  },
};

export const pressTap = {
  scale: 0.97,
  transition: {
    duration: durations.press,
    ease: ease.hover,
  },
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
