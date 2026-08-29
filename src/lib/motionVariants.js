export const prefersReducedMotion =
  typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: prefersReducedMotion ? 0.01 : 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0.01 : 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: prefersReducedMotion ? 0 : staggerChildren,
      delayChildren,
    },
  },
});

export const scaleUp = {
  hidden: { opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: prefersReducedMotion ? 0.01 : 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const hoverCardScale = prefersReducedMotion
  ? {}
  : {
      whileHover: {
        scale: 1.015,
        y: -3,
        transition: { duration: 0.2, ease: "easeOut" },
      },
    };
