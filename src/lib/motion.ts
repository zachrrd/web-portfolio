import type { Transition, Variants } from "framer-motion";

export const premiumEase = [0.22, 1, 0.36, 1] as const;

export const revealTransition: Transition = {
  duration: 0.45,
  ease: premiumEase,
};

export const heroEnterVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
};

export const revealVariants: Variants = {
  hidden: { opacity: 1, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
};

export const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

export const reducedMotionVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
};

export const revealViewport = { once: true, amount: "some" } as const;
