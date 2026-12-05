"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

export function ScrollReveal({ as: Element = "div", children, className = "", delay = 0 }: {
  as?: "div" | "section";
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.dataset.visible = "true";
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -24px", threshold: .08 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <Element ref={(element) => { ref.current = element; }} className={`scroll-reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>{children}</Element>;
}
