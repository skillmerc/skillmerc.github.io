// The post line and the shared link. Pure: tests check the line fits one post (with room for the person's own
// words), never prints a missing value, and always ends with the tagged link, so an arrival through it is counted
// as A (utm_source=share, utm_campaign=<slug>).

export const SHARE_MAX = 240;

const clean = (v) => (v == null || (typeof v === "number" && !Number.isFinite(v)) ? "" : String(v)).replace(/\s+/g, " ").trim();

/** The link every share carries: <baseUrl>?utm_source=share&utm_campaign=<slug>. */
export function shareUrl(cfg) {
  const base = clean(cfg?.baseUrl) || "https://skillmerc.com/";
  const slug = encodeURIComponent(clean(cfg?.slug) || "shell");
  return `${base}${base.includes("?") ? "&" : "?"}utm_source=share&utm_campaign=${slug}`;
}

/** "<title>: <big> <bigLabel>. Find yours with <name>: <link>", shortened to fit SHARE_MAX, the link kept whole. */
export function shareLine(result, cfg) {
  const url = shareUrl(cfg);
  const name = clean(cfg?.name);
  const title = clean(result?.title), big = clean(result?.big), label = clean(result?.bigLabel);
  const tail = name ? ` Find yours with ${name}: ${url}` : ` Find yours: ${url}`;
  const num = [big, label].filter(Boolean).join(" ");
  let head = [title, num].filter(Boolean).join(": ");
  head = head ? head.replace(/[.!?]*$/, ".") : "Here is mine.";
  const room = SHARE_MAX - tail.length;
  if (head.length > room) head = head.slice(0, Math.max(0, room - 3)).replace(/\s+\S*$/, "") + "...";
  const line = (head + tail).trim();
  return line.length <= SHARE_MAX ? line : url;
}
