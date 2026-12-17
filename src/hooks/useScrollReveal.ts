import { useEffect, useRef, useState, type RefObject } from 'react';

export interface UseScrollRevealOptions {
  /** Intersection ratio required before revealing (default: 0.12). */
  threshold?: number;
  /** Root margin passed to IntersectionObserver (default: "0px 0px -48px 0px"). */
  rootMargin?: string;
  /** Stop observing after the element becomes visible once (default: true). */
  triggerOnce?: boolean;
}

export interface UseScrollRevealResult<T extends HTMLElement> {
  ref: RefObject<T | null>;
  isVisible: boolean;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Lightweight IntersectionObserver hook for subtle scroll-reveal animations.
 * Automatically reveals immediately when `prefers-reduced-motion: reduce` is active
 * or when IntersectionObserver is unavailable.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {},
): UseScrollRevealResult<T> {
  const {
    threshold = 0.12,
    rootMargin = '0px 0px -48px 0px',
    triggerOnce = true,
  } = options;

  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    return prefersReducedMotion() || typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (triggerOnce) {
              observer.unobserve(entry.target);
            }
          } else if (!triggerOnce) {
            setIsVisible(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible };
}
