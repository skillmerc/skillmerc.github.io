// The page: start -> result -> copy, one state on screen at a time. Everything runs in this browser.
// Counting: view on load, finish once when the first result shows, share on Copy and on Download. Nothing else.
import cfg from "./shell.config.js";
import { scan, toToml, LIMIT, QUOTES, LIMIT_SOURCE, LIMIT_FORUM, DOCS } from "./finder.js";
import { SAMPLE } from "./sample.js";
import { fromFileList, fromDrop, skippedLine, CAPS } from "./reader.js";
import { parseNetworkAccess, compare, mergedToml, missingCount, NOT_PROOF, NOT_COMPLETE } from "./compare.js";
import { shareUrl } from "./share.js";
import { createCounter } from "./count.js";
import { mountList } from "./list.js";

const $ = (id) => document.getElementById(id);
const counter = createCounter(cfg);
const TOML_HINT = "Read on this device like everything else. A shopify.app.toml in a dropped folder is used on its own.";
let tally = null, report = null, statusTimer = 0, declared = null, cmp = null;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

function show(state) {
  for (const id of ["start", "result", "copy"]) $(id).hidden = id !== state;
  window.scrollTo({ top: 0, behavior: "instant" });
  const el = $({ start: "headline", result: "r-title", copy: "c-title" }[state]);
  if (el) { el.tabIndex = -1; el.focus({ preventScroll: true }); }
}

function status(text) {
  $("share-status").textContent = text;
  clearTimeout(statusTimer);
  if (text) statusTimer = setTimeout(() => { $("share-status").textContent = ""; }, 4000);
}

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const FROM = { files: "from files", console: "from console", both: "from files and console", added: "added" };

function whereLine(where, more) {
  const list = where.slice(0, 3).map((w) => (w.file === "console" ? `console line ${w.line}` : `${w.file}:${w.line}`));
  return list.join(", ") + (more > 0 ? `, and ${more} more` : "");
}

function entryItem(e) {
  const li = el("li", "as-item");
  const top = el("div", "as-item__top");
  top.append(el("code", "as-host", e.key), el("span", "sk-pill as-pill", FROM[e.from] || "from files"));
  li.append(top);
  if (e.added) { li.append(el("p", "sk-muted as-meta", e.added)); li.append(el("p", "sk-muted as-meta", `Shopify: "${QUOTES.fonts.replace(/`/g, "")}"`)); return li; }
  const kinds = e.kinds.map((k) => (k.count > 1 ? `${k.kind} x${k.count}` : k.kind)).join(", ");
  li.append(el("p", "sk-muted as-meta", `${plural(e.count, "use", "uses")}: ${kinds}`));
  li.append(el("p", "sk-muted as-meta as-where", whereLine(e.where, e.count - Math.min(3, e.where.length))));
  return li;
}

function fillList(ul, items, empty, make) {
  ul.replaceChildren();
  if (!items.length) { ul.append(el("li", "sk-muted as-empty", empty)); return; }
  for (const it of items) ul.append(make(it));
}

function fillResult() {
  const r = report;
  fillCompare();
  const parts = [];
  if (tally?.files.length) parts.push(`Read ${plural(tally.files.length, "file", "files")}.`);
  if (r.consoleCount) parts.push(`Read ${plural(r.consoleCount, "console warning", "console warnings")}.`);
  const sk = tally ? skippedLine(tally) : ""; if (sk) parts.push(sk);
  $("r-read").textContent = parts.join(" ");
  const dl = $("r-counts"); dl.replaceChildren();
  for (const [label, n] of [["allowed_sources", r.sources.length], ["allowed_navigation_hosts", r.nav.length]]) {
    const row = el("div", "ws-stat" + (n > LIMIT ? " as-over" : ""));
    row.append(el("dt", "", label), el("dd", "", `${n} of ${LIMIT}`));
    dl.append(row);
  }
  const over = [r.sources.length > LIMIT ? "allowed_sources" : "", r.nav.length > LIMIT ? "allowed_navigation_hosts" : ""].filter(Boolean);
  $("r-limit").textContent = `Safe limit: ${LIMIT} entries in each list, the lower of the numbers Shopify gives. ${LIMIT_SOURCE} ${LIMIT_FORUM}` + (over.length ? ` Over the safe limit: ${over.join(" and ")}.` : "") +
    (r.nav.length > LIMIT ? " Shopify's rule for navigation hosts allows no wildcard, so that list can only be cut by hand." : "");
  $("r-wild-block").hidden = !r.wildcards.length;
  $("r-wild-rule").textContent = `Shopify: "${QUOTES.wildcard.replace(/`/g, "")}" Check you own every subdomain a wildcard covers: Shopify's rules do not allow a domain that many owners share.`;
  fillList($("r-wild"), r.wildcards, "", (w) => {
    const li = el("li", "as-item"); li.append(el("code", "as-host", w.wildcard));
    li.append(el("p", "sk-muted as-meta", `Replaces ${w.replaces.length}: ${w.replaces.join(", ")}`)); return li;
  });
  fillList($("r-sources"), r.sources, "None found. If your app loads nothing from outside servers, Shopify says to declare an empty list.", entryItem);
  fillList($("r-nav"), r.nav, "None found. This list is optional.", entryItem);
  $("r-scripts").textContent = r.scripts.length
    ? `Outside scripts found: ${r.scripts.join(", ")}. A script can load more hosts at run time that a file scan cannot see. Test them on a dev store.`
    : "No outside scripts found.";
  fillList($("r-hand"), r.hand, "Nothing to check by hand.", (h) => {
    const li = el("li", "as-item"); li.append(el("code", "as-host", h.value || "(no value)"));
    li.append(el("p", "as-meta", h.reason + "."));
    li.append(el("p", "sk-muted as-meta as-where", `${h.kind ? h.kind + ", " : ""}${whereLine(h.where, h.count - Math.min(3, h.where.length))}`)); return li;
  });
  fillList($("r-left"), r.left, "Nothing left out.", (g) => {
    const li = el("li", "as-item"); li.append(el("p", "as-meta", `${g.reason}: ${g.count}`));
    li.append(el("p", "sk-muted as-meta as-where", g.examples.slice(0, 2).map((x) => `${x.value} (${x.file === "console" ? "console" : x.file + ":" + x.line})`).join("; "))); return li;
  });
}

