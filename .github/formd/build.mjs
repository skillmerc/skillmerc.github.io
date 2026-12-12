// Runs in GitHub Actions (skillmerc/skillmerc.github.io): collect new SEC Form D filings, rebuild /form-d/ pages, patch sitemap.xml.
// Task 3231: the pages, the homepage Form D tile and the sitemap must come out exactly as site/gen.mjs on main writes them, so a run
// never undoes a publish. Check: node site/test-action-render.mjs <scratch dir> (builds both ways and compares, exit 0 = equal).
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
import { parseHit, parseFormD } from './formd.js';
import { renderFormD } from './render.mjs';
const BASE = 'https://skillmerc.com'; const ROOT = process.cwd(); const DATA = path.join(ROOT, '_data/formd');
const HERE = path.dirname(fileURLToPath(import.meta.url));
// site.json is written by site/gen.mjs next to its theme.mjs copy: main's switches.json (theme.mjs reads it from the working folder
// when it loads: the Store link in the header and footer is switch store2410) and catalog.mjs OWN_REPO_HOME (Folderstamp and Tagsheet
// live on their own subdomains; gen.mjs ownRepoLinks points every href="/<slug>/ there).
const SITE = JSON.parse(fs.readFileSync(path.join(HERE, 'site.json'), 'utf8'));
const swDir = fs.mkdtempSync(path.join(os.tmpdir(), 'formd-sw-')); fs.writeFileSync(path.join(swDir, 'switches.json'), JSON.stringify(SITE.switches));
process.chdir(swDir); const { render, homeBody } = await import('./theme.mjs'); process.chdir(ROOT); // theme.mjs reads /assets (style version) from ROOT on first render
fs.rmSync(swDir, { recursive: true, force: true });
const ownRepoLinks = (rel, html) => { let out = html; for (const [k, home] of Object.entries(SITE.ownRepoHome || {})) { if (rel.startsWith(k + '/')) continue; out = out.split(`href="/${k}/`).join(`href="${home}/`); } return out; };
const nod = s => String(s||'').replace(/\u2014/g,'-').replace(/\u2013/g,'-');
const esc = s => nod(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const pages = [];
function page(rel, title, desc, body){
  const url = BASE + '/' + rel.replace(/index\.html$/,'');
  // Same steps as gen.mjs page(): render (theme.mjs, the generator's own theme, copied by gen.mjs), first name only, ownRepoLinks.
  // gen.mjs page() also runs ytLite and xsellApply; neither changes a /form-d/ page (no video, no tool card), so they are left out here.
  const html = ownRepoLinks(rel, render(rel, title, desc, body).replace(/Kyle Pretorius/g, 'Kyle'));
  const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f),{recursive:true}); fs.writeFileSync(f, html); pages.push(url);
}
const UA = 'skillmerc-site/0.1 (kyle@skillmerc.com)'; const GAP = 140; let next = 0;
async function sec(url, json) {
  for (let a = 1; a <= 4; a++) {
    const w = Math.max(0, next - Date.now()); next = Math.max(Date.now(), next) + GAP; if (w) await new Promise(r => setTimeout(r, w));
    try { const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: json ? 'application/json' : 'application/xml' } });
      if (r.status === 404) return null; if (!r.ok) throw new Error('HTTP ' + r.status); return json ? r.json() : r.text(); }
    catch (e) { if (a === 4) { console.error('fail', url, e.message); return null; } await new Promise(r => setTimeout(r, 1000 * a * a)); }
  }
}
const ymd = d => d.toISOString().slice(0, 10);
fs.mkdirSync(DATA, { recursive: true });
// Refresh today and the previous 2 weekdays (late filings land on the filing day's index).
const todo = []; for (let i = 0; todo.length < 3 && i < 10; i++) { const d = new Date(Date.now() - i * 86400000); if (![0, 6].includes(d.getUTCDay())) todo.push(ymd(d)); }
for (const day of todo) {
  const hits = [];
  for (let from = 0; from < 2000; from += 100) {
    const j = await sec(`https://efts.sec.gov/LATEST/search-index?forms=D&dateRange=custom&startdt=${day}&enddt=${day}&from=${from}`, true);
    const pg = j?.hits?.hits || []; hits.push(...pg); if (!pg.length || from + 100 >= (j?.hits?.total?.value || 0)) break;
  }
  const f = path.join(DATA, day + '.json');
  const old = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
  const known = new Map((old?.rows || []).map(r => [r.accession, r]));
  const seen = new Set(); const rows = [];
  for (const h of hits.map(parseHit).filter(h => h.accession && h.cik && h.filing_date === day && h.form === 'D')) {
    if (seen.has(h.accession)) continue; seen.add(h.accession);
    if (known.has(h.accession)) { rows.push(known.get(h.accession)); continue; }
    const xml = await sec(`https://www.sec.gov/Archives/edgar/data/${h.cik}/${h.accession.replace(/-/g, '')}/${h.doc}`, false);
    if (!xml) continue;
    const d = parseFormD(xml);
    if (d.is_amendment) continue;
    rows.push({ accession: h.accession, cik: h.cik, name: d.company_name || h.display_name, city: d.city, state: d.state, state_name: d.state_name,
      industry: d.industry_group, pooled: d.industry_group === 'Pooled Investment Fund' || !!d.pooled_fund_type, entity_type: d.entity_type,
      year_inc: d.year_of_incorporation, new_co: d.incorporated_within_five_years, exemptions: d.exemption_labels, first_sale: d.date_of_first_sale,
      offering: d.total_offering_amount, indefinite: d.offering_amount_indefinite, sold: d.total_amount_sold, investors: d.number_of_investors, min_inv: d.minimum_investment,
      securities: d.securities_offered, revenue: d.revenue_range });
  }
  if (!rows.length && old?.rows?.length) continue; // never replace good data with an empty fetch
  fs.writeFileSync(f, JSON.stringify({ day, collected_at: new Date().toISOString(), total_hits: hits.length, rows }));
  console.log(day, 'hits', hits.length, 'new filings', rows.length);
}
// Keep 60 days of pages.
const files = fs.readdirSync(DATA).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().reverse();
for (const f of files.slice(60)) { fs.rmSync(path.join(DATA, f)); fs.rmSync(path.join(ROOT, 'form-d', f.replace('.json', '')), { recursive: true, force: true }); }
const fdDays = files.slice(0, 60).map(f => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'))).filter(d => d.rows.length);
const lastmod = renderFormD({ fdDays, page, esc, BASE });
// Patch sitemap: drop old /form-d/ entries (both hosts: the site moved to skillmerc.com on 14 Nov 2026 and the old
// github.io-only pattern left every run appending a second copy), and put the current ones where gen.mjs lists them, so the file
// stays byte for byte what gen.mjs writes: right before the first /privacy/ page (gen.mjs builds the privacy pages straight after
// renderFormD); no privacy line: where the first old /form-d/ line was; neither: before </urlset>.
const smf = path.join(ROOT, 'sitemap.xml');
const SM_FD = /<url><loc>https:\/\/(?:skillmerc\.github\.io|skillmerc\.com)\/form-d\/[^<]*<\/loc>(<lastmod>[^<]*<\/lastmod>)?<\/url>\n?/g;
const smOld = fs.readFileSync(smf, 'utf8'); const smPriv = smOld.replace(SM_FD, '').indexOf('<url><loc>' + BASE + '/privacy/');
const sm0 = smPriv >= 0 ? smOld.replace(SM_FD, '') : smOld; const smAt = smPriv >= 0 ? smPriv : sm0.search(SM_FD); const smBlock = pages.map(u => `<url><loc>${u}</loc><lastmod>${lastmod[u] || ymd(new Date())}</lastmod></url>\n`).join('');
let sm = smAt >= 0 ? sm0.slice(0, smAt) + smBlock + sm0.slice(smAt).replace(SM_FD, '') : sm0.replace('</urlset>', smBlock + '</urlset>');
fs.writeFileSync(smf, sm);
// Homepage Form D tile (theme.mjs homeBody, the data screen: latest day's four largest raises). Re-render it from the same days and swap
// only that fragment into index.html, so the tile matches the pages. Skipped (with a line) if the fragment is not found the same number of times,
// or if any match (old or new) is not exactly cap + rows + closers (REVIEW-3231 M1: changed markup made the lazy match run on and cut the homepage).
{ const ix = path.join(ROOT, 'index.html'); const TILE = /<span class="cap">Form D[\s\S]*?<\/span><\/span><\/div>/g;
  const SHAPE = /^<span class="cap">Form D[^<]*<\/span>(?:<span class="row"><span>[^<]*<\/span><b>[^<]*<\/b><\/span>)*<\/span><\/span><\/div>$/;
  if (fs.existsSync(ix)) { const h0 = fs.readFileSync(ix, 'utf8'); const fresh = homeBody({ fdDays }).match(TILE) || []; const n0 = (h0.match(TILE) || []).length;
    const shapeOk = [...fresh, ...(h0.match(TILE) || [])].every(t => SHAPE.test(t));
    if (!shapeOk) console.log('homepage tile skipped: tile markup is not the expected shape');
    else if (fresh.length && fresh.length === n0) { let i = 0; const h1 = h0.replace(TILE, () => fresh[i++]); if (h1 !== h0) fs.writeFileSync(ix, h1); console.log('homepage tile', h1 !== h0 ? 'updated' : 'unchanged'); }
    else console.log('homepage tile skipped: found', n0, 'in index.html,', fresh.length, 'in the theme'); } }
console.log('pages', pages.length);
