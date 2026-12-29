import { useGSAP } from "@gsap/react";
import gsap from "gsap";

/**
 * Reduced-motion-safe GSAP ScrollTrigger reveal hook.
 * Animates only GPU-composited properties (`y` and `opacity`).
 *
 * @param {React.RefObject<HTMLElement>} containerRef
 * @param {object | Array<{ selector: string, y?: number, duration?: number, stagger?: number, start?: string, ease?: string, delay?: number, trigger?: string }>} targets
 */
export function useScrollReveal(containerRef, targets) {
  useGSAP(
    () => {
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = Array.isArray(targets) ? targets : [targets];

        items.forEach(
          ({
            selector,
            y = 24,
            duration = 0.75,
            stagger = 0,
            start = "top 80%",
            ease = "power3.out",
            delay = 0,
            trigger,
          }) => {
            const elements = containerRef.current?.querySelectorAll(selector);
            if (!elements || elements.length === 0) return;

            gsap.fromTo(
              elements,
              { opacity: 0, y },
              {
                opacity: 1,
                y: 0,
                duration,
                stagger,
                delay,
                ease,
                scrollTrigger: {
                  trigger: trigger
                    ? containerRef.current.querySelector(trigger) ||
                      containerRef.current
                    : containerRef.current,
                  start,
                  once: true,
                },
              }
            );
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );
}

export default useScrollReveal;
