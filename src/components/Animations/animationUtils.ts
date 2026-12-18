import type { TargetAndTransition, Transition, Variants } from "framer-motion";

type AnimationPreset = {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
};

const transitionValues = (duration: number, delay: number): Transition => ({
  duration,
  delay,
  ease: [0.37, 0, 0.63, 1],
});

function makeAnimation(
  initial: TargetAndTransition,
  animate: TargetAndTransition,
  duration: number,
  delay: number,
): AnimationPreset {
  const transition = transitionValues(duration, delay);
  return {
    initial,
    animate: { ...animate, transition },
  };
}

export const fadeInUp = (
  duration: number = 1,
  delay: number = 0,
): AnimationPreset =>
  makeAnimation({ opacity: 0, y: 20 }, { opacity: 1, y: 0 }, duration, delay);

export const fadeInDown = (
  duration: number = 1,
  delay: number = 0,
): AnimationPreset =>
  makeAnimation({ opacity: 0, y: -20 }, { opacity: 1, y: 0 }, duration, delay);

export const fadeInRight = (
  duration: number = 1,
  delay: number = 0,
): AnimationPreset =>
  makeAnimation({ opacity: 0, x: -50 }, { opacity: 1, x: 0 }, duration, delay);

export const fadeInLeft = (
  duration: number = 1,
  delay: number = 0,
): AnimationPreset =>
  makeAnimation({ opacity: 0, x: 50 }, { opacity: 1, x: 0 }, duration, delay);

export const tilt = (
  duration: number = 1,
  delay: number = 0,
): AnimationPreset =>
  makeAnimation(
    { perspective: 1000, rotateX: 60, rotateY: 10, scale: 0.85 },
    { perspective: 1000, rotateX: 0, rotateY: 0, scale: 1 },
    duration,
    delay,
  );

export const enter = (
  duration: number = 1,
  delay: number = 0,
): AnimationPreset =>
  makeAnimation(
    { scale: 0, opacity: 0 },
    { scale: 1, opacity: 1 },
    duration,
    delay,
  );

// PAGE TRANSITION VARIANTS

const appear: Variants = {
  initial: { opacity: 0 },
  enter: { opacity: 1, transition: { duration: 1 } },
  exit: { opacity: 1 },
};

const slideUp: Variants = {
  initial: { scaleY: 0 },
  enter: { scaleY: 0 },
  exit: {
    scaleY: 1,

    transition: { duration: 0.75, ease: [0.61, 1, 0.88, 1] },
  },
};

const dropBack: Variants = {
  initial: { scale: 1 },
  enter: { scale: 1 },
  exit: {
    scale: 0.9,
    transition: { duration: 0.75 },
  },
};

export const pageTransitionVariants = { appear, slideUp, dropBack };
export const animations = {
  fadeInUp,
  fadeInDown,
  fadeInRight,
  fadeInLeft,
  tilt,
  enter,
};
