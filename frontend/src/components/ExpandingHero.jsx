import { useRef } from "react";
import { Shapes, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Scribble } from "./Doodles";
import Flower from "./Flower";
import { MOTION_OK, WIDE, gsap, headerOffset, useGSAP } from "../lib/motion";

export default function ExpandingHero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(
            ".hero-x-reveal",
            { clipPath: "inset(22% 28% 22% 28% round 32px)" },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.5, clearProps: "clipPath" },
          )
          .fromTo(".hero-x-media img", { scale: 1.3 }, { scale: 1, duration: 1.8 }, 0)
          .fromTo(
            ".hero-x-card > *",
            { autoAlpha: 0, y: 26 },
            { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" },
            0.55,
          )
          .fromTo(
            ".hero-x-note",
            { autoAlpha: 0, rotate: -8, y: 20 },
            { autoAlpha: 1, rotate: 3, y: 0, duration: 0.8, ease: "back.out(2)" },
            0.95,
          );
      });

      mm.add(`${MOTION_OK} and ${WIDE}`, () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".hero-x-stage",
              start: () => `top ${headerOffset()}px`,
              end: "+=70%",
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            ".hero-x-frame",
            { clipPath: "inset(3% 2.5% 3% 2.5% round 28px)" },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" },
            0,
          )
          .fromTo(".hero-x-media", { scale: 1.1 }, { scale: 1, ease: "none" }, 0)
          .fromTo(".hero-x-card", { y: 0 }, { y: -36, ease: "none" }, 0);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="hero-x" ref={root} aria-label="Heliant Hook">
      <div className="hero-x-stage">
        <div className="hero-x-reveal">
          <div className="hero-x-frame">
            <div className="hero-x-media">
              <img
                src="/images/heliant-hero-bag.jpg"
                alt="Lilac and cream floral crochet shoulder bag"
                fetchPriority="high"
              />
            </div>
            <div className="hero-x-shade" aria-hidden="true" />
          </div>
        </div>

        <div className="wrap hero-x-inner">
          <div className="hero-x-card">
            <p className="eyebrow">Handmade crochet</p>
            <h1>
              Soft things,
              <span>
                stitched <Scribble>slowly</Scribble>.
              </span>
            </h1>
            <p className="hero-lead">
              Small-batch crochet for bright homes and everyday adventures. Each piece is shaped by
              hand, one loop at a time.
            </p>
            <div className="hero-actions">
              <Link className="btn" to="/shop">
                <Sparkles size={17} strokeWidth={2} />
                Shop the latest
              </Link>
              <a className="btn btn-paper" href="#kinds">
                <Shapes size={17} strokeWidth={2} />
                Browse by type
              </a>
            </div>
            <p className="hero-aside">made by hand, kept for years ♡</p>
            <span className="sticker sticker-rose hero-x-sticker">New drop</span>
            <Flower className="hero-x-doodle" />
          </div>
        </div>

        <p className="hero-x-note">each piece is one of a kind</p>
      </div>
    </section>
  );
}
