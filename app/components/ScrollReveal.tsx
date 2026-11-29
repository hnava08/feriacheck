"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Dirección del reveal */
  from?: "up" | "down" | "left" | "right" | "none";
  once?: boolean;
  amount?: number;
  as?: "div" | "section" | "li" | "article" | "header" | "p" | "h2" | "h3";
};

const OFFSET = {
  up: { y: 28, x: 0 },
  down: { y: -20, x: 0 },
  left: { y: 0, x: 24 },
  right: { y: 0, x: -24 },
  none: { y: 0, x: 0 },
} as const;

/**
 * Scroll reveal — solo transform, nunca opacity.
 * (opacity se quedaba a medias y dejaba el texto fantasma)
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  from = "up",
  once = true,
  amount = 0.2,
  as = "div",
}: ScrollRevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;
  const off = OFFSET[from];

  const props: HTMLMotionProps<"div"> = {
    className: className.trim() || undefined,
    initial: reduce ? false : { transform: `translate(${off.x}px, ${off.y}px)` },
    whileInView: { transform: "translate(0px, 0px)" },
    viewport: { once, amount, margin: "0px 0px -8% 0px" },
    transition: {
      duration: reduce ? 0 : 0.5,
      delay: reduce ? 0 : delay / 1000,
      ease: [0.22, 1, 0.36, 1],
    },
  };

  return <Tag {...props}>{children}</Tag>;
}