const SIDE = { sources: "source", nav: "navigation" };
function hostItem(key, sideName, lines) {
  const li = el("li", "as-item"); const top = el("div", "as-item__top");
  top.append(el("code", "as-host", key), el("span", "sk-pill as-pill", SIDE[sideName])); li.append(top);
  for (const l of lines) if (l) li.append(el("p", "sk-muted as-meta as-where", l));
  return li;
}
const both = (c, part) => [...c.sources[part].map((x) => ["sources", x]), ...c.nav[part].map((x) => ["nav", x])];

function fillCompare() {
  $("r-cmp").hidden = !cmp;
  if (!cmp) return;
  const c = cmp, d = declared, nm = missingCount(c);
  const read = [];
  if (!d.found) read.push(c.problems.length ? "Your network_access list could not be read (see Format problems below), so nothing counts as declared here." : "No [network_access] table was found in what you gave, so nothing is declared yet.");
  else for (const k of c.not_declared) read.push(`${k} is not in your block, so it counts as not declared.`);
  read.push(nm ? `${plural(nm, "entry", "entries")} found in these files ${nm === 1 ? "is" : "are"} missing from your list.` : "Nothing found in these files is missing from your list.");
  for (const [k, n] of [["allowed_sources", "sources"], ["allowed_navigation_hosts", "nav"]]) if (c[n].counts.over) read.push(`With what is missing added, ${k} has ${c[n].counts.after} entries; the safe limit is ${c.limit}.`);
  if (c.check_by_hand.length) read.push(`${plural(c.check_by_hand.length, "address", "addresses")} to check by hand ${c.check_by_hand.length === 1 ? "is" : "are"} not in this comparison: see Check by hand below.`);
  $("r-cmp-read").textContent = read.join(" ");
  fillList($("r-missing"), both(c, "missing"), "Nothing missing that these files show.", ([n, m]) => hostItem(m.key, n, [m.where.length ? whereLine(m.where, 0) : "", m.note]));
  fillList($("r-declared"), both(c, "declared_and_found"), "None of your entries were seen in these files.", ([n, m]) => hostItem(m.key, n, [whereLine(m.where, 0)]));
  $("r-notseen-note").textContent = NOT_PROOF;
  fillList($("r-notseen"), both(c, "declared_not_found"), "Every entry in your list was seen in these files.", ([n, m]) => hostItem(m.key, n, []));
  fillList($("r-covered"), both(c, "covered_by_wildcard"), "Nothing found is covered by a wildcard in your list.", ([n, m]) => hostItem(m.key, n, [`Covered by ${m.wildcard}`, whereLine(m.where, 0)]));
  $("r-problems-block").hidden = !c.problems.length;
  fillList($("r-problems"), c.problems, "", (p) => el("li", "as-item as-meta", p));
  $("r-cmp-limits").textContent = NOT_COMPLETE;
}

