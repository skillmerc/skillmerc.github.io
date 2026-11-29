// Counting hooks: one JSON message per event to the HQ tracker, in its exact payload format
// (playbooks/site-analytics.md "What is recorded"): v, id, e, p, r, us, um, uc, w, tz, l, t, z (h for links out).
// No cookies, no storage, nothing about the person: never the word they typed, never an email address.
// Sends nothing when the browser asks (Do Not Track or Global Privacy Control). Never throws.
//
// Events and the number each one feeds (plans/waves/PROGRAM.md "Numbers every bet reports"):
//   view   once on load                      V visits; with us=share and uc=<slug> it is also A
//   finish once per page load, at the result F finishes
//   share  each press of Share, Copy or Download (t names which)   S shares
//   out    the paid link and the cross links (h is the address)    M money steps (paid) and cross traffic
//   click  z "list": a press of the list sign-up button            M money steps (sign-ups)
// Note: until the server change in README.md is live, the tracker drops finish and share.

export const EVENTS = ["view", "finish", "share", "out", "click"];
const cut = (v, n = 200) => (v == null ? "" : String(v)).slice(0, n);

/** Does the browser ask not to be counted? */
export function optedOut(nav = {}, win = {}) {
  return nav.doNotTrack === "1" || nav.doNotTrack === "yes" || win.doNotTrack === "1" || nav.msDoNotTrack === "1" || nav.globalPrivacyControl === true;
}

/** Referrer as host + path, no query; empty for the page's own host. */
export function refOf(referrer, host) {
  try { if (!referrer) return ""; const u = new URL(referrer); return u.hostname === host ? "" : u.hostname + u.pathname; } catch { return ""; }
}

/** The utm fields from an address query string. */
export function utmOf(search) {
  const q = new URLSearchParams(search || "");
  return { us: cut(q.get("utm_source")), um: cut(q.get("utm_medium")), uc: cut(q.get("utm_campaign")) };
}

/** One message, pure. ctx: { id, path, referrer, host, search, width, tz, lang }; ev: { e, t, z, h }. */
export function payload(ctx, ev) {
  const o = {
    v: 1, id: cut(ctx.id, 40), e: ev.e, p: cut(String(ctx.path || "/").split(/[?#]/)[0] || "/"),
    r: refOf(ctx.referrer, ctx.host), ...utmOf(ctx.search),
    w: Number.isFinite(ctx.width) ? Math.round(ctx.width) : 0, tz: cut(ctx.tz, 64), l: cut(ctx.lang, 35),
    t: cut(ev.t), z: cut(ev.z, 40),
  };
  if (ev.h) o.h = cut(ev.h);
  return o;
}

/**
 * The counter for one page load. env (all optional, for tests): { nav, win, loc, doc, send, random }.
 * Returns { view, finish, share(which), out(href, words), list() , sent } where sent lists what went out.
 */
export function createCounter(cfg, env = {}) {
  const g = typeof globalThis === "object" ? globalThis : {};
  const nav = env.nav || g.navigator || {}, win = env.win || g.window || {}, loc = env.loc || g.location || {}, doc = env.doc || g.document || {};
  const random = env.random || Math.random;
  const sent = [];
  let on = false, ctx = null;
  try {
    const n = Math.max(1, Math.floor(Number(cfg?.sample) || 1));
    on = !!cfg?.collector && !optedOut(nav, win) && random() < 1 / n;
    let tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch {}
    ctx = {
      id: random().toString(36).slice(2, 10) + random().toString(36).slice(2, 6), path: loc.pathname || "/",
      referrer: doc.referrer || "", host: loc.hostname || "", search: loc.search || "",
      width: Number(win.innerWidth) || 0, tz, lang: nav.language || "",
    };
  } catch { on = false; }

  const transmit = env.send || ((url, body) => {
    try { if (nav.sendBeacon && nav.sendBeacon(url, body)) return; } catch {}
    try { g.fetch(url, { method: "POST", body, mode: "no-cors", keepalive: true, credentials: "omit", headers: { "content-type": "text/plain" } }).catch(() => {}); } catch {}
  });
  const fire = (ev) => {
    if (!on) return;
    try { const o = payload(ctx, ev); sent.push(o); transmit(cfg.collector, JSON.stringify(o)); } catch {}
  };
  let viewed = false, finished = false;
  return {
    sent,
    get on() { return on; },
    view() { if (!viewed) { viewed = true; fire({ e: "view" }); } },
    finish() { if (!finished) { finished = true; fire({ e: "finish" }); } },
    share(which) { fire({ e: "share", t: which, z: "share" }); },
    out(href, words, zone = "out") { fire({ e: "out", h: href, t: words, z: zone }); },
    list() { fire({ e: "click", t: "list", z: "list" }); },
  };
}
