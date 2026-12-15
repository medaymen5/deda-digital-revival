/** Turns a public YouTube, Vimeo or Instagram link into an embeddable player address. */
export function toEmbedUrl(url: string): string | null {
  let u: URL;
  try {
    u = new URL(url.trim());
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\.|^m\./, "");
  if (host === "youtu.be") return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`;
  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const id = u.searchParams.get("v") ?? u.pathname.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1];
    return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }
  if (host === "vimeo.com") {
    const id = u.pathname.match(/\/(\d+)/)?.[1];
    return id ? `https://player.vimeo.com/video/${id}` : null;
  }
  if (host === "player.vimeo.com") return u.toString();
  if (host === "instagram.com") {
    const m = u.pathname.match(/\/(p|reel|tv)\/([^/]+)/);
    return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed` : null;
  }
  return null;
}

/** Responsive video player. Renders nothing until a valid link is supplied. */
export function VideoEmbed({ url, title, portrait = false }: { url: string; title: string; portrait?: boolean }) {
  const src = url ? toEmbedUrl(url) : null;
  if (!src) return null;
  const vertical = portrait || src.includes("instagram.com");
  return (
    <div className={vertical ? "mx-auto aspect-[9/16] w-full max-w-md bg-secondary" : "aspect-video w-full bg-secondary"}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  );
}
