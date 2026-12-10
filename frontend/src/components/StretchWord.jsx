import { useLayoutEffect, useRef } from "react";
import { FINE_POINTER, MOTION_OK, ScrollTrigger, gsap, useGSAP } from "../lib/motion";

const WORDS = [
  { text: "HELIANT", tone: "line" },
  { text: "HOOK", tone: "lilac" },
];

const REST = 1.35;
const REACH = 0.85;
const PROBE = 100;

function fitToWidth(node) {
  const parts = [...node.querySelectorAll(".stretch-part")];
  node.style.fontSize = `${PROBE}px`;
  parts.forEach((part) => {
    part.style.fontSize = "";
  });
  const available = node.clientWidth * 0.995;
  const widths = parts.map((part) => part.getBoundingClientRect().width);
  const stacked = getComputedStyle(node).flexDirection === "column";

  if (stacked) {
    const sizes = widths.map((width) => (PROBE * available) / width);
    node.style.fontSize = `${Math.min(...sizes)}px`;
    parts.forEach((part, index) => {
      part.style.fontSize = `${sizes[index]}px`;
    });
    return;
  }

  const gap = parseFloat(getComputedStyle(node).columnGap) || 0;
  const total = widths.reduce((sum, width) => sum + width, 0) + gap * (parts.length - 1);
  node.style.fontSize = `${(PROBE * available) / total}px`;
}

export default function StretchWord() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const node = root.current;
    let frame = 0;
    const refit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        fitToWidth(node);
        ScrollTrigger.refresh();
      });
    };
    fitToWidth(node);
    document.fonts?.ready.then(refit);
    const observer = new ResizeObserver(refit);
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useGSAP(
    (_context, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".stretch-letter",
          { scaleY: 0.18 },
          {
            scaleY: REST,
            ease: "none",
            stagger: { each: 0.06, from: "center" },
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.7,
            },
          },
        );
      });

      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const glyphs = gsap.utils.toArray(".stretch-glyph");
        const setters = glyphs.map((glyph) =>
          gsap.quickTo(glyph, "scaleY", { duration: 0.55, ease: "power3.out" }),
        );

        const onMove = contextSafe((event) => {
          glyphs.forEach((glyph, index) => {
            const box = glyph.getBoundingClientRect();
            const distance = Math.abs(event.clientX - (box.left + box.width / 2));
            const pull = Math.max(0, 1 - distance / (window.innerWidth * 0.16));
            setters[index](1 + REACH * pull * pull);
          });
        });

        const onLeave = contextSafe(() => {
          glyphs.forEach((glyph) =>
            gsap.to(glyph, { scaleY: 1, duration: 1.1, ease: "elastic.out(1, 0.35)", overwrite: true }),
          );
        });

        const node = root.current;
        node.addEventListener("pointermove", onMove);
        node.addEventListener("pointerleave", onLeave);
        return () => {
          node.removeEventListener("pointermove", onMove);
          node.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <p className="stretch-word" ref={root} aria-label="Heliant Hook">
      {WORDS.map((word) => (
        <span className={`stretch-part tone-${word.tone}`} key={word.text} aria-hidden="true">
          {[...word.text].map((char, index) => (
            <span className="stretch-letter" key={`${char}-${index}`}>
              <span className="stretch-glyph">{char}</span>
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}
