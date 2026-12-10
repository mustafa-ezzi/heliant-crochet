import { Fragment } from "react";
import { ArrowUpRight, Gift, Heart, Instagram, MessageCircle, Package, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { KINDS, PREVIEW_REVIEWS, PROMISES, REVIEWS, STUDIO_REEL, TICKER } from "../data/home";
import { INSTAGRAM } from "../lib/brand";
import { useInstagramPosts } from "../lib/catalog";
import { Scribble } from "./Doodles";
import Flower from "./Flower";
import InstagramEmbed from "./InstagramEmbed";
import ProductCard from "./ProductCard";

const PROMISE_ICONS = [Package, Sparkles, Heart, MessageCircle];
const TICKER_RUN = [...TICKER, ...TICKER, ...TICKER];

export function Ticker() {
  const run = (key) => (
    <div className="ticker-run" key={key}>
      {TICKER_RUN.map((line, index) => (
        <Fragment key={`${line}-${index}`}>
          <span>{line}</span>
          <span className="ticker-star">✦</span>
        </Fragment>
      ))}
    </div>
  );

  return (
    <div className="ticker" role="note" aria-label={TICKER.join(", ")}>
      <div className="ticker-track" aria-hidden="true">
        {run("a")}
        {run("b")}
      </div>
    </div>
  );
}

export function KindTiles({ products }) {
  return (
    <section className="kinds" id="kinds">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div>
            <p className="fresh">four little worlds</p>
            <h2>
              Pick your <Scribble>kind</Scribble>
            </h2>
          </div>
          <Link className="text-link" to="/shop">
            Everything →
          </Link>
        </div>
        <div className="kind-grid">
          {KINDS.map((kind) => {
            const photo = products.find((product) => product.category === kind.name)?.image || kind.fallback;
            const count = products.filter((product) => product.category === kind.name).length;
            return (
              <Link key={kind.name} className={`kind-tile fill-${kind.tone}`} to={kind.to} data-reveal>
                <div className="kind-media">
                  {photo ? <img src={photo} alt="" loading="lazy" /> : <Flower className="kind-doodle" />}
                </div>
                <div className="kind-body">
                  <h3>{kind.name}</h3>
                  <p>{kind.line}</p>
                  <span className="kind-go" aria-hidden="true">
                    <ArrowUpRight size={18} strokeWidth={2.2} />
                  </span>
                </div>
                {count ? <span className="kind-count">{count}</span> : null}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LovedRow({ products }) {
  const loved = products.filter((product) => product.popular).slice(0, 4);
  if (!loved.length) return null;

  return (
    <section className="loved">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div>
            <p className="fresh">people keep choosing these</p>
            <h2>Loved at the table</h2>
          </div>
          <Link className="text-link" to="/shop">
            See the shop →
          </Link>
        </div>
        <div className="product-grid">
          {loved.map((product) => (
            <div className="loved-item" key={product.slug} data-reveal>
              <ProductCard product={{ ...product, sticker: "Popular" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CustomerNotes() {
  const preview = import.meta.env.DEV && REVIEWS.length === 0;
  const notes = preview ? PREVIEW_REVIEWS : REVIEWS;
  if (!notes.length) return null;

  return (
    <section className="notes">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div>
            <p className="fresh">happy mail</p>
            <h2>Notes from happy hands</h2>
          </div>
          {preview ? <span className="preview-tag">Sample notes · replace before launch</span> : null}
        </div>
        <div className="note-track">
          {notes.map((note, index) => (
            <figure className="note-card" key={`${note.name}-${index}`} data-reveal>
              <Heart className="note-heart" size={22} strokeWidth={2} aria-hidden="true" />
              <blockquote>“{note.quote}”</blockquote>
              <figcaption>
                {note.name}
                {note.place ? <span> · {note.place}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StudioReel() {
  const posts = useInstagramPosts();
  const tiles = posts.length
    ? posts.map((post) => ({
        key: post.id,
        href: post.url,
        cover: post.cover,
        embed: post.embed_url,
        caption: post.caption,
      }))
    : STUDIO_REEL.map((item) => ({
        key: item.image,
        href: item.href || INSTAGRAM,
        cover: item.image,
        caption: item.caption,
      }));
  const hasEmbeds = tiles.some((item) => !item.cover);

  return (
    <section className="reel">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div>
            <p className="fresh">seen on @heliant.hook</p>
            <h2>From the studio reel</h2>
          </div>
          <a className="text-link" href={INSTAGRAM} target="_blank" rel="noreferrer">
            Follow along →
          </a>
        </div>
        <div className={hasEmbeds ? "reel-grid has-embeds" : "reel-grid"}>
          {tiles.map((item) =>
            item.cover ? (
              <a
                key={item.key}
                className="reel-tile"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                data-reveal
              >
                <img src={item.cover} alt="" loading="lazy" />
                <span className="reel-badge" aria-hidden="true">
                  <Instagram size={18} strokeWidth={2} />
                </span>
                {item.caption && <span className="reel-caption">{item.caption}</span>}
              </a>
            ) : (
              <div key={item.key} className="reel-embed" data-reveal>
                <InstagramEmbed src={item.embed} title={item.caption || "Post from @heliant.hook"} />
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export function Promises() {
  return (
    <section className="promises" aria-label="Our promises">
      <div className="wrap promise-grid">
        {PROMISES.map((promise, index) => {
          const Icon = PROMISE_ICONS[index] || Gift;
          return (
            <div className={`promise fill-${promise.tone}`} key={promise.title} data-reveal>
              <Icon size={26} strokeWidth={1.8} />
              <h3>{promise.title}</h3>
              <p>{promise.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