function fillCopy() {
  const mergedOn = !!cmp && declared.found;
  $("c-merged-block").hidden = !mergedOn;
  $("copy-merged").classList.toggle("sk-btn--primary", mergedOn); $("copy-btn").classList.toggle("sk-btn--primary", !mergedOn);
  if (mergedOn) {
    const nm = missingCount(cmp);
    $("toml-merged").value = mergedToml(declared, cmp);
    $("c-merged-note").textContent = (nm ? `Your entries in your order, then ${plural(nm, "missing entry", "missing entries")} from these files.` : "Your entries in your order. Nothing missing was found in these files.") + (cmp.problems.length ? ` Fix the ${plural(cmp.problems.length, "format problem", "format problems")} on the result screen first: an entry this check could not read is not in this copy.` : "") + " " + NOT_COMPLETE;
  }
  const nh = report.hand.length;
  $("c-hand").hidden = !nh;
  $("c-hand").textContent = nh ? `Not in this block: ${plural(nh, "address", "addresses")} to check by hand (${report.hand.slice(0, 5).map((h) => h.value).join(", ")}${nh > 5 ? `, and ${nh - 5} more` : ""}). Add each one your app loads from or sends requests to before you deploy.` : "";
  $("wild-toggle").hidden = !report.wildcards.length;
  $("toml").value = toToml(report, { wildcards: $("use-wild").checked });
  $("team-link").value = shareUrl(cfg);
}

async function copyText(text, box) {
  try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; } } catch {}
  box.focus(); box.select();
  try { return document.execCommand("copy"); } catch { return false; }
}

function picked(t) {
  const n = t.files.length;
  $("picked").textContent = n ? `Ready: ${plural(n, "file", "files")} to read. ${skippedLine(t)}` : `No readable files found. ${skippedLine(t)}`;
  $("tool-error").textContent = "";
}

function useToml(text, name, auto) {
  $("toml-text").value = text;
  $("toml-picked").textContent = auto ? `Found ${name} in the dropped files: it is in the box above to check your list.` : `Read ${name}: it is in the box above to check your list.`;
}

async function take(promise) {
  $("picked").textContent = "Reading files on this device...";
  try {
    tally = await promise; picked(tally);
    const plainFirst = (p) => (/(^|\/)shopify\.app\.toml$/i.test(p) ? 0 : 1);
    const t = (tally.tomls || []).sort((a, b) => plainFirst(a.path) - plainFirst(b.path) || a.path.split("/").length - b.path.split("/").length || (a.path < b.path ? -1 : 1));
    if (t.length && !$("toml-text").value.trim()) useToml(t[0].text, t[0].path + (t.length > 1 ? ` (${t.length - 1} more TOML ${t.length === 2 ? "file was" : "files were"} not used)` : ""), true);
  }
  catch { tally = null; $("picked").textContent = ""; $("tool-error").textContent = "Not read: this browser could not open those files. Press Choose files or a .zip and try again."; }
}

function runScan() {
  const text = $("console-input").value;
  const files = tally?.files || [];
  if (!files.length && !text.trim()) { $("tool-error").textContent = "Not checked: there is nothing to read yet. Drop your extensions folder, paste console warnings, or press Try the sample."; return; }
  report = scan(files, text);
  const tt = $("toml-text").value;
  declared = tt.trim() ? parseNetworkAccess(tt) : null;
  cmp = declared ? compare(report, declared) : null;
  if (!files.length && !report.consoleCount) { $("tool-error").textContent = "Not checked: no Content Security Policy warnings were found in the pasted text. Paste the warning lines from the console, then press Find hosts."; return; }
  $("tool-error").textContent = "";
  fillResult(); show("result"); counter.finish();
}

