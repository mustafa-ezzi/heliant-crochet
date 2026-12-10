import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const WIDE = "(min-width: 768px)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

if (typeof window !== "undefined" && "ResizeObserver" in window) {
  let timer = 0;
  let lastHeight = 0;
  new ResizeObserver(() => {
    const height = document.body.scrollHeight;
    if (height === lastHeight) return;
    lastHeight = height;
    clearTimeout(timer);
    timer = setTimeout(() => ScrollTrigger.refresh(), 160);
  }).observe(document.body);
}

export function headerOffset() {
  return document.querySelector(".header-sticky")?.offsetHeight || 0;
}

export function useReveal(scope, dependencies = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray("[data-reveal]");
        if (!items.length) return;
        gsap.set(items, { autoAlpha: 0, y: 28 });
        ScrollTrigger.batch(items, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.09,
              overwrite: true,
            }),
        });
      });
      return () => mm.revert();
    },
    { scope, dependencies, revertOnUpdate: true },
  );
}

export { gsap, ScrollTrigger, useGSAP };
