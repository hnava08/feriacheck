"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "header";
};

/** Fallback de scroll reveal cuando animation-timeline no está disponible. */
export function ScrollReveal({
  children,
  className = "",
  style,
  delay = 0,
  as: Tag = "div",
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const supportsTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "view()");

    if (supportsTimeline) {
      el.classList.add("fc-scroll-rise");
      if (delay) el.style.animationDelay = `${delay}ms`;
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-inview");
          io.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`fc-reveal-base ${className}`.trim()}
      style={{
        ...style,
        ["--reveal-delay" as string]: `${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}
