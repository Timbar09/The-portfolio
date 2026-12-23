import type { RefObject } from "react";
import type { HTMLMotionProps } from "framer-motion";

export const trapFocus = <T extends HTMLElement>(
  isActive: boolean,
  containerRef: RefObject<T | null>,
): (() => void) | undefined => {
  if (!isActive || !containerRef.current) return;

  const focusableElements = containerRef.current.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]), [data-focusable="true"]'
  );

  if (focusableElements.length === 0) return;

  const firstFocusableElement = focusableElements[0];
  const lastFocusableElement = focusableElements[focusableElements.length - 1];

  const handleFocus = (e: KeyboardEvent): void => {
    if (e.shiftKey && document.activeElement === firstFocusableElement) {
      e.preventDefault();
      lastFocusableElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastFocusableElement) {
      e.preventDefault();
      firstFocusableElement.focus();
    }
  };

  firstFocusableElement.focus();

  const keyListener = (e: KeyboardEvent): void => {
    if (e.key === "Tab") {
      handleFocus(e);
    }
  };

  document.addEventListener("keydown", keyListener);

  return () => {
    document.removeEventListener("keydown", keyListener);
  };
};

export const modalAnimationProps: HTMLMotionProps<"div"> = {
  initial: { opacity: 0, scale: 0 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { delay: 0.125 },
  },
  exit: { opacity: 0, scale: 0 },
  transition: { type: "spring", duration: 0.75 },
};