function reset() { tally = null; report = null; declared = null; cmp = null; $("toml-text").value = ""; $("toml-picked").textContent = TOML_HINT; $("console-input").value = ""; $("picked").textContent = ""; $("tool-error").textContent = ""; $("use-wild").checked = false; show("start"); }

function mountLinks() {
  const cross = $("cross");
  const links = [...(Array.isArray(cfg.crossLinks) ? cfg.crossLinks : [])];
  if (/^https:\/\//.test(cfg.updatesLink || "")) links.push({ name: "Get told about the next Shopify app deadline", url: cfg.updatesLink });
  for (const l of links) {
    if (!l?.name || !/^https:\/\//.test(l.url || "")) continue;
    const a = el("a", "sk-app-footer__link", l.name); a.href = l.url; a.rel = "noopener";
    a.addEventListener("click", () => counter.out(l.url, l.name, l.url === cfg.updatesLink ? "list" : "cross"));
    cross.append(a);
  }
}

function init() {
  const drop = $("drop");
  for (const ev of ["dragenter", "dragover"]) drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("as-drop--on"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("as-drop--on"));
  drop.addEventListener("drop", (e) => { e.preventDefault(); drop.classList.remove("as-drop--on"); take(fromDrop(e.dataTransfer)); });
  window.addEventListener("dragover", (e) => e.preventDefault());
  window.addEventListener("drop", (e) => e.preventDefault());
  $("pick-folder").addEventListener("click", () => $("folder-input").click());
  $("pick-files").addEventListener("click", () => $("files-input").click());
  $("folder-input").addEventListener("change", (e) => take(fromFileList(e.target.files)));
  $("files-input").addEventListener("change", (e) => take(fromFileList(e.target.files)));
  $("sample").addEventListener("click", () => { tally = { files: SAMPLE.map((f) => ({ ...f })), bytes: 0, skipped: {} }; picked(tally); runScan(); });
  $("tool-form").addEventListener("submit", (e) => { e.preventDefault(); runScan(); });
  $("to-copy").addEventListener("click", () => { fillCopy(); show("copy"); });
  $("use-wild").addEventListener("change", fillCopy);
  $("again-1").addEventListener("click", reset);
  $("again-2").addEventListener("click", reset);
  const copyBlock = async (box) => {
    counter.share("copy");
    status((await copyText(box.value, box)) ? "Copied" : "Not copied: the browser blocked it. The block is selected: press Ctrl+C or Cmd+C.");
  };
  const downloadBlock = (box, name) => {
    counter.share("download");
    const blob = new Blob([box.value], { type: "application/toml" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    status(`Saved to your downloads as ${name}.`);
  };
  $("copy-btn").addEventListener("click", () => copyBlock($("toml")));
  $("download").addEventListener("click", () => downloadBlock($("toml"), "network_access.toml"));
  $("copy-merged").addEventListener("click", () => copyBlock($("toml-merged")));
  $("download-merged").addEventListener("click", () => downloadBlock($("toml-merged"), "network_access-your-list.toml"));
  $("pick-toml").addEventListener("click", () => $("toml-file").click());
  $("toml-file").addEventListener("change", async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    if (f.size > CAPS.fileBytes) { $("toml-picked").textContent = "Not read: that file is over 2 MB. Paste the [network_access] block instead."; return; }
    try { useToml(await f.text(), f.name, false); } catch { $("toml-picked").textContent = "Not read: this browser could not open that file. Paste the [network_access] block instead."; }
    e.target.value = "";
  });
  $("team-copy").addEventListener("click", async () => { status((await copyText($("team-link").value, $("team-link"))) ? "Link copied" : "Not copied: the link is selected: press Ctrl+C or Cmd+C."); });
  $("docs-link").href = DOCS.declare + "#test";
  mountLinks();
  mountList($("list"), cfg, counter);
  counter.view();
}

init();
