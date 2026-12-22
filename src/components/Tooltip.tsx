import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { IoIosArrowForward as LinkIcon } from "react-icons/io";

export interface TooltipProps {
  children: React.ReactNode;
  isLink?: boolean;
  styles?: React.CSSProperties;
  wrap?: boolean;
}

const Tooltip = ({
  children,
  isLink = false,
  styles = {},
  wrap = true,
}: TooltipProps) => {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState<React.CSSProperties>({});
  const [pointerLeft, setPointerLeft] = useState<number>();
  const parentRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const parent = parentRef.current?.parentNode;
    if (!parent) return;

    const show = () => {
      setPosition({});
      setPointerLeft(undefined);
      setVisible(true);
    };
    const hide = () => setVisible(false);

    parent.addEventListener("mouseenter", show);
    parent.addEventListener("mouseleave", hide);

    return () => {
      parent.removeEventListener("mouseenter", show);
      parent.removeEventListener("mouseleave", hide);
    };
  }, []);

  useEffect(() => {
    if (visible && parentRef.current && tooltipRef.current) {
      const parent = parentRef.current.parentElement;
      if (!parent) return;

      const parentRect = parent.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      const parentCenter = parentRect.left + parentRect.width / 2;

      const difference = {
        left: tooltipRect.left,
        right: window.innerWidth - tooltipRect.right,
      };

      const sideCloserToEdge =
        difference.left < difference.right ? "left" : "right";

      const isOverflowing = difference[sideCloserToEdge] < 0;

      if (isOverflowing && position.left === undefined) {
        let left = "50%";
        let translate = "-50% 0";
        let right = "auto";

        if (sideCloserToEdge === "left") {
          left = "0px";
          translate = "none";
        } else {
          right = "0px";
          left = "auto";
          translate = "none";
        }

        setPosition({ left, right, translate });
        return;
      }

      setPointerLeft(parentCenter - tooltipRect.left);
    }
  }, [visible, position]);

  const tooltipAnimationProps = {
    initial: { opacity: 0, y: -10, rotate: 0 },
    animate: {
      opacity: 1,
      y: 0,
      rotate: [0, -5, 5, 0],
    },
    exit: { opacity: 0, y: -10 },
    transition: { duration: 0.4 },
  };

  const customVariables: React.CSSProperties & { "--pointer-left": string } = {
    "--pointer-left": pointerLeft === undefined ? "50%" : `${pointerLeft}px`,
  };
  const wrapCN = wrap ? " tooltip__text--wrap" : "";

  return (
    <AnimatePresence>
      <span
        key={crypto.randomUUID()}
        ref={parentRef}
        style={{ display: "none" }}
      />

      {visible && (
        <motion.span
          key={crypto.randomUUID()}
          ref={tooltipRef}
          className="tooltip"
          {...tooltipAnimationProps}
          style={{
            ...styles,
            ...position,
            ...customVariables,
          }}
        >
          <p className={`tooltip__text${wrapCN}`}>{children}</p>
          {isLink && (
            <span className="tooltip__icon--container flex flex-ai-c">
              <LinkIcon className="tooltip__icon tooltip__icon--first" />
              <LinkIcon className="tooltip__icon tooltip__icon--second" />
            </span>
          )}
        </motion.span>
      )}
    </AnimatePresence>
  );
};

export default Tooltip;
