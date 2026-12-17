"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

type Options = {
  /** Fraction of the element that must be visible. Default 0.2 (websiteplan §2.5). */
  threshold?: number;
  /** Fire once and stop observing. Default true. */
  once?: boolean;
  rootMargin?: string;
};

/** IntersectionObserver hook. Returns [ref, inView]. */
export function useInView<T extends Element = HTMLDivElement>({
  threshold = 0.2,
  once = true,
  rootMargin = "0px",
}: Options = {}): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once, rootMargin]);

  return [ref, inView];
}
