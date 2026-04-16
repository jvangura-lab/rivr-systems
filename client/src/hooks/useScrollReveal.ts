/*
 * RIVR Systems — useScrollReveal Hook
 * Triggers CSS class 'visible' on elements when they enter the viewport
 */

import { useEffect } from "react";

export function useScrollReveal(selector = ".fade-up", threshold = 0.15) {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(selector);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selector, threshold]);
}

export function useRevealOnMount(delay = 0) {
  useEffect(() => {
    const timer = setTimeout(() => {
      const elements = document.querySelectorAll<HTMLElement>(".fade-up");
      elements.forEach((el, i) => {
        setTimeout(() => el.classList.add("visible"), i * 80);
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);
}
