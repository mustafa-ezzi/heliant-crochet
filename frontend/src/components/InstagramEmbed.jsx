import { useEffect, useRef, useState } from "react";

export default function InstagramEmbed({ src, title = "Instagram post" }) {
  const frame = useRef(null);
  const [height, setHeight] = useState(560);

  useEffect(() => {
    function onMessage(event) {
      if (event.origin !== "https://www.instagram.com") return;
      if (event.source !== frame.current?.contentWindow) return;
      let data = event.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }
      const next = Number(data?.details?.height);
      if (data?.type === "MEASURE" && next > 0) setHeight(Math.ceil(next));
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={frame}
      className="insta-embed"
      src={src}
      title={title}
      height={height}
      loading="lazy"
      scrolling="no"
      allowFullScreen
    />
  );
}
