import { useEffect, useState } from "react";
import { Instagram } from "lucide-react";
import { adminRequest, uploadPhoto } from "../../lib/admin";

const ENDPOINT = "/api/v1/admin/instagram";

function problemText(error) {
  const payload = error.payload || {};
  return payload.url || payload.cover || payload.detail || error.message;
}

function PostRow({ post, first, last, onChange, onError }) {
  const [caption, setCaption] = useState(post.caption);
  const [busy, setBusy] = useState(false);

  useEffect(() => setCaption(post.caption), [post.caption]);

  async function send(body, method = "PATCH") {
    setBusy(true);
    onError("");
    try {
      onChange(await adminRequest(`${ENDPOINT}/${post.id}`, { method, body }));
    } catch (error) {
      onError(problemText(error));
    } finally {
      setBusy(false);
    }
  }

  async function swapCover(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    onError("");
    try {
      const url = await uploadPhoto(file);
      await send({ cover: url });
    } catch (error) {
      onError(problemText(error));
      setBusy(false);
    }
  }

  function saveCaption() {
    if (caption.trim() !== post.caption) send({ caption });
  }

  return (
    <li className="insta-row">
      <span className="insta-thumb">
        {post.cover ? <img src={post.cover} alt="" /> : <Instagram size={26} strokeWidth={1.8} aria-hidden="true" />}
      </span>
      <div className="insta-row-body">
        <a href={post.url} target="_blank" rel="noreferrer">
          {post.url.replace("https://www.instagram.com/", "instagram.com/")}
        </a>
        <input
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
          onBlur={saveCaption}
          maxLength={80}
          placeholder="Caption (shown on the cover photo)"
          aria-label="Caption"
        />
        <p className="insta-mode">{post.cover ? "Shows your cover photo" : "Shows the real Instagram post"}</p>
        <div className="row-actions">
          <button className="text-button" type="button" disabled={busy || first} onClick={() => send({ move: "up" })}>
            Up
          </button>
          <button className="text-button" type="button" disabled={busy || last} onClick={() => send({ move: "down" })}>
            Down
          </button>
          <label className="text-button insta-file">
            {post.cover ? "Change cover" : "Add cover"}
            <input type="file" accept="image/*" onChange={swapCover} disabled={busy} />
          </label>
          {post.cover ? (
            <button className="text-button" type="button" disabled={busy} onClick={() => send({ cover: "" })}>
              Use post instead
            </button>
          ) : null}
          <button type="button" disabled={busy} onClick={() => send(undefined, "DELETE")}>
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

export default function InstagramPage() {
  const [posts, setPosts] = useState(null);
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [cover, setCover] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    adminRequest(ENDPOINT)
      .then(setPosts)
      .catch((problem) => {
        setPosts([]);
        setError(problemText(problem));
      });
  }, []);

  async function pickCover(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      setCover(await uploadPhoto(file));
    } catch (problem) {
      setError(problemText(problem));
    } finally {
      setBusy(false);
    }
  }

  async function addPost(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setSaved("");
    try {
      setPosts(await adminRequest(ENDPOINT, { method: "POST", body: { url, caption, cover } }));
      setUrl("");
      setCaption("");
      setCover("");
      setSaved("Added to the home page.");
    } catch (problem) {
      setError(problemText(problem));
    } finally {
      setBusy(false);
    }
  }

  if (!posts) return <p className="lede">One moment.</p>;

  return (
    <div className="desk">
      <section className="chart-grid">
        <article className="desk-card">
          <form className="studio-settings" onSubmit={addPost}>
            <h2>Add a post</h2>
            <label htmlFor="insta-url">Post or reel link</label>
            <input
              id="insta-url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://www.instagram.com/p/…"
              required
            />
            <label htmlFor="insta-caption">Caption (optional)</label>
            <input
              id="insta-caption"
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              maxLength={80}
              placeholder="new drop: sunflower bag"
            />
            <label htmlFor="insta-cover">Cover photo (optional)</label>
            <input id="insta-cover" type="file" accept="image/*" onChange={pickCover} disabled={busy} />
            {cover ? (
              <div className="insta-cover-preview">
                <img src={cover} alt="" />
                <button className="text-button" type="button" onClick={() => setCover("")}>
                  Remove photo
                </button>
              </div>
            ) : null}
            <p className="insta-mode">
              With a cover photo the tile matches the shop style. Without one, the real Instagram post is shown.
            </p>
            {error ? <p className="error">{error}</p> : null}
            {saved ? <p className="saved-line">{saved}</p> : null}
            <button className="btn" type="submit" disabled={busy}>
              Add to home page
            </button>
          </form>
        </article>
        <article className="desk-card">
          <h2>On the home page</h2>
          {posts.length ? (
            <ul className="plain-list">
              {posts.map((post, index) => (
                <PostRow
                  key={post.id}
                  post={post}
                  first={index === 0}
                  last={index === posts.length - 1}
                  onChange={setPosts}
                  onError={setError}
                />
              ))}
            </ul>
          ) : (
            <p className="insta-mode">No posts yet. The home page shows the sample studio photos until you add one.</p>
          )}
        </article>
      </section>
    </div>
  );
}
