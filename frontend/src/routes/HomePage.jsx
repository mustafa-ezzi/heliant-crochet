import { useRef, useState } from "react";
import { Gift, Heart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { YarnLoop } from "../components/Doodles";
import ExpandingHero from "../components/ExpandingHero";
import Flower from "../components/Flower";
import { CustomerNotes, KindTiles, LovedRow, Promises, StudioReel, Ticker } from "../components/HomeSections";
import ProductCard from "../components/ProductCard";
import QuietTable from "../components/QuietTable";
import StepGrid from "../components/StepGrid";
import { postJson, useProducts } from "../lib/catalog";
import { pageTitle } from "../lib/brand";
import { useReveal } from "../lib/motion";
import { usePageTitle } from "../lib/usePageTitle";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Soft, thoughtful fibers",
    text: "picked for feel and lasting wear",
    tone: "rose",
  },
  {
    icon: Heart,
    title: "Made just for you",
    text: "colors and sizing can be yours",
    tone: "sage",
  },
  {
    icon: Gift,
    title: "Ready to give",
    text: "sweet wrapping, no extra fuss",
    tone: "sky",
  },
];

export default function HomePage() {
  const root = useRef(null);
  const [stitchNote, setStitchNote] = useState("");
  const { status, products } = useProducts();
  usePageTitle(pageTitle("Handmade crochet, stitched slowly"));
  useReveal(root, [status]);

  async function onStitchSubmit(event) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") || "").trim();
    try {
      await postJson("/api/v1/stitch-list", { email });
      setStitchNote("You're on the list. We'll write when a new drop is ready.");
    } catch {
      setStitchNote("The table is quiet for a moment. Please try again.");
    }
  }

  return (
    <main className="home" ref={root}>
      <ExpandingHero />

      <Ticker />

      <section className="feature-band" aria-label="What to expect">
        <div className="wrap feature-grid">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div className={`feature-pill fill-${feature.tone}`} key={feature.title} data-reveal>
                <Icon size={28} strokeWidth={1.75} />
                <p>
                  <strong>{feature.title}</strong>
                  {feature.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <KindTiles products={products} />

      <section className="shop-preview">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="fresh">fresh from the hook</p>
              <h2>On the table this week</h2>
            </div>
            <Link className="text-link" to="/shop">
              See the shop →
            </Link>
          </div>
          {status === "error" ? <QuietTable /> : null}
          {status === "ready" ? (
            <div className="product-grid" data-reveal>
              {products.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <LovedRow products={products} />

      <section className="steps">
        <div className="wrap">
          <div className="steps-intro" data-reveal>
            <p className="eyebrow">Custom, without the fuss</p>
            <h2>Made for your corner</h2>
          </div>
          <StepGrid />
        </div>
      </section>

      <CustomerNotes />

      <StudioReel />

      <section className="studio">
        <div className="studio-wrap">
          <figure className="polaroid" data-reveal>
            <img
              src="/images/crochet-studio.jpg"
              alt="Hands crocheting lilac yarn at a sunlit table"
              loading="lazy"
            />
            <figcaption>a sunny afternoon at the table</figcaption>
          </figure>
          <div className="story" data-reveal>
            <Flower className="story-doodle" />
            <p className="eyebrow">The Heliant Hook studio</p>
            <h2>A small table, a lot of yarn.</h2>
            <p>
              Heliant Hook began with a hook, a basket of leftover yarn, and a wish to make everyday
              things feel more special. Pieces are worked slowly in our little studio, with color
              combinations chosen to make you smile.
            </p>
            <p>Nothing is rushed and no two stitches are exactly alike. That is the whole point.</p>
            <Link className="btn btn-paper" to="/about">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      <Promises />

      <section className="stitch">
        <div className="stitch-wrap" data-reveal>
          <div>
            <p className="fresh">a little note, now and then</p>
            <h2>
              Join the stitch list <YarnLoop />
            </h2>
            <p className="stitch-support">A note when a new drop is ready. No weekly noise.</p>
          </div>
          <form className="stitch-form" onSubmit={onStitchSubmit}>
            <label className="visually-hidden" htmlFor="stitch-email">
              Email
            </label>
            <input id="stitch-email" type="email" name="email" placeholder="you@example.com" required />
            <button className="btn" type="submit">
              Keep me posted
            </button>
            {stitchNote ? (
              <p className="form-note" role="status">
                {stitchNote}
              </p>
            ) : null}
          </form>
        </div>
      </section>
    </main>
  );
}
