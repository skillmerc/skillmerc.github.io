// SKILLMERC site theme v11 (22 Nov 2026). Shared by gen.mjs (local build) and the Form D GitHub Action.
// Exports: render(rel,title,desc,body), reshell(rel,html), homeBody(ctx), guidesBody(), copyAssets(out), DEPTS, CONTROLS, STORY.
// Look: the HQ dashboard's world at two volumes (plans/site-brand-v11-2026-11-21.md). Loud on the story pages
// (home, /operations/, /about/: dusk scenes, the operations console). No company figures anywhere. Calm on
// product, guide, privacy and support pages (same palette and type, no characters, no scenes behind text).
// The brand: a real company that makes focused tools. Products only, never consulting. Credit rule (.merc/rules.yaml credit_and_ai,
// CEO 22 Nov 2026): public copy says "Made by SKILLMERC" and does not advertise AI; never claim the work is done by people or without AI.
// Page copy for content pages lives in gen.mjs and the help-*/ folders. This file owns the shell, the homepage,
// the product headers on hub pages and the /guides/ index. Node builtins only (the Action copies this one file).
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
export const BASE = 'https://skillmerc.com';
const REG = '2025/673155/07';
// What we make, in one line (site pass 28 Nov 2026): AI chats and web data first, they are the international audience.
const CATLINE = 'Focused tools for AI chats, web data, online stores and bookkeeping';
// Homepage v12 "buyer first" (site pass 28 Nov 2026, plans/site-pass-2026-11-28/). ON: owner's "go" 29 Nov 2026 00:45 SAST, Reviewer task 2127.
// Set false to go back to the v11 homepage. When on: the struck list is the hero's right panel, the
// departments and controls blocks give way to four promises to the buyer (/operations/ keeps the company story), nav drops Operations.
const HOME12 = process.env.SITE_SWITCH_HOME12 !== '0';
const nod = s => String(s ?? '').replace(/\u2014/g, '-').replace(/\u2013/g, '-');
const esc = s => nod(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// BFCM 2026 banner, prepared in site/prepared/black-friday-2026/ (plan: plans/black-friday-2026/PLAN.md).
// The page script shows it only from start to end; any build made after end leaves it out. Remove with revert.mjs.
const BFCM = { start: '2026-11-27T00:00:00Z', end: '2026-12-01T23:59:59Z', pages: {
 "index.html": "Black Friday, 27 Nov to 1 Dec 2026 (ends 23:59 UTC): 35% off your first Pro payment for <a href=\"/list-table-scraper/\" rel=\"noopener\" style=\"color:inherit;text-decoration:underline\">List &amp; Table Scraper</a>, <a href=\"/sa-shipping-woocommerce/\" rel=\"noopener\" style=\"color:inherit;text-decoration:underline\">Shipping Pro</a> and <a href=\"/payfast-woocommerce/\" rel=\"noopener\" style=\"color:inherit;text-decoration:underline\">PayFast Pro</a> with code <b>FSBFCM2026</b>. Renewals are at the normal price.",
 "list-table-scraper/index.html": "Black Friday, 27 Nov to 1 Dec 2026 (ends 23:59 UTC): 35% off your first List &amp; Table Scraper Pro payment with code <b>FSBFCM2026</b>. First year USD 18.85 instead of USD 29, first month USD 2.60 instead of USD 4. <a href=\"https://checkout.freemius.com/app/43817/plan/77163/licenses/1/?coupon=FSBFCM2026\" rel=\"noopener\" style=\"color:inherit;text-decoration:underline\">Get Pro with the code</a>.",
 "sa-shipping-woocommerce/index.html": "Black Friday, 27 Nov to 1 Dec 2026 (ends 23:59 UTC, which is 01:59 on 2 Dec in South Africa): 35% off your first Shipping Pro payment with code <b>FSBFCM2026</b>. First year USD 31.85, then USD 49 a year. Lifetime USD 96.85 instead of USD 149. <a href=\"https://checkout.freemius.com/plugin/43024/plan/74888/licenses/1/?coupon=FSBFCM2026\" rel=\"noopener\" style=\"color:inherit;text-decoration:underline\">Get Pro with the code</a>.",
 "payfast-woocommerce/index.html": "Black Friday, 27 Nov to 1 Dec 2026 (ends 23:59 UTC, which is 01:59 on 2 Dec in South Africa): 35% off your first PayFast Pro payment with code <b>FSBFCM2026</b>. First year USD 31.85, then USD 49 a year. Lifetime USD 96.85 instead of USD 149. <a href=\"https://checkout.freemius.com/plugin/40911/plan/70874/licenses/1/?coupon=FSBFCM2026\" rel=\"noopener\" style=\"color:inherit;text-decoration:underline\">Get Pro with the code</a>."
} };
const bfcmBar = rel => { const t = BFCM.pages[rel]; if (!t || Date.now() > Date.parse(BFCM.end)) return ''; return `<div class="bfcm" role="note" hidden data-from="${BFCM.start}" data-to="${BFCM.end}" style="background:#1a1208;color:#f5f5f6;border-bottom:1px solid rgba(255,255,255,.16);font-size:15px;line-height:1.45"><div style="max-width:var(--wrap);margin:0 auto;padding:10px var(--pad)">${t}</div></div><script>(function(b){var n=Date.now();if(n>=Date.parse(b.getAttribute('data-from'))&&n<=Date.parse(b.getAttribute('data-to')))b.hidden=false})(document.currentScript.previousElementSibling)</script>`; };
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// This file also runs alone in the Form D action. The product demos stay out of that job.
let showroom;
export const useShowroom = (widgets) => { showroom=widgets; };
let _v;
const ver = () => { if (_v) return _v; const h = crypto.createHash('sha1'); let n = 0;
  for (const dir of [path.join(HERE, 'static/assets'), path.join(process.cwd(), 'assets')]) { if (!fs.existsSync(dir)) continue; for (const f of ['site.css', 'site.js', 'v13.css', 'v13.js', 'v13/reader.js', 'v13/chat.js']) { const p = path.join(dir, f); if (fs.existsSync(p)) { h.update(fs.readFileSync(p)); n++; } } if (n) break; }
  return (_v = n ? h.digest('hex').slice(0, 8) : '1'); };

// ---------- marks ----------
const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5"/></svg>';
const ARROW_UP = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg>';
const ARROW_DN = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><path d="M8 2v11M3.5 8.5 8 13l4.5-4.5"/></svg>';
// The mark: a disc with a small dot.
const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f26a1b"/><stop offset="1" stop-color="#ffb02e"/></linearGradient><mask id="lg-m"><rect width="32" height="32" fill="#fff"/><circle cx="24.6" cy="7.9" r="7" fill="#000"/></mask></defs><circle cx="13.6" cy="18.2" r="11.8" fill="currentColor" mask="url(#lg-m)"/><circle cx="24.6" cy="7.9" r="5.1" fill="url(#lg-g)"/></svg>';
const FAVICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f26a1b"/><stop offset="1" stop-color="#ffb02e"/></linearGradient></defs><rect width="32" height="32" rx="7" fill="#0b0c0e"/><mask id="m"><rect width="32" height="32" fill="#fff"/><circle cx="23.4" cy="9.2" r="6.2" fill="#000"/></mask><circle cx="14" cy="18" r="10.2" fill="#fff" mask="url(#m)"/><circle cx="23.4" cy="9.2" r="4.5" fill="url(#g)"/></svg>';
const brand = `<a class="brand" href="/" aria-label="SKILLMERC home"><svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="11.5" cy="15" r="9.5" fill="#fff"/><circle cx="20.5" cy="5.5" r="4.2" fill="#ff6038"/></svg><span>SKILLMERC</span></a>`;

// ---------- catalogue ----------
const WP = (slug) => `https://wordpress.org/plugins/${slug}/`;
const AMO = (slug) => `https://addons.mozilla.org/firefox/addon/${slug}/`;
const PRO_SHIP = 'https://checkout.freemius.com/plugin/43024/plan/74888/licenses/1/';
const PRO_PAY = 'https://checkout.freemius.com/plugin/40911/plan/70874/licenses/1/'; // Pro is back on sale since 17 Nov 2026: version 1.0.3 (released on Freemius 09:25 SAST, the licence activation fix) passed the buyer-path test. Checkout read 17 Nov 2026 16:20 SAST: "Skillmerc Payment Gateway for PayFast Pro", annual USD 49.00, single site, lifetime USD 149.00, 14-day refund, no questions asked
const CATS = {
  shipping: { label: 'Shipping', n: '01', a: '/#shipping' }, payments: { label: 'Payments', n: '02', a: '/#payments' },
  books: { label: 'Bookkeeping', n: '03', a: '/#books' }, tables: { label: 'Web tables', n: '04', a: '/#tables' },
  data: { label: 'Data', n: '05', a: '/#data' }, more: { label: 'SKILLMERC', n: '', a: '/' },
};
// Hub pages: first URL segment -> product meta. `hero` turns the header into a full product header.
// doc = which specimen document stands for the product, stamp = what gets stamped on it, tale = the job in a few plain sentences.
// AppSumo Black Friday line (plans/black-friday-2026-11-24/PACK.md item 1). AppSumo's 10% ends 1 Dec 2026 noon CT = 2026-12-01T18:00:00Z.
// A build made after the end uses the normal words again; rebuild and push once after the end (publish task).
const ASBF_END = '2026-12-01T18:00:00Z';
const asbfOn = () => Date.now() < Date.parse(ASBF_END);
const HUBS = {
  'sa-shipping-woocommerce': { cat: 'shipping', name: 'Shipping for WooCommerce', doc: 'label', stamp: 'Quoted', hero: true,
    tag: 'Real courier prices. <em>Zero copy&#8209;paste.</em>',
    tale: 'A flat rate is a guess. Guess high and the shopper leaves. Guess low and you pay the difference. This plugin asks the courier, while the shopper is still at checkout.',
    who: 'For South African WooCommerce shops that ship with The Courier Guy, Fastway, Pudo or PAXI.',
    say: 'Shoppers see live The Courier Guy and Fastway rates at checkout, or pick a Pudo locker or PAXI point. Pro books The Courier Guy and downloads the label PDF from the order.',
    facts: ['Free plugin', '*Pro USD 49 a year', 'Checkout block ready'],
    cta: [['Get it free', WP('skillmerc-shipping-courier-guy-pudo-paxi'), 'up'], ['Get Pro', PRO_SHIP, 'up']],
    promo: ['Live courier rates and locker pickers. Pro adds booking and labels.', 'Get it free', WP('skillmerc-shipping-courier-guy-pudo-paxi')] },
  'payfast-woocommerce': { cat: 'payments', name: 'PayFast for WooCommerce', doc: 'slip', stamp: 'Paid', hero: true,
    tag: 'Get paid. <em>The order updates itself.</em>',
    tale: 'The shopper paid. PayFast has the money. The order still says Pending, so nobody packs the box. This gateway checks each payment notice, then moves the order on by itself. When a notice fails a check, the log says why.',
    say: 'Card, instant EFT, SnapScan and Mobicred through PayFast. Every payment notice is checked before the order is marked paid.',
    facts: ['Free plugin', '*Pro USD 49 a year', 'Signed ITN checks'],
    cta: [['Get it free', WP('skillmerc-payment-gateway-for-payfast'), 'up'], ['Get Pro', PRO_PAY, 'up']],
    promo: ['Card and EFT payments that mark orders paid by themselves.', 'Get it free', WP('skillmerc-payment-gateway-for-payfast')] },
  'sage-accounting-woocommerce': { cat: 'books', name: 'WooCommerce to Sage Accounting', doc: 'inv', stamp: 'In Sage', hero: true,
    tag: 'Every sale, <em>already in Sage.</em>',
    tale: 'Month end. Orders in one window, Sage in the other, and an afternoon of typing between them. This plugin does the typing the moment an order is paid.',
    say: 'Each paid order becomes a customer, a sales invoice with the right VAT and a payment in Sage Accounting. No retyping at month end.',
    facts: ['Free', 'Sage Accounting UK', 'Failed sends retry'],
    cta: [['Get it free', WP('skillmerc-sync-for-sage-accounting'), 'up'], ['Setup guide', '/sage-accounting-woocommerce/help/send-woocommerce-orders-to-sage-accounting/', '']],
    promo: ['Paid orders become Sage invoices with the right VAT.', 'Get it free', WP('skillmerc-sync-for-sage-accounting')] },
  'freeagent-woocommerce': { cat: 'books', name: 'WooCommerce to FreeAgent', doc: 'inv', stamp: 'In FreeAgent', hero: true,
    tag: 'Every sale, <em>already in FreeAgent.</em>',
    tale: 'Month end. Orders in one window, FreeAgent in the other, and an afternoon of typing between them. This plugin does the typing the moment an order is paid.',
    say: 'Each paid order becomes a contact, an invoice with the VAT rate per line and a payment, so it shows as paid in FreeAgent. No retyping.',
    facts: ['Free', 'FreeAgent', 'Keys stay on your site'],
    cta: [['Get it free', WP('skillmerc-sync-for-freeagent'), 'up'], ['Setup guide', '/freeagent-woocommerce/help/send-woocommerce-orders-to-freeagent/', '']],
    promo: ['Paid orders become FreeAgent invoices with the right VAT.', 'Get it free', WP('skillmerc-sync-for-freeagent')] },
  'shopify-freeagent': { cat: 'books', name: 'Ledgerline', doc: 'inv', docNo: 'SHOP-1042', stamp: 'Booked', hero: true,
    tag: 'Shopify sales, <em>straight into FreeAgent.</em>',
    tale: 'On 30 April 2025 FreeAgent switched off its Shopify integration. Ledgerline puts the link back.',
    say: 'Ledgerline sends paid Shopify orders to FreeAgent as invoices with VAT, marked paid, with refunds as credit notes.',
    facts: ['Shopify app', '*In review at Shopify', 'FreeAgent'], cta: [['Get the launch email', '#notify', 'dn']],
    promo: ['Paid Shopify orders into FreeAgent, with VAT. In review at Shopify.', 'Get the launch email', '/shopify-freeagent/#notify'] },
  'shopify-sage-accounting': { cat: 'books', name: 'Shopify to Sage Accounting', doc: 'inv', stamp: 'Booked', hero: true,
    tag: 'Shopify sales, <em>into Sage.</em>',
    say: 'Your options for getting Shopify orders into Sage Accounting today, and what Ledgerline for Sage UK will do.',
    facts: ['Guide', 'Ledgerline coming soon'], cta: [] },
  'list-table-scraper': { cat: 'tables', name: 'List & Table Scraper', crumb: 'List & Table Scraper', doc: 'print', stamp: 'Exported', hero: true, gcls: 'lt-hero',
    tag: 'Web tables and lists. <em>Into Excel.</em>',
    tale: 'The add-on finds the rows in tables, search results and product cards, and puts each field in its own\u00a0column.',
    who: 'For anyone who copies tables, search results or product lists from websites into a spreadsheet.',
    say: 'It follows the Next button, reads the tables in a PDF on your computer, and exports CSV, Excel or JSON. Scraped data stays in your browser.',
    facts: ['Free, no account', '*Pro from USD 4 a month', 'Up to 500 pages with Pro', 'PDF tables to Excel'],
    cta: [['Add to Chrome, free', 'https://chromewebstore.google.com/detail/list-table-scraper-table/jikilncomjfjaphhffkghehnackohggf?utm_source=skillmerc.com&utm_medium=site&utm_campaign=lt-hub-hero', 'up'], ['Add to Firefox, free', AMO('list-table-scraper'), 'up'], ['Watch the demo', '#demo', 'dn']],
    promo: ['Tables and lists on a web page or in a PDF, into Excel, CSV or JSON.', 'Add to Chrome, free', 'https://chromewebstore.google.com/detail/list-table-scraper-table/jikilncomjfjaphhffkghehnackohggf'],
    alt: ['Add to Firefox, free', AMO('list-table-scraper')],
    hubAlt: ['Add to Firefox, free', AMO('list-table-scraper')] },
  // Sealboard: its pages are built only when switches.json sealboard is true (gen.mjs). This entry changes no other page.
  sealboard: { cat: 'more', name: 'Sealboard', doc: 'tag', stamp: 'Not yet', hero: true,
    tag: 'Your AI coding tool says done. <em>Sealboard checks first.</em>',
    tale: 'Your AI coding tool says the task is done. Sometimes it is. Sealboard runs the check on your own computer before the task counts, and holds the work you flagged until you have looked.',
    say: 'For people who build with Claude Code, Cursor or Codex, with or without tests. Runs on your computer.',
    facts: ['Runs on your computer', 'Free: 30 open tasks', 'Coming soon'], cta: [['Install', '#install', 'dn'], ['How it works', '#how', 'dn']],
    promo: ['Your AI coding tool says done. Sealboard runs the check on your computer first.', 'How it works', '/sealboard/'] },
  // Rowrecipe: its pages are built only when switches.json rowrecipe is true (gen.mjs). This entry changes no other page.
  // img: a real screenshot in the hero instead of the orb (only this hub uses it).
  rowrecipe: { cat: 'more', name: 'Rowrecipe', doc: 'print', stamp: 'Not yet', hero: true,
    tag: 'Combine monthly files. <em>Repeat it next month.</em>',
    tale: 'Rowrecipe cleans messy tables and combines many files into one sheet, in your browser. Next month, run the recipe on the new files: the same sheet, and a list of what changed.',
    say: 'For people who copy data into spreadsheets every month: branch reports, supplier price lists, bank and order exports.',
    facts: ['Runs in your browser', '*Free. Pro from USD 4 a month', 'Or USD 49 once, for life'], cta: [['Open Rowrecipe', 'https://rowrecipe.skillmerc.com/app/', 'up'], ['How it works', '#jobs', 'dn']],
    img: { src: '/rowrecipe/img/month-two.png', w: 1232, h: 568, alt: 'Rowrecipe, month two of the saved recipe Monthly branch report: 13 rows from 3 files, 7 columns. Buttons Add files, Undo and Start again. A card, What is different from last month: branch-pretoria-2026-11.csv has a new column "Discount". It is left out, so the sheet keeps last month\'s columns. Button Add column. Changes you make here (matches, columns, choices) go into the recipe when you press Update recipe. Buttons Update recipe and Save as a new recipe.', cap: 'Month two of a saved recipe: one new column, named before you save.' },
    promo: ['Combine your monthly files into one clean sheet. Next month, run the recipe again.', 'How it works', '/rowrecipe/'] },
  privacy: { cat: 'more', name: 'Privacy' },
  threadkeep: { cat: 'more', name: 'Threadkeep', doc: 'chat', stamp: 'Saved', hero: true,
    tag: 'AI chats, <em>saved properly.</em>',
    tale: 'An AI chat that finally got somewhere. Close the tab and it becomes a scroll you will never find again. Threadkeep keeps it in a library you can search, or saves it to a file on your own computer.',
    who: 'For people who do real work in AI chats and want to find it again.',
    say: 'Save, search and export your AI chats as Markdown, text, JSON, PDF or Word. On Firefox and Chrome for ChatGPT, Claude, Gemini and DeepSeek. Everything stays in your browser.',
    facts: ['Free on Chrome and Firefox', '*Pro from USD 4.99 a month', 'Stays in your browser'], cta: [['Add to Chrome, free', 'https://chromewebstore.google.com/detail/threadkeep-ai-chat-export/ljgbggaigllccpkekifimabljmneaiec', 'up'], ['Add to Firefox, free', AMO('threadkeep-deepseek'), 'up'], ['Ask a question', 'mailto:hello@skillmerc.com', '']],
    alt: ['Add to Chrome, free', 'https://chromewebstore.google.com/detail/threadkeep-ai-chat-export/ljgbggaigllccpkekifimabljmneaiec'],
    hubAlt: ['Add to Firefox, free', AMO('threadkeep-deepseek')] },
  riskwell: { cat: 'more', name: 'Riskwell for Jira', doc: 'risk', stamp: 'Reviewed', hero: true,
    tag: 'Every project risk, <em>in one register.</em>',
    tale: 'The risk register is a spreadsheet. It was last opened at kickoff. Riskwell keeps it inside the Jira project, next to the work, and emails the risk owner when a review is due.',
    say: 'Riskwell keeps a risk register in each Jira project: inherent and residual scores, a heat map, review reminders, CSV export and a Rovo agent.',
    facts: ['Jira', 'Heat map', '*Free for up to 10 users'], cta: [['Get it on the Atlassian Marketplace', 'https://marketplace.atlassian.com/apps/3612332161/riskwell-risk-register-risk-matrix-for-jira', 'up']] },
  apify: { cat: 'data', name: 'Data tools', link: '/#data',
    promo: ['Scrapers and monitors on Apify. Pay only for the rows you get.', 'Browse on Apify', 'https://apify.com/skillmerc'] },
  'form-d': { cat: 'data', name: 'Form D filings' },
  'wayback-machine': { cat: 'data', name: 'Wayback Machine Scraper', link: '/apify/internet-archive-search-scraper/' },
  'youtube-transcripts': { cat: 'data', name: 'YouTube Transcript Scraper', link: '/apify/youtube-transcript-scraper-pro/', promo: ['Transcripts of public YouTube videos, channels and playlists as text with timestamps. USD 1 per 1,000 on Apify\'s free plan; failed videos are free.', 'Open on Apify', 'https://apify.com/skillmerc/youtube-transcript-scraper-pro'] },
  guides: { cat: 'more', name: 'Guides' },
  'decision-keeper': { cat: 'more', name: 'Decision Keeper for Confluence', doc: 'min', stamp: 'On record', hero: true,
    tag: 'Every decision, <em>on the record.</em>',
    tale: 'Six months on, someone asks why you chose that vendor. The answer was said out loud in a meeting. Decision Keeper gives each decision a record in Confluence and lists them in one register.',
    say: 'Decision records, the Decision Register, a draft check and the Decision Keeper Rovo agent, inside Confluence.',
    facts: ['Confluence', 'Decision Register', 'Rovo agent'], cta: [['Get it on the Atlassian Marketplace', 'https://marketplace.atlassian.com/apps/1903727186', 'up']] },
  'ship-rules': { cat: 'more', name: 'Ship Rules for Jira', doc: 'tag', stamp: 'Not yet', hero: true,
    tag: 'Proof first. <em>Then it ships.</em>',
    tale: '"Done" means one thing to whoever wrote the code and another to whoever gets the call when it breaks. Ship rules say what must be true before a Jira work item ships, and ask for the proof.',
    say: 'People and coding agents attach the evidence. Rules marked for a person stay open until a person confirms.',
    facts: ['Jira', 'Atlassian MCP server', '*Free for up to 10 users'], cta: [['Get it on the Atlassian Marketplace', 'https://marketplace.atlassian.com/apps/452356665/ship-rules-for-jira', 'up']] }, closewell: { cat: 'more', name: 'Closewell', link: '/closewell/install/' },
};
// schema.org SoftwareApplication facts for released products (prices as listed on each page)
const SCHEMA = {
  'sa-shipping-woocommerce': { name: 'SKILLMERC Shipping for The Courier Guy, Pudo and PAXI', os: 'WordPress, WooCommerce', cat: 'BusinessApplication', offers: [['Free', 0], ['Pro, one site, one year', 49]], url: WP('skillmerc-shipping-courier-guy-pudo-paxi') },
  'payfast-woocommerce': { name: 'Skillmerc Payment Gateway for PayFast', os: 'WordPress, WooCommerce', cat: 'BusinessApplication', offers: [['Free', 0], ['Pro, one site, one year', 49]], url: WP('skillmerc-payment-gateway-for-payfast') },
  'sage-accounting-woocommerce': { name: 'Skillmerc Sync for Sage Accounting', os: 'WordPress, WooCommerce', cat: 'BusinessApplication', offers: [['Free', 0]], url: WP('skillmerc-sync-for-sage-accounting') },
  'freeagent-woocommerce': { name: 'Skillmerc Sync for FreeAgent', os: 'WordPress, WooCommerce', cat: 'BusinessApplication', offers: [['Free', 0]], url: WP('skillmerc-sync-for-freeagent') },
  'list-table-scraper': { name: 'List & Table Scraper', os: 'Firefox, Chrome', cat: 'BrowserApplication', offers: [['Free', 0], ['Pro, monthly', 4], ['Pro, yearly', 29], ['Pro, lifetime', 49]], url: AMO('list-table-scraper'), same: [AMO('list-table-scraper'), 'https://chromewebstore.google.com/detail/list-table-scraper-table/jikilncomjfjaphhffkghehnackohggf'] },
};
const CARDS = [
  { k: 'sa-shipping-woocommerce', m: 'Shipping', b: 'Shipping for WooCommerce', p: 'Live courier rates and locker pickers. Pro adds booking and labels.', ft: 'Free / Pro', href: '/sa-shipping-woocommerce/' },
  { k: 'shopify-freeagent', m: 'Bookkeeping', b: 'Ledgerline for Shopify', p: 'Paid Shopify orders into FreeAgent, with VAT. In review at Shopify.', ft: 'In review', href: '/shopify-freeagent/' },
  { k: 'list-table-scraper', m: 'Web tables', b: 'List & Table Scraper', p: 'Web tables and lists into Excel, CSV or JSON.', ft: 'Free / Pro', href: '/list-table-scraper/' },
  { k: 'payfast-woocommerce', m: 'Payments', b: 'PayFast for WooCommerce', p: 'Card and EFT payments that mark orders paid by themselves.', ft: 'Free / Pro', href: '/payfast-woocommerce/' },
  { k: 'sage-accounting-woocommerce', m: 'Bookkeeping', b: 'WooCommerce to Sage', p: 'Paid orders become Sage invoices with the right VAT.', ft: 'Free', href: '/sage-accounting-woocommerce/' },
  { k: 'freeagent-woocommerce', m: 'Bookkeeping', b: 'WooCommerce to FreeAgent', p: 'Paid orders become FreeAgent invoices with the right VAT.', ft: 'Free', href: '/freeagent-woocommerce/' },
  { k: 'form-d', m: 'Data', b: 'Who raised money this week', p: 'New SEC Form D filings, largest first. Updated daily.', ft: 'Free', href: '/form-d/' },
];
const GUIDE_GROUPS = [['sealboard', 'Sealboard for AI coding tools'], ['rowrecipe', 'Rowrecipe: clean and combine tables'], ['sa-shipping-woocommerce', 'Shipping in South Africa'], ['payfast-woocommerce', 'PayFast'], ['shopify-freeagent', 'Shopify and FreeAgent'], ['list-table-scraper', 'Web tables to spreadsheets'], ['threadkeep', 'Saving AI chats'], ['changekeep', 'Page change alerts'], ['decision-log-confluence', 'Decision Keeper for Confluence'], ['sage-accounting-woocommerce', 'WooCommerce and Sage'], ['freeagent-woocommerce', 'WooCommerce and FreeAgent'], ['wayback-machine', 'Wayback Machine'], ['youtube-transcripts', 'YouTube transcripts'], ['tagsheet', 'QR label sheets'], ['pagewend', 'Page-turn books from PDFs']];
// The price list on the homepage. st: live | review. Prices and statuses must match the product pages and the Board.
const PLIST = ({ nData, minPrice }) => [
  ['WooCommerce', '4 plugins', [
    ['101', 'Show real courier prices at checkout', 'Shipping for WooCommerce: The Courier Guy, Fastway, Pudo, PAXI', '<b>Free.</b> Pro USD 49 a year', 'live', 'Live', '/sa-shipping-woocommerce/'],
    ['102', 'Take card and EFT payments that mark the order paid', 'PayFast for WooCommerce', '<b>Free.</b> Pro USD 49 a year', 'live', 'Live', '/payfast-woocommerce/'],
    ['103', 'Put every paid order into Sage, with the VAT right', 'WooCommerce to Sage Accounting', '<b>Free</b>', 'live', 'Live', '/sage-accounting-woocommerce/'],
    ['104', 'Put every paid order into FreeAgent, marked paid', 'WooCommerce to FreeAgent', '<b>Free</b>', 'live', 'Live', '/freeagent-woocommerce/']]],
  ['Shopify', '1 app', [
    ['201', 'Send paid Shopify orders to FreeAgent as invoices', 'Ledgerline', 'From USD 9 a month, planned', 'review', 'In review at Shopify', '/shopify-freeagent/']]],
  ['Jira and Confluence', '3 apps', [
    ['301', 'Keep a risk register and heat map in each Jira project', 'Riskwell for Jira', '<b>Free</b> for up to 10 users, then up to USD 0.97 a user a month', 'live', 'Live', '/riskwell/'],
    ['302', 'Write decisions down where the team already works', 'Decision Keeper for Confluence', '30-day free trial, then from USD 6.70 a month', 'live', 'Live', '/decision-keeper/'],
    ['303', 'Ask for proof before a Jira work item ships', 'Ship Rules for Jira', '<b>Free</b> for up to 10 users, then up to USD 0.97 a user a month', 'live', 'Live', '/ship-rules/']]],
  ['Browser', '5 add-ons', [
    ['401', 'Turn any web table or list into Excel', 'List & Table Scraper for Firefox and Chrome', '<b>Free.</b> Pro from USD 4 a month', 'live', 'Live', '/list-table-scraper/'],
    ['402', 'Save, search and export your AI chats', 'Threadkeep for Firefox and Chrome', '<b>Free.</b> Pro from USD 4.99 a month', 'live', 'Live', '/threadkeep/'],
    ['403', 'Get an alert when part of a web page changes', 'Changekeep for Firefox', '<b>Free.</b> Pro from USD 3.99 a month', 'live', 'Live', '/changekeep/'],
    ['404', 'Blur private details before you share your screen', 'Blurstay for Chrome and Firefox', '<b>Free</b> on 1 site. Pro USD 19 once', 'live', 'Live', '/blurstay/'],
    ['405', 'Copy the CSS of any part of a web page', 'Pastestyle for Firefox', '<b>Free.</b> Pro USD 29 once', 'live', 'Live', '/copy-css/']]],
  ['Public data', 'Apify, plus 1 free list', [
    ['501', 'Pull company filings, funding rounds and listings into a sheet', 'Data tools on Apify', minPrice != null ? `From USD ${minPrice} per 1,000 rows` : 'Pay per result', 'live', 'Live', '#data'],
    ['502', 'See which companies raised money this week', 'SEC Form D filings, updated daily', '<b>Free</b>', 'live', 'Live', '/form-d/']]],
  ['Web app', '4 apps', [
    ['601', 'Combine your monthly files into one clean sheet', 'Rowrecipe, in your browser', '<b>Free.</b> Pro from USD 4 a month', 'live', 'Live', '/rowrecipe/'],
    ['602', 'Watermark every photo in a folder with your logo', 'Folderstamp, in your browser', '<b>Free.</b> Pro USD 39 once', 'live', 'Live', '/folderstamp/'],
    ['603', 'Turn a spreadsheet into QR label sheets that line up with your printer', 'Tagsheet, in your browser', '<b>Free.</b> Pro USD 39 once', 'live', 'Live', '/tagsheet/'],
    ['604', 'Turn a PDF into a flipbook you own', 'Pagewend, in your browser', '<b>Free</b> for books up to 24 pages. Pro USD 49 once', 'live', 'Live', '/pagewend/']]],
];

// ---------- orbs ----------
// A glass sphere with a small product screen inside. Figures in the screens are examples (the Form D one is live data).
const row = (a, b, cls = '') => `<span class="row${cls ? ' ' + cls : ''}"><span>${esc(a)}</span><b>${esc(b)}</b></span>`;
const SCREEN = {
  ship: () => `<span class="cap">Checkout &middot; shipping</span>${row('The Courier Guy', 'R 99.00', 'on')}${row('Fastway', 'R 85.00')}${row('Pudo locker', 'R 60.00')}`,
  pay: () => `<span class="cap">Order #1042</span><span class="big">R 1 249</span><span class="chip">Paid</span><span class="sub">Order moved to Processing</span>`,
  books: ({ no = 'Invoice 1042' } = {}) => `<span class="cap">${esc(no)}</span>${row('Net', '\u00a379.17')}${row('VAT 20%', '\u00a315.83')}${row('Total', '\u00a395.00', 'tot')}<span class="chip">In the books</span>`,
  tables: () => `<span class="cap">6 rows &middot; export.xlsx</span>${row('Desk lamp', '$39')}${row('Office chair', '$189')}${row('Monitor arm', '$59')}${row('USB-C hub', '$29')}`,
  data: ({ rows = [], date = '' } = {}) => `<span class="cap">Form D${date ? ' &middot; ' + esc(date) : ''}</span>${(rows.length ? rows : [['Updated every weekday', '']]).map(([a, b]) => row(a, b)).join('')}`,
  chat: () => `<span class="cap">AI chat</span><span class="big">24 of 24</span><span class="sub">messages saved, in order</span><span class="fm"><span>MD</span><span>TXT</span><span>JSON</span><span>PDF</span><span>DOC</span></span>`,
  risk: () => `<span class="cap">Risk register</span><span class="grid5">${['', '', 'm', 'h', 'h', '', '', 'm', 'x', 'h', '', '', 'm', 'm', 'h', '', '', '', 'm', 'm', '', '', '', '', ''].map(c => `<i${c ? ` class="${c}"` : ''}></i>`).join('')}</span><span class="chip wait">Review due</span>`,
  min: () => `<span class="cap">Decision record</span><span class="bar" style="width:100%"></span><span class="bar" style="width:82%"></span><span class="bar" style="width:64%"></span><span class="chip">Decided</span>`,
  tag: () => `<span class="cap">Ship rules</span><span class="tick y"><i></i>Tests linked</span><span class="tick y"><i></i>Rollback noted</span><span class="tick"><i></i>Reviewed by a person</span><span class="chip wait">Not ready yet</span>`,
};
const orb = (kind, { tag = 'span', attrs = '', opts } = {}) => `<${tag} class="orb"${attrs}><span class="scr">${SCREEN[kind](opts)}</span></${tag}>`;
const DOC2SCR = { label: 'ship', slip: 'pay', inv: 'books', print: 'tables', card: 'data', chat: 'chat', risk: 'risk', min: 'min', tag: 'tag' };
const orbFig = (doc, opts) => DOC2SCR[doc] ? `<div class="ex-doc" aria-hidden="true">${orb(DOC2SCR[doc], { opts })}</div>` : '';
const WIRE = '<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-18 50 50)"><circle cx="50" cy="50" r="49"/>' + [12, 26, 40].map(v => `<ellipse cx="50" cy="50" rx="49" ry="${v}"/><ellipse cx="50" cy="50" rx="${v}" ry="49"/>`).join('') + '<path d="M1 50h98M50 1v98"/></g></svg>';

const registry = [];
let SHOTS = {}; try { SHOTS = JSON.parse(fs.readFileSync(path.join(HERE, 'shots.json'), 'utf8')); } catch {}
// Task 3220: Blurstay's five picture captions have ONE source, the store listing plan ventures/browser-extensions/blurstay/store/PICTURES.md
// ("- Caption: `...`" under "## The five pictures", in picture order), the same words burned into the pictures. shots.json "blurstay" keeps
// only the files, alt texts and sizes; its "cap" values are replaced here. The build stops unless there are exactly five captions.
export const BLURSTAY_CAPS = () => { const md = fs.readFileSync(path.join(HERE, '../ventures/browser-extensions/blurstay/store/PICTURES.md'), 'utf8');
  const sec = md.slice(md.indexOf('## The five pictures'), md.indexOf('\n## ', md.indexOf('## The five pictures') + 5)); const caps = [...sec.matchAll(/^- Caption: `([^`]+)`/gm)].map((m) => m[1]);
  if (md.indexOf('## The five pictures') < 0 || caps.length !== 5) throw new Error('blurstay: PICTURES.md must have five "- Caption:" lines under "## The five pictures", found ' + caps.length); return caps; };
if (SHOTS.blurstay) { const caps = BLURSTAY_CAPS(); SHOTS.blurstay = SHOTS.blurstay.map((s, i) => ({ ...s, cap: caps[i] })); }
const shotSrc = (s) => s.p || `/assets/shots/${s.f}`;

// ---------- shared chrome ----------
// Product marks for page heads (task 2537): Rowrecipe and Form D main pages. Apify actor pages are picked in page().
const PMARK = { rowrecipe: 'rowrecipe-mark.svg', 'form-d': 'form-d.svg', blurstay: 'blurstay.png', 'copy-css': 'copy-css.png' }; // copy-css: task 3428, the add-on's icon128.png beside the hub h1
// Task 3220 (Design Director, DESIGN-1.0.0-2.md brand fix 1): the Blurstay icon also heads its privacy page (only Blurstay's; the other privacy pages are unchanged).
// blurstay.png is the add-on's src/icons/icon128.png (128 px: 40 px in the hero and 48 px on the privacy page, so sharp at 2x).
const PMARK_PRIV = { blurstay: 'blurstay.png' };
// Task 2714: each product page shows the product's own mark as its tab icon (the same files the store cards use). Only the product page itself, not its help pages. Threadkeep follows the store card: threadkeep-311.png while switches.json tk311 is on (review 2738).
const PICON = { blurstay: '/assets/store/blurstay.png', rowrecipe: '/assets/store/rowrecipe-mark.svg', 'list-table-scraper': '/assets/store/list-table.png', threadkeep: '/assets/store/threadkeep.png', changekeep: '/assets/store/changekeep.svg', 'sa-shipping-woocommerce': '/assets/store/shipping.png', 'copy-css': '/assets/store/copy-css.png' }; // copy-css: the add-on's src/icons/icon128.png (task 3403)
// Product pages with their own share image (launch-check share-image-own). Path under /assets/og/, 1200x630.
const POG = { blurstay: '/assets/og/blurstay.png', 'list-table-scraper': '/assets/og/list-table-scraper.png', 'rowrecipe': '/assets/og/rowrecipe.png', threadkeep: '/assets/og/threadkeep.png', 'copy-css': '/assets/og/copy-css.png', changekeep: '/assets/og/changekeep.png', 'sa-shipping-woocommerce': '/assets/og/sa-shipping-woocommerce.png' }; // copy-css: task 3428, kit share card from store picture 1 (REVIEW-ASK-3192.md script, copy as ventures/browser-extensions/copy-css/store/shots-src/make-og.py)
// Task 2714: changekeep.png (store picture 1-picker-price.png) and sa-shipping-woocommerce.png (wp.org screenshot-1.png) are kit share cards from site/og-src/make-share-card.py.
// Task 3233: threadkeep.png is the kit share card drawn from the real 3.1.1 store picture 2 (the library), script and inputs in site/REVIEW-ASK-3233.md.
const head = ({ title, desc, url, extra = '', icon = '', og = '' }) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="SKILLMERC"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${BASE}${og || '/assets/og.jpg'}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0b0c0e"><meta name="color-scheme" content="dark"><link rel="icon" href="${icon || '/favicon.svg'}" type="${/\.png$/.test(icon) ? 'image/png' : 'image/svg+xml'}"><link rel="apple-touch-icon" href="/assets/touch.png"><link rel="preload" href="/assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/site.css?v=${ver()}"><link rel="stylesheet" href="/assets/v13.css?v=${ver()}"><script>document.documentElement.classList.add('js')</script>${extra}</head>`;
// SKILLMERC Store (task 2410): the Store link in the header and the footer, only with switches.json "store2410" on (or SITE_SWITCH_STORE2410=1 for a scratch test build).
const STORE_ON = (() => { try { return JSON.parse(fs.readFileSync('switches.json', 'utf8')).store2410 === true; } catch { return false; } })() || process.env.SITE_SWITCH_STORE2410 === '1';
const NAV0 = HOME12 ? [['Tools', '/#kit', 'kit'], ['Guides', '/guides/', 'guides'], ['About', '/about/', 'about']] : [['Tools', '/#kit', 'kit'], ['Operations', '/operations/', 'operations'], ['Guides', '/guides/', 'guides'], ['About', '/about/', 'about']];
const NAV = STORE_ON ? [NAV0[0], ['Store', '/store/', 'store'], ...NAV0.slice(1)] : NAV0;
const navHtml = (here = '') => `<a class="skip" href="#main">Skip to content</a><header class="nav"><div class="wrap nav-in">${brand}<nav class="nav-links" aria-label="Main">${NAV.map(([t, h, k]) => `<a href="${h}"${k === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}${here === 'home' ? '<a class="boxed" href="#kit" data-run>Try it here</a>' : '<a class="boxed" href="/support/">Contact</a>'}</nav><button class="kbtn" type="button" data-k aria-label="Search tools and guides"><svg class="ki" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="m14 14 3.5 3.5"/></svg><span>Search</span><kbd>&#8984;K</kbd></button><button class="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button></div></header>`;
const footHtml = () => `<footer class="foot"><div class="wrap"><div class="foot-grid">
<div class="foot-about">${brand}<p>${CATLINE}.</p><p>SKILLMERC (Pty) Ltd, South Africa.<br>Reg. ${REG}<br><a href="mailto:hello@skillmerc.com">hello@skillmerc.com</a></p></div>
<div><h2 class="fh">Tools</h2>${STORE_ON ? '<ul><li><a href="/store/">The store: every tool</a></li></ul>' : ''}<p class="fl">For WooCommerce stores.</p><ul><li><a href="/sa-shipping-woocommerce/">Shipping</a></li><li><a href="/payfast-woocommerce/">PayFast</a></li><li><a href="/sage-accounting-woocommerce/">Sage Accounting</a></li><li><a href="/freeagent-woocommerce/">FreeAgent</a></li></ul><p class="fl">For Shopify stores.</p><ul><li><a href="/shopify-freeagent/">Ledgerline</a></li></ul><p class="fl">For Jira and Confluence.</p><ul><li><a href="/decision-keeper/">Decision Keeper</a></li><li><a href="/ship-rules/">Ship Rules</a></li><li><a href="/riskwell/">Riskwell</a></li></ul><p class="fl">In your browser.</p><ul><li><a href="/list-table-scraper/">List &amp; Table Scraper</a></li><li><a href="/threadkeep/">Threadkeep</a></li><li><a href="/changekeep/">Changekeep</a></li><li><a href="/rowrecipe/">Rowrecipe</a></li><li><a href="/folderstamp/">Folderstamp</a></li><li><a href="/tagsheet/">Tagsheet</a></li><li><a href="/pagewend/">Pagewend</a></li><li><a href="/#data">Data tools on Apify</a></li></ul></div>
<div><h2 class="fh">The company</h2><ul><li><a href="/operations/">Operations</a></li><li><a href="/about/">About</a></li><li><a href="/support/">Support</a></li></ul></div>
<div><h2 class="fh">Help and data</h2><ul><li><a href="/guides/">All guides</a></li><li><a href="/payfast-woocommerce/help/">PayFast fixes</a></li><li><a href="/form-d/">Form D filings this week</a></li><li><a href="/shopify-sage-accounting/">Shopify to Sage</a></li><li><a href="https://profiles.wordpress.org/skillmerc/">WordPress.org</a></li><li><a href="https://apify.com/skillmerc">Apify</a></li><li><a href="https://www.youtube.com/@skillmerc">YouTube</a></li></ul></div>
<div><h2 class="fh">Legal</h2><ul><li><a href="/terms/">Terms of use</a></li><li><a href="/privacy/website/">This website</a></li><li><a href="/privacy/email-updates/">Email updates</a></li><li><a href="/privacy/list-table-scraper/">List &amp; Table Scraper</a></li><li><a href="/privacy/threadkeep/">Threadkeep</a></li><li><a href="/privacy/changekeep/">Changekeep</a></li><li><a href="/privacy/folderstamp/">Folderstamp</a></li><li><a href="/privacy/tagsheet/">Tagsheet</a></li><li><a href="/privacy/pagewend/">Pagewend</a></li><li><a href="/privacy/transcript-pull/">Transcript Pull</a></li><li><a href="/shopify-freeagent/privacy/">Ledgerline</a></li></ul></div>
</div><div class="wordmark" aria-hidden="true">SKILLMERC</div><div class="foot-base"><span>&copy; <span data-year>2026</span> SKILLMERC (Pty) Ltd. Reg. ${REG}</span><span>Made by SKILLMERC.</span></div><p class="foot-ind">SKILLMERC is independent. It is not affiliated with PayFast, Sage, FreeAgent, The Courier Guy, WooCommerce, Shopify, Atlassian, Mozilla, Google, Microsoft, OpenAI, Anthropic or DeepSeek. Those names belong to their owners.</p></div></footer>`;
const scripts = () => `<script src="/assets/site.js?v=${ver()}" defer></script><script src="/assets/v13.js?v=${ver()}" defer></script>`;
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const btn = ([label, href, dir, aria], cls) => `<a class="btn ${cls}${dir ? ' ' + dir : ''}" href="${href}"${aria ? ` aria-label="${esc(aria)}"` : ''}${/^https?:/.test(href) ? ' rel="noopener"' : ''}>${esc(label)} ${dir === 'up' ? ARROW_UP : dir === 'dn' ? ARROW_DN : ARROW}</a>`;
// A hero's third and later actions are quiet text links, so the two store buttons stay on one row (task 2123, audit item 10).
const tcta = ([label, href, dir, aria]) => `<a class="tlink${dir ? ' ' + dir : ''}" href="${href}"${aria ? ` aria-label="${esc(aria)}"` : ''}${/^https?:/.test(href) ? ' rel="noopener"' : ''}>${esc(label)} ${dir === 'up' ? ARROW_UP : dir === 'dn' ? ARROW_DN : ARROW}</a>`;
const facts = (list) => `<ul class="facts">${list.map(f => typeof f === 'object' ? `<li><a href="${f.href}"${f.rel ? ` rel="${f.rel}"` : ''}>${esc(f.t)}</a>${f.note ? ` <small>${esc(f.note)}</small>` : ''}</li>` : f.startsWith('*') ? `<li class="hot">${esc(f.slice(1))}</li>` : `<li>${esc(f)}</li>`).join('')}</ul>`;
const tcard = (c) => `<a class="tcard" href="${c.href}"><span class="lbl">${esc(c.m)}</span><b>${esc(c.b)}</b><p>${esc(c.p)}</p><span class="ft"><span>${esc(c.ft)}</span>${ARROW}</span></a>`;
const secRule = (no, label, note = '') => `<div class="sec-rule"><span class="tab">${esc(no)} &middot; ${esc(label)}</span>${note ? `<span class="typed">${note}</span>` : ''}</div>`;

// Readme text arrives with bare URLs and a "Screenshots" caption list: label the links, drop what the gallery already shows,
// and give a button its own line when a sentence follows it.
const linkLabel = (u) => /youtu\.?be/.test(u) ? 'Watch the video' : /checkout\.freemius\.com/.test(u) ? 'Pro checkout' : u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const autolink = (html) => html.split(/(<a\b[\s\S]*?<\/a>|<pre\b[\s\S]*?<\/pre>|<code\b[\s\S]*?<\/code>|<script\b[\s\S]*?<\/script>|<[^>]+>)/).map((seg, i) => i % 2 ? seg : seg.replace(/https?:\/\/[^\s<>"')]*[^\s<>"').,;:]/g, (u) => `<a href="${u}"${/skillmerc\.com/.test(u) ? '' : ' rel="noopener"'}>${linkLabel(u)}</a>`)).join('');
const tidy = (html, isHub) => { let h = html.replace(/https:\/\/skillmerc\.github\.io\//g, 'https://skillmerc.com/'); if (isHub) h = h.replace(/<h2[^>]*>Screenshots<\/h2>\s*<ol>[\s\S]*?<\/ol>/, '');
  h = h.replace(/<p>([\s\S]*?)<\/p>/g, (m, inner) => { const mm = inner.match(/^((?:\s*<a class="cta[^"]*"[^>]*>[^<]*<\/a>)+)\s*([\s\S]*\S[\s\S]*)$/); return mm ? `<p>${mm[1]}</p><p>${mm[2]}</p>` : m; });
  h = h.replace(/<a href="(https?:\/\/[^"]+)">\1<\/a>/g, (m, u) => `<a href="${u}"${/skillmerc\.com/.test(u) ? '' : ' rel="noopener"'}>${linkLabel(u)}</a>`);
  return autolink(h); };

// Product pages: each h2 section folds shut so the page reads as a short list. The first one, and any with a form or a video, start open.
// Questions under an FAQ heading fold one by one. Nothing is removed: closed sections stay in the page for search engines and find-in-page.
const qa = (body) => body.split(/(?=<h3[\s>])/).map(q => { const m = q.match(/^<h3[^>]*>([\s\S]*?)<\/h3>/); return m ? `<details class="qa"><summary>${m[1]}</summary><div>${q.slice(m[0].length)}</div></details>` : q; }).join('');
// topNodes: the top-level pieces of a block of HTML (elements whole, text between them), so a section is never cut through a wrapper.
const VOID = new Set(['br', 'img', 'hr', 'input', 'meta', 'link', 'source', 'col', 'wbr', 'area', 'base', 'embed', 'track']);
const topNodes = (html) => { const out = []; const re = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(\/?)>/g; let depth = 0, start = 0, last = 0, m;
  while ((m = re.exec(html))) { const whole = m[1] || !m[3]; const tag = (m[3] || '').toLowerCase();
    if (depth === 0) { if (m.index > last && html.slice(last, m.index).trim()) out.push({ html: html.slice(last, m.index) }); if (whole || VOID.has(tag) || m[4]) { out.push({ html: m[0] }); last = re.lastIndex; continue; } if (m[2]) { last = re.lastIndex; continue; } start = m.index; depth = 1; out.push({ tag, open: m[0], from: start }); continue; }
    if (whole || VOID.has(tag) || m[4]) continue; if (m[2]) { depth--; if (depth === 0) { const n = out[out.length - 1]; n.html = html.slice(n.from, re.lastIndex); n.inner = html.slice(n.from + n.open.length, m.index); last = re.lastIndex; } } else depth++; }
  if (depth !== 0) return null; if (last < html.length && html.slice(last).trim()) out.push({ html: html.slice(last) }); return out; };
const fold = (html) => { const nodes = topNodes(html); if (!nodes) return html; const secs = []; let cur = null;
  for (const n of nodes) {
    if (!n.tag && /^<hr\b/i.test(n.html)) { cur = null; continue; } // a rule ends the section above it
    if (n.tag === 'h2') { cur = { attrs: n.open.slice(3, -1), title: n.inner, body: '' }; secs.push(cur); continue; }
    const card = n.tag === 'div' && /class="card"/.test(n.open) && n.inner.match(/^\s*<h2([^>]*)>([\s\S]*?)<\/h2>/);
    if (card) { secs.push({ id: (n.open.match(/\sid="([^"]+)"/) || [])[1], attrs: card[1], title: card[2], body: n.inner.slice(card[0].length) }); cur = null; continue; } // a card's id moves to its fold, so links to it still land
    if (cur) cur.body += n.html; else secs.push({ raw: n.html, tag: n.tag, inner: n.inner, keep: n.tag === 'form' && /class="su"/.test(n.open) }); } // keep: an email signup below the folds (task 2679) stays as it is, never turned into a "How it works" section
  // Loose text outside any h2 (a plugin's long description) becomes sections too: one per h3 or bold one-line heading.
  // Its lead stays as the page's opening text when it comes first, and becomes "How it works" when it comes later.
  const isHead = (r) => r.tag === 'h3' || (r.tag === 'p' && /^\s*<(strong|b)>[^<]{2,80}<\/\1>\s*$/.test(r.inner || ''));
  const out = []; let seen = false, run = [];
  const flush = () => { const items = run; const after = seen; run = []; if (!items.length) return; const g = []; const lead = []; let c = null;
    for (const r of items) { if (isHead(r)) { c = { attrs: '', title: r.inner.replace(/<\/?(strong|b)>/g, '').trim(), body: '' }; g.push(c); } else if (c) c.body += r.raw; else lead.push(r); }
    const text = lead.map(r => r.raw).join(''); if (after && strip(lead.filter(r => !/^<(script|style)\b/i.test(r.raw)).map(r => r.raw).join('')).length >= 500) out.push({ attrs: '', title: 'How it works', body: text }); else out.push(...lead);
    out.push(...g); if (g.length) seen = true; };
  for (const x of secs) { if (x.raw && !x.keep) run.push(x); else { flush(); out.push(x); if (!x.keep) seen = true; } } flush();
  if (out.filter(x => !x.raw).length < 3) return html;
  const real = out.filter(x => !x.raw);
  // When the page already opens with a real explanation in plain view (500 characters or more before the first section), no section is opened just for being first.
  const firstSec = out.findIndex(x => !x.raw); const openingText = strip(out.slice(0, firstSec < 0 ? 0 : firstSec).filter(x => x.tag !== 'h1' && !/^<(script|style)\b/i.test(x.raw)).map(x => x.raw).join('')).length;
  const leadSec = real.find(x => /^(how it works|what it does|what \S+ does( for .*)?)$/i.test(strip(x.title).trim())) || (openingText >= 500 ? null : (real.find(x => !/^guides$/i.test(strip(x.title).trim())) || real[0]));
  return out.map(x => { if (x.raw) return x.raw; const title = strip(x.title); let body = x.body; if (/frequently asked|^faq/i.test(title)) body = qa(body);
    // open at the start: how it works (or the first real section), anything with a form or a video, and everything a buyer or a store reviewer must see without a click: limits, prices, anything about a paid tier ("Pro version", "Pro: ..."), licence, privacy, data, permissions, outside services
    const lead = x === leadSec;
    const open = lead || /<form[\s>]|<iframe[\s>]|class="yt"|id="(demo|notify)"/.test(body) || /<img [^>]*src="\/assets\/guides\//.test(body) || /does not do|does not stop|^no tests|limits|not affiliated|pricing|free and pro|free tier|^pro version$|^pro:|licen[cs]e|privacy|stays on your device|^find a chat again$|^data$|permissions|external services?|^the fine print$/i.test(title.trim()); // the fine print heading starts open; its parts are closed <details> (task 2487)
    return `<details class="fold"${x.id ? ` id="${x.id}"` : ''}${open ? ' open' : ''}><summary><h2${x.attrs}>${x.title}</h2></summary><div class="fold-b">${body}</div></details>`; }).join(''); };

// ---------- content page shell ----------
// Threadkeep 2.2 hub line (task 2173): only with the tk22 switch on (switches.json "tk22", or SITE_SWITCH_TK22=1 for a test build). Off: the line above.
// The switch is read here with Node builtins, not imported from tk22.mjs: gen.mjs copies this one file into the Form D Action (action/.github/formd/), which has no tk22.mjs (REVIEW-TK22-PAGES F2).
const TK22_ON = (() => { try { return JSON.parse(fs.readFileSync('switches.json', 'utf8')).tk22 === true; } catch { return false; } })() || process.env.SITE_SWITCH_TK22 === '1';
if (TK22_ON) HUBS.threadkeep.say = 'Save, search and export your AI chats as Markdown, text, JSON, PDF or Word. Version 2.2 is on Firefox and Chrome for ChatGPT, Claude, Grok, Gemini, Gemini Notebook and DeepSeek. Everything stays in your browser.';
// Threadkeep 3 launch (task 2356): only with the tk30launch switch on (switches.json "tk30launch", or SITE_SWITCH_TK30LAUNCH=1 for a
// scratch test build). Flip it the day the first store serves 3.0.1: steps in site/HANDOFF.md. Off: every page is byte for byte as before.
// On: only the /threadkeep/ hub header, its side card and its phone dock change. The homepage keeps HUBS.threadkeep as it is.
// Claims: store/LISTING-3.0.1.md and CHANGES-3.0.1.md (branch threadkeep-3.0), plans/threadkeep-3/PROJECTS-CONCEPT.md and NESTING-3.0.md.
// The hero picture is a real 3.0.1 screenshot (static/threadkeep/, copied by gen.mjs only with the switch on).
const TK30_ON = (() => { try { return JSON.parse(fs.readFileSync('switches.json', 'utf8')).tk30launch === true; } catch { return false; } })() || process.env.SITE_SWITCH_TK30LAUNCH === '1';
// Which stores serve 3.x: the same rule as gen.mjs tk30Stores (threadkeep-versions.json, or SITE_TEST_TK30_STORES in a scratch build only).
// On a one-store day the hero and the side card say where projects are, since the first button is Chrome. Both stores: no extra words.
const TK30_ONE = (() => { try { const v = JSON.parse(fs.readFileSync('threadkeep-versions.json', 'utf8')); const t = process.env.SITE_TEST_TK30_STORES;
  const on = ['firefox', 'chrome'].filter(k => t ? t.split(',').includes(k) : /^3\./.test(v[k].version)); return on.length === 1 ? on[0] : ''; } catch { return ''; } })();
const TK30_WHERE = TK30_ONE === 'firefox' ? 'Projects are on Firefox now, and come to Chrome after its review. ' : TK30_ONE === 'chrome' ? 'Projects are on Chrome now, and come to Firefox after its review. ' : '';
const TK30_HUB = {
  // Task 3791 (30 Dec 2026): the job people search for comes first (PDF or Word), the library and projects second. The picture is page 1 of a real
  // export (ventures/browser-extensions/threadkeep/store/sample-export/); the two sample files next to it are linked in threadkeep.md.
  tag: 'Save ChatGPT, Claude and Gemini chats <em>as PDF or Word.</em>', dcls: 'd2',
  tale: 'Open the chat, click Threadkeep, pick PDF or Word. Headings, lists, tables and code stay in place, as real text.',
  say: TK30_WHERE + 'Press Save to library to keep a copy you can search. Bring a project brief into a new chat on another AI in one click.',
  facts: ['Free: 3 PDF or Word files a day', '*Pro from USD 4.99 a month', 'Stays in your browser'],
  hubPromo: 'Save a ChatGPT, Claude or Gemini chat as PDF or Word, or keep it in a library you can search.' + (TK30_WHERE ? ' ' + TK30_WHERE.trim() : ''),
  dockSub: 'AI chats to PDF or Word',
  img: { src: '/threadkeep/chat-to-pdf.jpg', w: 1180, h: 1264, alt: 'A PDF that Threadkeep made from a made-up ChatGPT chat: the title "Q3 sales summary for the team", the question, and the reply with a heading, one line of text and a table of sales by region.', cap: 'A real export on the free plan, made from a made-up chat. The table is still a table.' },
};
// Threadkeep 3.1.1 launch day (task 2385): only with the tk311 switch on (switches.json "tk311", or SITE_SWITCH_TK311=1 for a scratch test build).
// Off: every page and every asset as before, byte for byte; the files below are not even copied into the build.
// On: the new Threadkeep mark (static/assets/store/threadkeep-311.png = 3.1.1 src/icons/icon128.png, two linked chat bubbles) on /store/ (gen.mjs),
// and the /threadkeep/ gallery shows the 3.1.1 store set from static/assets/shots/threadkeep-311/: 1.jpg to N.jpg, 1280x800, and captions.json,
// a JSON array of N captions in image order. "tk311gallery": false ships the day without screenshots: the gallery section is left out.
// gen.mjs refuses a switch-on build (exit 3) unless a store serves 3.1.1 or later and, with the gallery, the folder is complete. Steps: site/HANDOFF.md.
const TK311_SW = (() => { try { return JSON.parse(fs.readFileSync('switches.json', 'utf8')); } catch { return {}; } })();
const TK311_ON = TK311_SW.tk311 === true || process.env.SITE_SWITCH_TK311 === '1';
// Task 3128: a shot's capWait caption shows while switches.json "pdfOnChrome" is false (List & Table PDF frame: "(Firefox now)"). gen.mjs has the page line.
const PDF_ON_CHROME = TK311_SW.pdfOnChrome === true || process.env.SITE_SWITCH_PDF_ON_CHROME === '1';
// Task 3148: Blurstay is built and reviewed but in no store yet. Four switches in switches.json (or SITE_SWITCH_<NAME>=1 for a scratch test build only),
// all false until their day (site/HANDOFF.md). Off: /blurstay/ has no store button and no buy button, and says it is in review; no other page names it.
// blurstayOnChrome / blurstayOnFirefox: that store's button in the /blurstay/ header (and its side card and phone dock), and that store leaves the waiting line.
// blurstayProOnSale: the Get Pro button in the page's Free and Pro section (gen.mjs) and "Pro goes on sale with the store listing." leaves the page.
// blurstayNextUp: one row under "Next up, in store review" on the homepage (agents/site.md: tools in a store's review are listed once, there).
// Task 3220: blurstayFiled (SITE_SWITCH_BLURSTAY_FILED=1 for a scratch build): set true by HQ the day Blurstay is filed in both stores. Off: the waiting line says
// Blurstay is not in the stores yet, and "Pro is not on sale yet."; on: it says "in review" and "Pro goes on sale with the store listing.".
// Task 3250 (REVIEW-3250 fix 1): once either store lists the paid build, the Pro line says "Pro is sold inside Blurstay: press Get Pro on its options page."
// Only the /blurstay/ page reads it. No date and no promise while it is off (company/store-gate.md, the words rule).
// BLURSTAY_STORE holds the listing addresses: set each one the day that listing is live. gen.mjs refuses a build whose committed switch is on with an empty address.
const bsOn = (k, env) => TK311_SW[k] === true || process.env[env] === '1';
const BLURSTAY_STORE = { chrome: 'https://chromewebstore.google.com/detail/blurstay-blur-private-inf/akgkkocknpjncikepolmaabelhggfoji', firefox: 'https://addons.mozilla.org/en-US/firefox/addon/blurstay/' };
const bsUrl = (k) => BLURSTAY_STORE[k] || (TK311_SW[k === 'chrome' ? 'blurstayOnChrome' : 'blurstayOnFirefox'] === true ? '' : `https://skillmerc.invalid/scratch-build-only/${k}`);
// Task 3220: the Pro line while Pro is not on sale (the header and the Free and Pro section, gen.mjs), by blurstayFiled.
export const BLURSTAY_PRO_WAIT = () => (BLURSTAY.chrome || BLURSTAY.firefox) ? 'Pro is sold inside Blurstay: press Get Pro on its options page.' : BLURSTAY.filed ? 'Pro goes on sale with the store listing.' : 'Pro is not on sale yet.';
export const BLURSTAY = { chrome: bsOn('blurstayOnChrome', 'SITE_SWITCH_BLURSTAY_ON_CHROME'), firefox: bsOn('blurstayOnFirefox', 'SITE_SWITCH_BLURSTAY_ON_FIREFOX'), pro: bsOn('blurstayProOnSale', 'SITE_SWITCH_BLURSTAY_PRO_ON_SALE'), nextUp: bsOn('blurstayNextUp', 'SITE_SWITCH_BLURSTAY_NEXT_UP'), filed: bsOn('blurstayFiled', 'SITE_SWITCH_BLURSTAY_FILED'), url: bsUrl };
const TK311_GALLERY = TK311_ON && TK311_SW.tk311gallery !== false && process.env.SITE_SWITCH_TK311GALLERY !== '0';
const TK311_DIR = path.join(HERE, 'static/assets/shots/threadkeep-311');
const tk311Shots = () => { if (!fs.existsSync(TK311_DIR)) return { files: [], caps: null };
  const files = fs.readdirSync(TK311_DIR).filter((f) => /^\d+\.jpg$/.test(f)).sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
  let caps = null; try { caps = JSON.parse(fs.readFileSync(path.join(TK311_DIR, 'captions.json'), 'utf8')); } catch {}
  return { files, caps }; };
export const TK311 = { on: TK311_ON, gallery: TK311_GALLERY, dir: TK311_DIR, shots: tk311Shots };
const tk311Gallery = () => { if (!TK311_GALLERY) return []; const { files, caps } = tk311Shots(); return files.map((f, i) => ({ p: '/assets/shots/threadkeep-311/' + f, cap: Array.isArray(caps) ? caps[i] : '' })); };
const tk311Skip = (rel, f) => (rel === 'store/' && f === 'threadkeep-311.png' && !TK311_ON) || (rel === 'guides/threadkeep/' && f === 'tk311-library.jpg' && !TK311_ON) || (rel === 'shots/threadkeep-311/' && !(TK311_GALLERY && /^\d+\.jpg$/.test(f)));
// Help pages of a product with no HUBS entry (task 1724): the breadcrumb and the meta line name the product, not SKILLMERC. Only /<seg>/help/ pages use it.
const HELP_HUBS = { changekeep: { cat: 'more', name: 'Changekeep' }, folderstamp: { cat: 'more', name: 'Support', link: '/support/' }, tagsheet: { cat: 'more', name: 'Support', link: '/support/' }, pagewend: { cat: 'more', name: 'Support', link: '/support/' } };
// Task 2545: the Decision Keeper guides stay at /decision-log-confluence/help/; their breadcrumb names the product and links to /decision-keeper/.
HUBS['decision-log-confluence'] = { cat: 'more', name: 'Decision Keeper for Confluence', link: '/decision-keeper/' };
// Task 3148: the /blurstay/ header. Words from ventures/browser-extensions/blurstay/store/TEXTS.md (c1), proofs in site/REVIEW-ASK-3148.md.
// Task 3192 (launch check): the who line (span id="who", as List & Table and Threadkeep), a "How it works" link to the first section (as Sealboard's '#how'), own tab icon (PICON) and share image (POG).
// Task 3206 (store gate): whole: true shows the five pictures whole in the kit's .shot-grid (first one on its own row, centred, at most 760 px wide, by inline styles, not the .lead class, which the homepage uses and hides under 900 px; then two a row; one a row on a phone),
// as the hub galleries did before v9, not cropped in the .strip; inline styles only, so site.css and its ?v= on every page stay the same.
// The wait line gets 16 px under the header buttons. No orb: the header shows store picture 1. hub.wait is the line where the buttons will be (only Blurstay has one; other headers are unchanged).
{ const c = BLURSTAY.chrome, f = BLURSTAY.firefox, filed = BLURSTAY.filed;
  // Task 3220: before filing (blurstayFiled off) the line says only what is true now; "in review" waits for the filing.
  const waitStore = !c && !f ? (filed ? 'Blurstay is in review for the Chrome Web Store and Firefox Add-ons. This page gets its install buttons the day each store lists it.'
      : 'Blurstay is not in the Chrome Web Store or Firefox Add-ons yet. This page gets its install buttons the day each store lists it.')
    : !c ? (filed ? 'Blurstay is in review for the Chrome Web Store.' : 'Blurstay is not in the Chrome Web Store yet.') + ' This page gets its Chrome button the day that store lists it.'
    : !f ? (filed ? 'Blurstay is in review for Firefox Add-ons.' : 'Blurstay is not in Firefox Add-ons yet.') + ' This page gets its Firefox button the day that store lists it.' : '';
  HUBS.blurstay = { cat: 'more', name: 'Blurstay', hero: true, crumb: 'Blurstay', whole: true,
    // Task 3220 (Design Director, visual fix 1): dcls 'd2' (site.css) sets the second sentence on its own line and balances it there, so "IT" never
    // ends line 1; on wide screens the size keeps "It stays on that site." on one line. Styling only: screen readers read the words once, as before.
    tag: 'Pick it once. <em>It stays on that site.</em>', dcls: 'd2',
    tale: 'Pick anything on a web page to blur it. Keep it on a site, and the blur is back every time the page loads, before the page shows.',
    who: 'For anyone who shares their screen or takes screenshots.',
    say: 'Everything happens in your browser. Made by SKILLMERC.',
    facts: ['Free on 1 site', '*Pro USD 19 once'],
    cta: [c ? ['Add to Chrome, free', BLURSTAY.url('chrome'), 'up'] : null, f ? ['Add to Firefox, free', BLURSTAY.url('firefox'), 'up'] : null, ['How it works', '#how', 'dn']].filter(Boolean),
    wait: [waitStore, BLURSTAY.pro ? '' : BLURSTAY_PRO_WAIT()].filter(Boolean).join(' '),
    hubPromo: 'Blur private details on a web page before you share your screen. Keep them on a site and they are back every time the page loads.',
    dockSub: 'Blur before you share',
    img: { src: '/blurstay/1-promise-1280x800.jpg', w: 1280, h: 800, alt: 'A customer list with the API key and the Email column blurred, names and phone numbers readable, and the Blurstay bar: Kept. These blurs stay on crm.example.com.', cap: 'The API key and the Email column, blurred and kept on that site.' } };
  // crumb: the breadcrumb keeps the name; the h1 (blurstay.md) is the promise and too long for it.
  if (!c && !f) HUBS.blurstay.noOffer = true;
  if (c && f) HUBS.blurstay.hubAlt = ['Add to Firefox, free', BLURSTAY.url('firefox')]; }
// Task 3428: Pastestyle (ventures/browser-extensions/copy-css) as a hub page like /blurstay/. Four switches in switches.json (or SITE_SWITCH_<NAME>=1 for a scratch build), all false until their day:
// copyCssOnChrome / copyCssOnFirefox: that store's button in the header (set PASTESTYLE_STORE first; gen.mjs refuses a switch on with an empty address).
// copyCssProOnSale: the Get Pro button in Free and Pro (shift ruling 16 Dec: no money taken before anything can be installed). copyCssFiled: the waiting line says "in review".
// Task 3493: AMO approved Pastestyle 1.0.0 on 21 Dec 2026 (api v5 status public, current_version 1.0.0, slug pastestyle). Chrome is not filed.
const PASTESTYLE_STORE = { chrome: '', firefox: 'https://addons.mozilla.org/en-US/firefox/addon/pastestyle/' };
const psUrl = (k) => PASTESTYLE_STORE[k] || (TK311_SW[k === 'chrome' ? 'copyCssOnChrome' : 'copyCssOnFirefox'] === true ? '' : `https://skillmerc.invalid/scratch-build-only/${k}`);
export const PASTESTYLE = { chrome: bsOn('copyCssOnChrome', 'SITE_SWITCH_COPY_CSS_ON_CHROME'), firefox: bsOn('copyCssOnFirefox', 'SITE_SWITCH_COPY_CSS_ON_FIREFOX'), pro: bsOn('copyCssProOnSale', 'SITE_SWITCH_COPY_CSS_PRO_ON_SALE'), filed: bsOn('copyCssFiled', 'SITE_SWITCH_COPY_CSS_FILED'), url: psUrl };
export const PASTESTYLE_PRO_WAIT = () => (PASTESTYLE.chrome || PASTESTYLE.firefox) ? 'Pro is sold inside Pastestyle: open its options page and press Get Pro.' : PASTESTYLE.filed ? 'Pro goes on sale with the store listing.' : 'Pro is not on sale yet.';
{ const c = PASTESTYLE.chrome, f = PASTESTYLE.firefox, filed = PASTESTYLE.filed;
  const waitStore = !c && !f ? (filed ? 'Pastestyle is in review for Firefox Add-ons and not in the Chrome Web Store yet. This page gets its install buttons the day each store lists it.'
      : 'Pastestyle is not in the Chrome Web Store or Firefox Add-ons yet. This page gets its install buttons the day each store lists it.')
    // Task 3493 (REVIEW-3428 SHOULD 7): copyCssFiled is the AMO filing only (Chrome is full and not filed), so with Firefox listed the Chrome line never says "in review".
    : !c ? 'Pastestyle is not in the Chrome Web Store yet. This page gets its Chrome button the day that store lists it.'
    : !f ? (filed ? 'Pastestyle is in review for Firefox Add-ons.' : 'Pastestyle is not in Firefox Add-ons yet.') + ' This page gets its Firefox button the day that store lists it.' : '';
  HUBS['copy-css'] = { cat: 'more', name: 'Pastestyle', hero: true, crumb: 'Pastestyle', whole: true,
    tag: 'Point at it. <em>Paste its CSS.</em>', dcls: 'd2',
    tale: 'Point at a button, a card or a heading on any website and click. Get the CSS that makes it look that way, with the browser\'s defaults taken out.',
    who: 'For front-end developers and designers.',
    say: 'Everything happens in your browser. Made by SKILLMERC.',
    facts: ['Free CSS copy, unlimited', '*Pro USD 29 once'],
    cta: [c ? ['Add to Chrome, free', PASTESTYLE.url('chrome'), 'up'] : null, f ? ['Add to Firefox, free', PASTESTYLE.url('firefox'), 'up'] : null, ['How it works', '#how', 'dn']].filter(Boolean),
    wait: [waitStore, PASTESTYLE.pro ? '' : PASTESTYLE_PRO_WAIT()].filter(Boolean).join(' '),
    hubPromo: 'Copy the CSS of any part of a web page, with the browser defaults taken out. Pro adds Tailwind classes and HTML plus CSS for a whole section.',
    dockSub: 'Copy CSS from any website',
    img: { src: '/copy-css/2-css-tab.jpg', w: 1280, h: 800, alt: 'Pastestyle on a pricing page: the Book a demo button is outlined and picked, and the panel\'s CSS tab shows its CSS with the browser\'s defaults taken out, then the text styles it inherits, and a Copy CSS button.', cap: 'A button picked, its clean CSS ready to copy (free).' },
    shotsLine: 'The real Pastestyle panel, on a pricing page we made for these pictures. Click one to enlarge.' };
  if (!c && !f) HUBS['copy-css'].noOffer = true;
  if (c && f) HUBS['copy-css'].hubAlt = ['Add to Firefox, free', PASTESTYLE.url('firefox')]; }
function docPage(rel, title, desc, body) {
  const url = BASE + '/' + rel.replace(/index\.html$/, '');
  const segs = rel.replace(/\/?index\.html$/, '').split('/').filter(Boolean);
  const hub0 = HUBS[segs[0]] || (['help', 'redeem'].includes(segs[1]) && HELP_HUBS[segs[0]]) || { cat: 'more', name: 'SKILLMERC' };
  const hub = TK30_ON && segs[0] === 'threadkeep' && segs.length === 1 ? { ...hub0, ...TK30_HUB } : hub0; const cat = CATS[hub.cat];
  const isHub = segs.length === 1 && hub.hero; const isGuide = segs[1] === 'help' && segs.length > 2;
  // Product mark (task 2537, files from brand/marks/): on the Rowrecipe and Form D main pages and on each Apify actor page.
  const pmFile = segs.length === 1 ? PMARK[segs[0]] : segs[0] === 'apify' && segs.length === 2 ? (segs[1] === 'sec-form-d-funding-leads' ? 'form-d.svg' : 'data-tools.svg') : segs[0] === 'privacy' && segs.length === 2 ? PMARK_PRIV[segs[1]] || null : null;
  const pm = (s) => pmFile ? `<img class="pmark" src="/assets/store/${pmFile}" alt="" width="${s}" height="${s}" decoding="async">` : '';
  let rest = nod(body); let h1;
  // Store look v3 (task 2436): /store/ brings its own hero, so its body fills <main> whole (no band, no prose column). The
  // search palette and the breadcrumb keep the name "The SKILLMERC store.".
  const storeV2 = segs[0] === 'store' && segs.length === 1;
  const m = storeV2 ? null : rest.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (storeV2) h1 = 'The SKILLMERC store.'; else if (m) { h1 = m[1]; rest = rest.replace(m[0], ''); } else h1 = esc(title);
  if (segs[0] === 'list-table-scraper' && segs.length === 1) rest = rest.replace('<div style="position:relative;padding-bottom:56.25%', '<div id="demo" style="position:relative;padding-bottom:56.25%');
  rest = tidy(rest, isHub);
  if (isHub) rest = fold(rest);
  registry.push({ rel, segs, h1: strip(h1), url: '/' + rel.replace(/index\.html$/, '') });
  const crumbs = [['Home', '/']];
  if (hub.cat !== 'more') crumbs.push([cat.label, cat.a]);
  if (segs.length > 1 && !['privacy', 'affiliates'].includes(segs[0])) crumbs.push([hub.name, hub.link || `/${segs[0]}/`]);
  if (isGuide) crumbs.push(['Guide', '/guides/']);
  const here = isHub && hub.crumb ? hub.crumb : strip(h1); crumbs.push([here.length > 54 ? here.slice(0, 52).replace(/\s+\S*$/, '') + '...' : here, null]);
  const crumbHtml = `<ol class="crumbs">${crumbs.map(([t, h]) => `<li>${h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join('')}</ol>`;
  const sc = isHub && SCHEMA[segs[0]] ? SCHEMA[segs[0]] : null;
  const app = sc ? ld({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: sc.name, applicationCategory: sc.cat, operatingSystem: sc.os, url, sameAs: sc.same || sc.url, description: nod(desc), publisher: { '@type': 'Organization', name: 'SKILLMERC', url: BASE + '/' }, offers: sc.offers.map(([n, p]) => ({ '@type': 'Offer', name: n, price: String(p), priceCurrency: 'USD' })) }) : '';
  const bl = ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([t, h], i) => ({ '@type': 'ListItem', position: i + 1, name: nod(t), item: h ? BASE + h : url })) });
  if (storeV2) return `${head({ title, desc, url, extra: bl + app })}<body class="doc-page">${bfcmBar(rel)}${navHtml('store')}<main id="main" class="store3">${rest}</main>${footHtml()}${scripts()}</body></html>`;
  const wide = segs[0] === 'form-d' || segs[0] === 'guides' || segs[0] === 'store';
  const words = strip(rest).split(' ').length;
  const meta = isGuide ? [`${Math.max(2, Math.round(words / 220))} min read`, hub.name] : segs[0] === 'apify' ? ['Runs on Apify', 'Pay per result'] : [];
  let band;
  const extra = isHub && showroom ? showroom.productExtras(rel,hub) : {};
  if (isHub) {
    band = `<header class="band hub" style="--vend:${extra.accent || '#ffbb98'}"><div class="wrap">${crumbHtml}<div class="hub-grid${hub.cta.length > 2 ? ' cta3' : ''}${hub.gcls ? ' ' + hub.gcls : ''}"><div class="ex-tx">${pmFile ? `<div class="pid">${pm(40)}<h1>${h1}</h1></div>` : `<h1>${h1}</h1>`}<p class="display${hub.dcls ? ' ' + hub.dcls : ''}">${hub.tag}</p>${hub.tale ? `<p class="tale">${esc(hub.tale)}</p>` : ''}<p class="say">${hub.who ? `<span id="who">${esc(hub.who)}</span> ` : ''}${esc(hub.say)}</p>${facts(hub.facts)}${hub.cta.length ? `<div class="row-ctas">${hub.cta.map((c, i) => i > 1 ? tcta(c) : btn(c, i ? 'btn-line' : '')).join('')}</div>` : ''}${hub.wait ? `<p class="say" style="margin-top:16px">${esc(hub.wait)}</p>` : ''}${extra.links || ''}</div>${extra.demo || (hub.img ? `<figure class="ex-shot" style="margin:0;align-self:center;min-width:0"><img src="${hub.img.src}" alt="${esc(hub.img.alt)}" width="${hub.img.w}" height="${hub.img.h}" decoding="async" style="display:block;width:100%;height:auto;border-radius:12px;border:1px solid rgba(255,255,255,.16)"><figcaption style="font-size:.85em;opacity:.75;margin-top:8px">${esc(hub.img.cap)}</figcaption></figure>` : orbFig(hub.doc, hub.docNo ? { no: hub.docNo } : undefined))}</div></div></header>`;
  } else {
    band = `<header class="band"><div class="wrap">${crumbHtml}${pm(48)}<h1>${h1}</h1>${meta.length ? `<div class="meta">${meta.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}</div></header>`;
  }
  // The tool for this page: a card beside the text on wide screens, a dock along the bottom on small ones.
  // noOffer (only Blurstay, while no store lists it): its one header link goes down the page, so no side card or dock repeats it.
  const offer = isHub ? (hub.cta[0] && !hub.noOffer ? [hub.say, hub.cta[0][0], hub.cta[0][1]] : null) : (hub.promo || null);
  const ext = offer && /^https?:/.test(offer[2]);
  const promo = offer ? `<a class="promo" href="${offer[2]}"${ext ? ' rel="noopener"' : ''}><span class="ph">${isHub ? 'This tool' : 'The tool for this job'}</span><span class="pb"><b>${esc(hub.name)}</b><p>${esc(isHub ? (hub.hubPromo || (hub.promo ? hub.promo[0] : hub.say)) : offer[0])}</p></span><span class="go">${esc(offer[1])} ${ext ? ARROW_UP : ARROW}</span></a>` : '';
  const alt = !offer ? null : (isHub && hub.hubAlt) || hub.alt || null;
  const short = s => s.replace(/^Add to /, '').replace(/, free$/, '');
  const promoAlt = alt ? `<a class="promo-alt" href="${alt[1]}" rel="noopener">${esc(alt[0])} ${ARROW_UP}</a>` : '';
  // Task 3046: no dock on deal-code redeem pages. At 320 px it cut the name and covered the steps under the key (REVIEW-3029 Shots).
  const dock = !offer || rel.endsWith('/redeem/index.html') ? '' : alt ? `<div class="dock dock2" data-dock><b>${esc(hub.name)}${hub.dockSub ? `<small style="display:block;font-size:12px;font-weight:450;opacity:.7;margin-top:3px">${esc(hub.dockSub)}</small>` : ''}</b><a href="${offer[2]}" rel="noopener" aria-label="${esc(offer[1])}"><span>${esc(short(offer[1]))} ${ARROW_UP}</span></a><a href="${alt[1]}" rel="noopener" aria-label="${esc(alt[0])}"><span>${esc(short(alt[0]))} ${ARROW_UP}</span></a></div>` : `<a class="dock" href="${offer[2]}"${ext ? ' rel="noopener"' : ''} data-dock><b>${esc(hub.name)}</b><span>${esc(offer[1])} ${ext ? ARROW_UP : ARROW}</span></a>`;
  const shots = isHub ? (segs[0] === 'threadkeep' && TK311_ON ? tk311Gallery() : (SHOTS[segs[0]] || []).map(s => s.capWait && !PDF_ON_CHROME ? { ...s, cap: s.capWait } : s)) : [];
  const gallery = shots.length ? `<section class="shots"><div class="wrap"><div class="shots-head"><h2 class="hx">See it working.</h2><span class="typed">${hub.shotsLine || `${shots.length} real screenshots. Click one to enlarge.`}</span></div><div class="${hub.whole ? 'shot-grid' : 'strip'}">${shots.map((s, i) => `<figure class="shot"${hub.whole && i === 0 ? ' style="grid-column:1/-1;justify-self:center;width:min(100%,760px)"' : ''}><a href="${shotSrc(s)}" data-zoom aria-label="Enlarge screenshot ${i + 1}${s.cap ? ': ' + esc(s.cap) : ''}"${hub.whole ? ' style="display:block;cursor:zoom-in;border-radius:10px;overflow:hidden"' : ''}><img src="${shotSrc(s)}" alt="${esc(s.alt || s.cap || hub.name)}"${s.w ? ` width="${s.w}" height="${s.h}"` : ''}${hub.whole ? ' style="display:block"' : s.pos ? ` style="object-position:${esc(s.pos)}"` : ''} loading="lazy" decoding="async"></a>${s.cap ? `<figcaption><b>${String(i + 1).padStart(2, '0')}</b>${esc(s.cap)}</figcaption>` : ''}</figure>`).join('')}</div></div></section>` : '';
  const pick = CARDS.filter(c => c.k !== segs[0]).slice(0, 3);
  const crewLine = '';
  const more = `<section class="more"><div class="wrap">${crewLine}<div class="more-head"><h2 class="hx">More from SKILLMERC.</h2><a class="tlink" href="/#kit">All tools ${ARROW}</a></div><div class="tcards">${pick.map(tcard).join('')}</div></div></section>`;
  return `${head({ title, desc, url, extra: bl + app, og: segs.length === 1 ? (POG[segs[0]] || '') : '', icon: segs.length === 1 ? (segs[0] === 'threadkeep' && TK311.on ? '/assets/store/threadkeep-311.png' : PICON[segs[0]] || '') : '' })}<body class="doc-page">${bfcmBar(rel)}${navHtml(segs[0] === 'store' ? 'store' : segs[0] === 'guides' || isGuide ? 'guides' : '')}<main id="main">${band}${showroom ? showroom.guideLead(rel) : ''}${extra.below ? `<div class="wrap v-below">${extra.below}</div>` : ''}${gallery}<div class="wrap doc-grid${wide ? ' wide' : ''}"><article class="prose"${wide ? '' : ' data-toc'}>${rest}</article>${wide ? '' : `<aside class="side">${promo}${promoAlt}</aside>`}</div>${segs[0] === 'store' ? '' : more}</main>${footHtml()}${dock}${scripts()}</body></html>`;
}

// ---------- homepage ----------
const money = n => n == null ? '' : n >= 1e9 ? '$' + (n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? '$' + (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M' : n >= 1e3 ? '$' + Math.round(n / 1e3) + 'K' : '$' + n;
const longDate = day => new Date(day + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const shortDate = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Johannesburg' });
const jtab = (j, on) => `<button type="button" role="tab" id="jt-${j.id}" aria-controls="${j.id}" aria-selected="${on}"${on ? '' : ' tabindex="-1"'}>${j.label}</button>`;
// One job: an orb with its small screen, the story in two short paragraphs, the facts and the way in. Only one shows at a time.
const job = ({ id, n, label, plat, h2, tale, say, fx, ctas, also = '', doc, on = false, extra = '' }) => `<section class="exhibit jpanel${on ? ' on' : ''}" id="${id}" role="tabpanel" aria-labelledby="jt-${id}">${doc}<div class="ex-tx"><p class="for">${plat}</p><h3 class="hx">${h2}</h3><p class="tale">${tale}</p><p class="fline">${fx.map(f => f.startsWith('*') ? `<b>${esc(f.slice(1))}</b>` : `<span>${esc(f)}</span>`).join('<i aria-hidden="true">&middot;</i>')}</p><div class="row-ctas">${ctas.map((c, k) => k ? `<a class="tlink" href="${c[1]}"${c[3] ? ` aria-label="${esc(c[3])}"` : ''}>${esc(c[0])} ${ARROW}</a>` : btn(c, '')).join('')}</div>${also ? `<p class="also">${also}</p>` : ''}</div>${extra}</section>`;

const PICK = {
  q: 'Where do you sell?', a: [
    ['WooCommerce', { q: 'What eats your time?', a: [
      ['Shipping', 'ship'], ['Taking payments', 'pay'],
      ['Bookkeeping', { q: 'Which accounting app?', a: [['Sage Accounting', 'sage'], ['FreeAgent', 'fa']] }]] }],
    ['Shopify', { q: 'What eats your time?', a: [
      ['Bookkeeping', { q: 'Which accounting app?', a: [['FreeAgent', 'll'], ['Sage Accounting', 'shsage']] }],
      ['Copying data off websites', 'lts']] }],
    ["I don't run a store", { q: 'What do you need?', a: [
      ['Tables and lists from websites', 'lts'], ['Company and funding data', 'data'], ['Saving DeepSeek chats', 'tk']] }]] };
const PICKS = {
  ship: ['Shipping for WooCommerce', 'Live The Courier Guy and Fastway rates, Pudo lockers and PAXI points at checkout. Pro books The Courier Guy and downloads the label PDF.', 'Get it free', WP('skillmerc-shipping-courier-guy-pudo-paxi'), '/sa-shipping-woocommerce/'],
  pay: ['PayFast for WooCommerce', 'Card, instant EFT, SnapScan and Mobicred. Each payment is checked, then the order marks itself paid.', 'Get it free', WP('skillmerc-payment-gateway-for-payfast'), '/payfast-woocommerce/'],
  sage: ['WooCommerce to Sage Accounting', 'Every paid order becomes a customer, a VAT invoice and a payment in Sage. Free.', 'Get it free', WP('skillmerc-sync-for-sage-accounting'), '/sage-accounting-woocommerce/'],
  fa: ['WooCommerce to FreeAgent', 'Every paid order becomes a contact, a VAT invoice and a payment in FreeAgent. Free.', 'Get it free', WP('skillmerc-sync-for-freeagent'), '/freeagent-woocommerce/'],
  ll: ['Ledgerline for Shopify', 'Paid Shopify orders into FreeAgent as VAT invoices, marked paid. In review at Shopify: get one email at launch.', 'Get the launch email', '/shopify-freeagent/#notify', '/shopify-freeagent/'],
  shsage: ['Shopify to Sage Accounting', 'Your options for getting Shopify sales into Sage today, and what Ledgerline for Sage UK will do.', 'Read the options', '/shopify-sage-accounting/', ''],
  lts: ['List & Table Scraper', 'One click turns any table or list on a web page into Excel, CSV or JSON. Free to use, in Chrome and Firefox.', 'Add to Chrome, free', 'https://chromewebstore.google.com/detail/list-table-scraper-table/jikilncomjfjaphhffkghehnackohggf', '/list-table-scraper/'],
  data: ['Data tools on Apify', 'Company filings, funding rounds and listings, straight into a spreadsheet. Pay per row.', 'Browse on Apify', 'https://apify.com/skillmerc', '/#data'],
  tk: ['Threadkeep', 'Save, search and export your AI chats as Markdown, text, JSON, PDF or Word. Free on Chrome and Firefox.', 'Add to Chrome, free', 'https://chromewebstore.google.com/detail/threadkeep-ai-chat-export/ljgbggaigllccpkekifimabljmneaiec', '/threadkeep/'],
};
// In the in-tray: built and tested, waiting on a store's review. Update as reviews land.
const LAB = [
  ['/shopify-freeagent/', 'Ledgerline', 'Paid Shopify orders into FreeAgent, with VAT. From USD 9 a month, planned.', 'In review', 'Shopify'],
];
// Task 3148: Blurstay joins "Next up" only with switches.json blurstayNextUp (from filing until a store lists it).
if (BLURSTAY.nextUp) LAB.push(['/blurstay/', 'Blurstay', 'Blur private details on a web page before you share your screen. Free on 1 site, Pro USD 19 once.', 'In review', 'Chrome, Firefox']);
// How the company is organised (theme v11 "operations", 21 Nov 2026). Keep the focus on the operational setup, not on the
// owner. Credit rule (22 Nov 2026): no "AI agents" in public copy; eight departments, one task queue, shared controls.
// desks = the Board roles behind each department (board/web/play.js WORKERS). Internal mapping only: no counts are published.
// Each department card shows an abstract mark drawn in code (23 Nov 2026, task 1162): line, glyph and amber accent on a dark tile,
// one family, no people and no faces (the earlier pictures showed the same man at every desk and could read as staff).
// Decorative: aria-hidden, the department name beside it carries the meaning. Styles: ".d-art" in static/assets/site.css.
const dialTicks = () => Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, r1 = i % 6 ? 36 : 33, r2 = 40, c = Math.cos(a), s = Math.sin(a); return `M${(60 + r1 * c).toFixed(1)} ${(54 + r1 * s).toFixed(1)}L${(60 + r2 * c).toFixed(1)} ${(54 + r2 * s).toFixed(1)}`; }).join('');
const DEPT_ART = {
  // a fan of possible routes, one chosen and carried through
  direction: '<path class="k0" d="M28 88C50 82 72 78 96 76M28 88C40 70 54 58 70 50M28 88C32 68 34 48 32 26"/><path class="k2" d="M28 88C48 68 66 46 90 28"/><path class="k2" d="M77 27L90 28L88 41"/><circle class="f1" cx="28" cy="88" r="3"/><circle class="k1" cx="96" cy="76" r="2"/><circle class="k1" cx="70" cy="50" r="2"/><circle class="k1" cx="32" cy="26" r="2"/>',
  // rings of a scan, one signal found
  research: '<circle class="k0" cx="56" cy="56" r="14"/><circle class="k0" cx="56" cy="56" r="28"/><circle class="k0" cx="56" cy="56" r="42"/><path class="k1" d="M56 56L83 30"/><circle class="k1" cx="34" cy="70" r="1.6"/><circle class="k1" cx="40" cy="34" r="1.6"/><circle class="k1" cx="74" cy="76" r="1.6"/><circle class="k1" cx="24" cy="50" r="1.6"/><circle class="k2" cx="83" cy="30" r="7"/><circle class="f2" cx="83" cy="30" r="3"/>',
  // layers stacked into one build
  engineering: '<path class="k0" d="M32 72V40M88 72V40M60 86V54"/><path class="k0" d="M60 58L88 72L60 86L32 72Z"/><path class="k1" d="M60 42L88 56L60 70L32 56Z"/><path class="k2" d="M60 26L88 40L60 54L32 40Z"/>',
  // a checklist, every line passed
  quality: '<path class="k0" d="M28 26H40V38H28ZM28 46H40V58H28ZM28 66H40V78H28Z"/><path class="k0" d="M50 32H92M50 52H86M50 72H90"/><path class="k1" d="M50 32H76M50 52H70M50 72H80"/><path class="k2" d="M30 32L34 36L42 25M30 52L34 56L42 45M30 72L34 76L42 65"/>',
  // two messages, one answered
  support: '<path class="k1" d="M24 30H66Q70 30 70 34V56Q70 60 66 60H40L30 69V60H24Q20 60 20 56V34Q20 30 24 30Z"/><path class="k2" d="M54 48H96Q100 48 100 52V74Q100 78 96 78H90V87L80 78H54Q50 78 50 74V52Q50 48 54 48Z"/><circle class="f2" cx="65" cy="63" r="2.6"/><circle class="f2" cx="75" cy="63" r="2.6"/><circle class="f2" cx="85" cy="63" r="2.6"/>',
  // steps that rise, with the line they make
  growth: '<path class="k0" d="M22 88H98"/><path class="k0" d="M30 88V72M44 88V64M58 88V58M72 88V44M86 88V32"/><path class="k2" d="M30 72L44 64L58 58L72 44L86 32"/><path class="k2" d="M76 31L86 32L85 42"/><circle class="f2" cx="30" cy="72" r="2.4"/><circle class="f2" cx="44" cy="64" r="2.4"/><circle class="f2" cx="58" cy="58" r="2.4"/><circle class="f2" cx="72" cy="44" r="2.4"/>',
  // ledger lines that come to one total
  finance: '<path class="k0" d="M24 26H96M24 40H96M24 54H96M24 68H96"/><path class="k0" d="M24 26V68M78 26V68"/><path class="k1" d="M30 33H54M30 47H48M30 61H58M84 33H92M82 47H92M86 61H92"/><path class="k2" d="M60 76H96M60 81H96"/><path class="k2" d="M74 90H96"/>',
  // a clock face with the scheduled runs swept
  oversight: `<path class="k0" d="${dialTicks()}"/><path class="k2" d="M60 14A40 40 0 1 1 25.4 74"/><path class="k1" d="M60 54L60 32M60 54L72 64"/><circle class="f2" cx="60" cy="14" r="2.6"/><circle class="f2" cx="25.4" cy="74" r="2.6"/><circle class="f1" cx="60" cy="54" r="2.6"/>`,
};
export const deptArt = (k, cls = '') => `<span class="d-art ${cls}"><svg viewBox="0 0 120 108" aria-hidden="true" focusable="false">${DEPT_ART[k] || ''}</svg></span>`;
export const DEPTS = [
  { k: 'direction', name: 'Direction', what: 'Sets priorities and decides what is built, sold, paused or closed.', desks: ['merc'] },
  { k: 'research', name: 'Research', what: 'Finds demand worth serving and brings evidence before anything is built.', desks: ['scout'] },
  { k: 'engineering', name: 'Engineering', what: 'Builds, ships and maintains the products and this website.', desks: ['builder', 'keeper', 'webdev'] },
  { k: 'quality', name: 'Quality', what: 'Reviews releases, store submissions and public claims before they go out.', desks: ['reviewer'] },
  { k: 'support', name: 'Customer support', what: 'Answers customers and store reviewers, every day of the week.', desks: ['frontdesk'] },
  { k: 'growth', name: 'Growth', what: 'Runs store listings, marketplaces and launches.', desks: ['growth'] },
  { k: 'finance', name: 'Finance', what: 'Records every transaction against its source and tracks payouts.', desks: ['bookkeeper'] },
  { k: 'oversight', name: 'Oversight', what: 'Confirms scheduled work ran and audits decisions against the rules.', desks: ['watch', 'auditor'] },
];
export const CONTROLS = [
  ['Spend limits', 'Fixed monthly budgets. Larger spending requires sign-off.'],
  ['Review before release', 'Releases, store submissions and public claims require an independent check.'],
  ['Targets with dates', 'Every new product needs a written target and a date before work starts. Miss it, and the product is frozen or closed.'],
  ['Full audit trail', 'Work, public actions and transactions are logged on the company ledger.'],
  ['Stop switch', 'One switch stops all new work and task claims.'],
];
export const ARROW_R = ARROW;
// NO COMPANY FIGURES ON THE PUBLIC SITE (Kyle, 21 Nov 2026: "we shouldnt show these numbers on the live site ... not sharing
// confidential info"). Never publish revenue, costs, user counts, customer counts, agent run or session counts, targets or budgets.
// The strip and the console below show only what the price list already says and how the company is organised.
export const scoreStrip = ({ nLive = 0, nFree = 0, nReview = 0, nGuides = 0 } = {}) => { const cells = [['Tools live', String(nLive), 'In their stores today'], ['Free to start', String(nFree), 'No card needed'], ['In store review', String(nReview), 'Coming next'], HOME12 ? ['Guides', String(nGuides), 'Fixes for real problems'] : ['Departments', String(DEPTS.length), 'One task queue']];
  return `<div class="score score-4"><div class="wrap"><dl class="score-grid">${cells.map(([l, v, s]) => `<div><dt>${l}</dt><dd>${v}</dd><dd class="s">${esc(s)}</dd></div>`).join('')}</dl></div></div>`; };
// The operations panel: the eight departments and what each one covers, drawn as a console. No counts.
const OPS_TAG = { direction: 'Priorities', research: 'Demand', engineering: 'Build and maintain', quality: 'Review', support: 'Every day', growth: 'Listings', finance: 'Ledger', oversight: 'Audit' };
export const opsPanel = ({ id = 'ops', cls = '' } = {}) => `<figure class="ops ${cls}" aria-labelledby="${id}-h"><figcaption class="ops-top"><span id="${id}-h">Operations</span><span class="ops-live"><i></i>Running</span></figcaption><ol class="ops-rows ops-plain">${DEPTS.map(d => `<li><i class="ops-dot" aria-hidden="true"></i><span class="ops-n">${esc(d.name)}</span><span class="ops-t">${esc(OPS_TAG[d.k] || '')}</span></li>`).join('')}</ol><p class="ops-ft">Eight departments, one task queue</p></figure>`;

// Task 2259: one list of guides for the homepage count and /guides/, so the two numbers always agree.
// Task 3139: Pagewend is not on the homepage, the store page or the footer yet, so its first-steps page is held off /guides/
// and the homepage guide count (Folderstamp's and Tagsheet's are listed there). Take 'pagewend' out of this list the day HQ puts Pagewend on the site.
const GUIDES_HELD = [];
const allGuides = () => registry.filter(r => r.segs[1] === 'help' && r.segs.length > 2 && !GUIDES_HELD.includes(r.segs[0]));

export function homeBody({ actors = [], priceLine = () => '', fdDays = [] } = {}) {
  const day = fdDays.find(d => d.rows && d.rows.some(r => !r.pooled && r.sold));
  const guides = allGuides();
  const per1k = actors.map(a => (String(priceLine(a)).match(/USD ([\d.]+) per 1,000/) || [])[1]).filter(Boolean).sort((x, y) => x - y);
  const minPrice = per1k.length ? per1k[0] : null;
  const ops = day ? day.rows.filter(r => !r.pooled && r.sold).sort((a, b) => (b.sold || 0) - (a.sold || 0)) : [];
  const dataOpts = { rows: ops.slice(0, 4).map(r => [r.name.length > 20 ? r.name.slice(0, 19).replace(/[\s,.]+$/, '') : r.name, money(r.sold)]), date: day ? new Date(day.day + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }) : '' };
  if (showroom) return showroom.home(guides, SCREEN.data(dataOpts), LAB);
  // hero orbs: [screen, size, x%, y%, z, parallax depth, link, name, mobile size, mobile x%, mobile y%, opts]
  const O = [
    ['pay', 'clamp(150px,15vw,228px)', 57, 40, 2, .6, '#payments', 'Payments', '34vw', 2, 2],
    ['ship', 'clamp(200px,21.5vw,330px)', 76, 13, 4, 1.4, '#shipping', 'Courier shipping', '50vw', 38, 0],
    ['books', 'clamp(170px,18vw,276px)', 55, 64, 4, 1.1, '#books', 'Bookkeeping', '42vw', 6, 46],
    ['tables', 'clamp(150px,15.5vw,236px)', 80, 52, 2, 1.8, '#tables', 'Web tables into Excel', '36vw', 56, 54],
    ['data', 'clamp(130px,12.5vw,190px)', 73, 73, 5, .9, '#data', 'Public data', '0px', 0, 0, dataOpts],
    ['chat', 'clamp(118px,11vw,168px)', 87.5, 77, 3, 1.2, '#chats', 'AI chats', '0px', 0, 0],
  ];
  const dlist = `<div class="ledger" data-rv><div class="ledger-head"><h3><img class="pmark" src="/assets/store/data-tools.svg" alt="" width="36" height="36" loading="lazy" decoding="async">Data tools</h3><p>Run on Apify. Pay per result. <a href="https://apify.com/skillmerc">See them all on Apify</a>.</p></div><div class="dlist">${actors.map(a => `<a href="/apify/${a.name}/" title="${esc(a.title.split(' - ')[0])}"><b>${esc(a.title.split(' - ')[0])}</b><span>${esc((String(priceLine(a)).match(/USD [\d.]+ per 1,000/) || ['Apify'])[0])}</span></a>`).join('')}</div></div>`;
  const pickG = ['payfast-order-still-pending', 'courier-guy-no-shipping-method', 'wikipedia-table-to-excel', 'freeagent-shopify-integration-discontinued', 'pudo-woocommerce', 'importhtml-not-working'];
  const glinks = pickG.map(s => guides.find(g => g.segs[2] === s)).filter(Boolean).concat(guides).filter((g, i, a) => a.indexOf(g) === i).slice(0, 6);
  const groupName = (seg) => (GUIDE_GROUPS.find(g => g[0] === seg) || [, 'Guide'])[1];
  const plist = PLIST({ nData: actors.length, minPrice });
  const allRows = plist.flatMap(g => g[2]); const nLive = allRows.filter(r => r[4] === 'live').length; const nReview = allRows.filter(r => r[4] === 'review').length; const nFree = allRows.filter(r => /<b>Free/.test(r[3])).length;

  // The hero list: the boring verb is struck out, the handled one stands. Each row opens its job below and lights its orb.
  const STRUCK = [
    ['#shipping', 'Courier rates', 'guessed', 'quoted', 'WooCommerce'],
    ['#payments', 'Payments', 'chased', 'confirmed', 'WooCommerce'],
    ['#books', 'Invoices', 'retyped', 'filed', 'Sage, FreeAgent'],
    ['#tables', 'Web tables', 'copied', 'exported', 'Chrome, Firefox'],
    ['#chats', 'AI chats', 'lost', 'saved', 'Chrome, Firefox'],
    ['#data', 'Public data', 'dug up', 'delivered', 'Apify'],
  ];
  const JOBS = [
    { id: 'shipping', n: '01', label: 'Courier rates', plat: 'WooCommerce', h2: 'Real courier prices. Zero copy&#8209;paste.',
  tale: 'A flat rate is a guess. Guess high and the shopper leaves. Guess low and you pay the difference. This plugin asks the courier, while the shopper is still at checkout.',
  say: 'Live The Courier Guy and Fastway rates, a Pudo locker picker and a PAXI point picker. Pro books The Courier Guy and downloads the label PDF from the order.',
  fx: ['Free plugin', '*Pro USD 49 a year', 'South Africa'], ctas: [['Get it free', WP('skillmerc-shipping-courier-guy-pudo-paxi'), 'up', 'Get the shipping plugin free on WordPress.org'], ['How it works', '/sa-shipping-woocommerce/', '', 'How the shipping plugin works']], doc: orbFig('label') },
    { id: 'payments', n: '02', label: 'Payments', plat: 'WooCommerce', h2: 'Get paid. The order updates itself.',
  tale: 'The shopper paid. PayFast has the money. The order still says Pending, so nobody packs the box. This gateway checks each payment notice, then moves the order on by itself.',
  say: 'Card, instant EFT, SnapScan and Mobicred through PayFast. Every payment notice is checked before the order is marked paid.',
  fx: ['Free plugin', '*Pro USD 49 a year', 'Signed ITN checks'], ctas: [['Get it free', WP('skillmerc-payment-gateway-for-payfast'), 'up', 'Get the PayFast gateway free on WordPress.org'], ['PayFast fixes', '/payfast-woocommerce/help/', '']], doc: orbFig('slip') },
    { id: 'books', n: '03', label: 'Invoices', plat: 'Sage &middot; FreeAgent', h2: 'Every sale, already in the books.',
  tale: 'Month end. Orders in one window, your accounts in the other, and an afternoon of typing between them. These plugins do the typing the moment an order is paid.',
  say: 'Paid orders become invoices with the right VAT, plus the payment, in Sage or FreeAgent. No retyping at month end.',
  fx: ['Free for WooCommerce', 'Sage Accounting', 'FreeAgent'], ctas: [['Sage plugin', '/sage-accounting-woocommerce/', ''], ['FreeAgent plugin', '/freeagent-woocommerce/', '']],
  also: 'On Shopify? FreeAgent switched off its own Shopify link in 2025. <a href="/shopify-freeagent/">Ledgerline</a> is coming to fill it.', doc: orbFig('inv') },
    { id: 'tables', n: '04', label: 'Web tables', plat: 'Chrome &middot; Firefox', h2: 'Web tables and lists. Into Excel.',
  tale: 'You need that table, or that page of product cards, in Excel. You select it, copy it, paste it, and get one long column of soup. This add-on finds the rows and puts each field in its own column.',
  say: 'List &amp; Table Scraper follows the Next button and exports CSV, Excel or JSON. Scraped data stays in your browser.',
  fx: ['Free, no account', '*Pro up to 500 pages', 'From USD 4 a month'], ctas: [['Add to Chrome, free', 'https://chromewebstore.google.com/detail/list-table-scraper-table/jikilncomjfjaphhffkghehnackohggf', 'up'], ['Add to Firefox, free', AMO('list-table-scraper'), ''], ['Watch the demo', '/list-table-scraper/#demo', '']],
  also: 'Long lists in one go: Pro reads up to 500 pages per run and remembers each site you set up. USD 4 a month, USD 29 a year or USD 49 once, for up to 3 browsers, with a refund within 60 days, no questions asked. <a href="https://checkout.freemius.com/app/43817/plan/77163/licenses/3/?billing_cycle=monthly&amp;multisite_discount=0&amp;disable_licenses_selector=true">Get Pro</a>', doc: orbFig('print') },
    { id: 'chats', n: '05', label: 'AI chats', plat: 'Chrome &middot; Firefox', h2: 'AI chats, saved properly.',
  tale: HUBS.threadkeep.tale,
  say: HUBS.threadkeep.say,
  fx: ['Free', '*Pro from USD 4.99 a month', 'Stays in your browser'], ctas: [['Add to Chrome, free', 'https://chromewebstore.google.com/detail/threadkeep-ai-chat-export/ljgbggaigllccpkekifimabljmneaiec', 'up'], ['Add to Firefox, free', AMO('threadkeep-deepseek'), ''], ['How it works', '/threadkeep/', '', 'How Threadkeep works']], doc: orbFig('chat') },
    { id: 'data', n: '06', label: 'Public data', plat: 'Apify', h2: 'Public data, by the row.',
  tale: 'Public records are free. Getting them into a spreadsheet is the part that eats the afternoon. These tools run on Apify, and you pay only for the rows you get.',
  say: 'Company filings, funding rounds, transcripts and car listings, pulled straight into a spreadsheet.',
  fx: ['Data tools on Apify', minPrice != null ? `From USD ${minPrice} per 1,000 rows` : 'Pay per result', 'Nothing to install'], ctas: [['Browse on Apify', 'https://apify.com/skillmerc', 'up'], ['Who raised money this week', '/form-d/', '']],
  doc: orbFig('card', dataOpts) },
  ];
  JOBS[JOBS.length - 1].extra = `<div class="jx">${dlist}</div>`.replace(/ data-rv/g, '');
  if (HOME12) {
    const ORDER = ['chats', 'tables', 'shipping', 'payments', 'books', 'data'];
    const J = ORDER.map(id => JOBS.find(j => j.id === id));
    const S = ORDER.map(id => STRUCK.find(r => r[0] === '#' + id));
    const P = ['Browser', 'Web app', 'WooCommerce', 'Jira and Confluence', 'Shopify', 'Public data'].map(g => plist.find(x => x[0] === g)).filter(Boolean);
    return home12({ nLive, nFree, nReview, guides, glinks, P, J, S });
  }
  return `<section class="tscreen" aria-labelledby="hero-h"><div class="hero-bg" aria-hidden="true"></div><div class="wrap hero-grid">
<div class="hero-tx">
<p class="eyebrow">SKILLMERC (Pty) Ltd &middot; South Africa</p>
<h1 id="hero-h"><span class="ln">The boring parts,</span> <span class="ln hot">handled.</span></h1>
<p class="hero-sub">Tools for online stores, bookkeeping and data. Made by SKILLMERC.</p>
<div class="row-ctas">${btn([`See the ${nLive} tools`, '#tools', 'dn'], '')}${btn(['How we operate', '/operations/', ''], 'btn-line')}</div>
</div>
${opsPanel({ id: 'ops-hero', cls: 'ops-hero' })}
</div>${scoreStrip({ nLive, nFree, nReview })}</section>

<section class="sec" id="tools"><div class="wrap">
<div class="sh"><h2 class="hx">What we handle.</h2><span class="tag">One tool, one boring job</span></div>
<p class="fact"><i></i><span><b>${nLive} tools live.</b> ${nFree} cost nothing. ${nReview} more in review.</span></p>
<ul class="struck" data-struck>${STRUCK.map(([h, noun, was, now, where], i) => `<li><a href="${h}" style="--n:${i}" aria-label="${esc(noun)}: ${esc(now)}, not ${esc(was)}. For ${esc(where)}."><span class="sn">${esc(noun)}</span> <span class="sv"><del>${esc(was)}</del> <ins>${esc(now)}.</ins></span> <span class="sm">${esc(where)}</span>${ARROW}</a></li>`).join('')}</ul>
</div></section>

<section class="sec" id="jobs"><div class="wrap"><h2 class="vh">What the tools do</h2>
<div class="jobs" data-jobs><div class="jtabs" role="tablist" aria-label="The jobs">${JOBS.map((j, i) => jtab(j, i === 0)).join('')}</div>
${JOBS.map((j, i) => job({ ...j, on: i === 0 })).join('\n')}
</div>
<p class="eg">The figures inside the glass are examples.</p>
<noscript><style>.jtabs{display:none}.jpanel{display:grid!important;margin-top:30px;padding-top:30px;border-top:1px solid var(--line)}</style></noscript>
</div></section>

<section class="sec" id="kit"><div class="wrap">
<div class="sec-head"><h2 class="hx">The price list.</h2><p>${nLive} tools you can have today.</p></div>
<div class="plist">${plist.map(([g, sub, rows]) => [g, sub, rows.filter(r => r[4] === 'live'), rows.length]).filter(([, , rows]) => rows.length).map(([g, sub, rows, all]) => `<div class="pgroup"><h3>${esc(g)}${rows.length === all ? `<small>${esc(sub)}</small>` : ''}</h3><div>${rows.map(([no, job, tool, price, st, stl, href]) => `<a class="prow" href="${href}"><span class="job">${esc(job)}<small>${esc(tool)}</small></span><span class="pr">${price}</span><span class="go">${ARROW}</span></a>`).join('')}</div></div>`).join('')}</div>

<p class="pnote">Prices in US dollars. Every tool on this list is in its store today.</p>
</div></section>

<section class="sec depts-sec" id="operations"><div class="wrap">
<div class="sh"><h2 class="hx">How the company is organised.</h2></div>
<p class="lede">Eight departments, working from one task queue.</p>
<ol class="lineup">${DEPTS.map((d, i) => `<li><a href="/operations/#${d.k}"><span class="d-pic">${deptArt(d.k)}</span><b>${esc(d.name)}</b></a></li>`).join('')}</ol>
</div></section>

<section class="sec rules-sec" id="controls"><div class="wrap">
<div class="sh"><h2 class="hx">Controls.</h2><a class="tlink" href="/operations/">How we operate ${ARROW}</a></div>
<p class="lede">Written rules decide what may ship, what may be spent and what may be said.</p>
<ol class="rules">${CONTROLS.map(([a, p], i) => `<li><i>${String(i + 1).padStart(2, '0')}</i><b>${esc(a)}</b><p>${esc(p)}</p></li>`).join('')}</ol>
</div></section>

<section class="sec" id="lab"><div class="wrap"><div class="duo">
<div>
<h2 class="hx duo-h">Next up, in store review</h2>
<ul class="mini">${LAB.map(([h, n, p, , who]) => `<li><a href="${h}"><span class="nu"><b>${esc(n)}</b><small>${esc(p)}</small></span><span class="w">${esc(who)}</span></a></li>`).join('')}</ul></div>
<div id="guides">
<h2 class="hx duo-h">Stuck? Read the fix.</h2>
<ul class="mini">${glinks.map(g => `<li><a href="${g.url}"><span class="t1">${esc(g.h1)}</span>${ARROW}</a></li>`).join('')}</ul>
<div class="row-ctas"><a class="tlink" href="/guides/">All ${guides.length} guides ${ARROW}</a></div></div>
</div></div></section>

<section class="contact" id="contact"><div class="wrap">
<div class="ct-grid"><div><h2 class="hx" aria-label="Got a boring job? Hand it over.">Got a boring job? <del>Keep it.</del> Hand it over.</h2>
<p><a class="mail" href="mailto:hello@skillmerc.com">hello@skillmerc.com</a></p>
<p class="say">Questions, bugs, or a tool you wish existed. Every email gets read.</p></div>
<div class="sig"><div><span class="lbl">Company</span><p>SKILLMERC (Pty) Ltd. <a href="/about/">About us</a></p></div><div><span class="lbl">Registration</span><p>${REG}, South Africa</p></div><div><span class="lbl">Sells through</span><p>Chrome Web Store, Firefox Add-ons, WordPress.org, Atlassian Marketplace, Apify, AppSumo</p></div></div></div>
</div></section>`;
}

// Homepage v12 (HOME12). Buyer first: the struck list is the hero's menu, then the jobs, the price list, four promises,
// what is next and the fixes. The company story lives on /operations/. Each promise must stay literally true of every live tool.
const PROMISES = ({ nLive, nFree }) => [
  ['One job each', 'Every tool is built for a single job. Less to learn, less to go wrong.'],
  ['Free to start', `${nFree} of ${nLive} tools are free to start, with no card. Every starting price is on our price list, with no sign-up to see it.`],
  ['Your data stays yours', 'The browser add-ons keep what they read in your browser. None of it is sent to us.'],
  ['Checked before it ships', 'Every release, store listing and claim we write here is reviewed before it goes out, by a reviewer who did not make it.'],
];
function home12({ nLive, nFree, nReview, guides, glinks, P, J, S }) {
  const struckUl = `<ul class="struck" data-struck>${S.map(([h, noun, was, now, where], i) => `<li><a href="${h}" style="--n:${i}" aria-label="${esc(noun)}: ${esc(now)}, not ${esc(was)}. For ${esc(where)}."><span class="sn">${esc(noun)}</span> <span class="sv"><del>${esc(was)}</del> <ins>${esc(now)}.</ins></span> <span class="sm">${esc(where)}</span>${ARROW}</a></li>`).join('')}</ul>`;
  return `<section class="tscreen h12" aria-labelledby="hero-h"><div class="hero-bg" aria-hidden="true"></div><div class="wrap hero-grid">
<div class="hero-tx">
<p class="eyebrow">${nLive} tools &middot; ${nFree} free to start</p>
<h1 id="hero-h"><span class="ln">The boring parts,</span> <span class="ln hot">handled.</span></h1>
<p class="hero-sub">${CATLINE}. Each does one job, properly.</p>
<div class="row-ctas">${btn([`See the ${nLive} tools`, '#kit', 'dn'], '')}${btn(['Our standard', '#standard', 'dn'], 'btn-line')}</div>
</div>
<figure class="ops ops-hero menu12" aria-labelledby="menu-h"><figcaption class="ops-top"><span id="menu-h">What we handle</span><span class="ops-live"><i></i>Live</span></figcaption>${struckUl}</figure>
</div>${scoreStrip({ nLive, nFree, nReview, nGuides: guides.length })}</section>

<section class="sec" id="jobs"><div class="wrap"><h2 class="vh">What the tools do</h2>
<div class="jobs" data-jobs><div class="jtabs" role="tablist" aria-label="The jobs">${J.map((j, i) => jtab(j, i === 0)).join('')}</div>
${J.map((j, i) => job({ ...j, on: i === 0 })).join('\n')}
</div>
<p class="eg">The figures inside the glass are examples.</p>
<noscript><style>.jtabs{display:none}.jpanel{display:grid!important;margin-top:30px;padding-top:30px;border-top:1px solid var(--line)}</style></noscript>
</div></section>

<section class="sec" id="kit"><div class="wrap">
<div class="sec-head"><h2 class="hx">The price list.</h2><p>${nLive} tools you can have today.</p></div>
<div class="plist">${P.map(([g, sub, rows]) => [g, sub, rows.filter(r => r[4] === 'live'), rows.length]).filter(([, , rows]) => rows.length).map(([g, sub, rows, all]) => `<div class="pgroup"><h3>${esc(g)}${rows.length === all ? `<small>${esc(sub)}</small>` : ''}</h3><div>${rows.map(([no, jb, tool, price, st, stl, href]) => `<a class="prow" href="${href}"><span class="job">${esc(jb)}<small>${esc(tool)}</small></span><span class="pr">${price}</span><span class="go">${ARROW}</span></a>`).join('')}</div></div>`).join('')}</div>
<p class="pnote">Prices in US dollars. Every tool on this list is in its store today.</p>
</div></section>

<section class="sec rules-sec" id="standard"><div class="wrap">
<div class="sh"><h2 class="hx">The standard.</h2><a class="tlink" href="/operations/">How the company runs ${ARROW}</a></div>
<p class="lede">Four rules we hold every tool to.</p>
<ol class="rules rules-4">${PROMISES({ nLive, nFree }).map(([a, p], i) => `<li><i>${String(i + 1).padStart(2, '0')}</i><b>${esc(a)}</b><p>${esc(p)}</p></li>`).join('')}</ol>
</div></section>

<section class="sec" id="lab"><div class="wrap"><div class="duo">
<div>
<h2 class="hx duo-h">Next up, in store review</h2>
<ul class="mini">${LAB.map(([h, n, p, , who]) => `<li><a href="${h}"><span class="nu"><b>${esc(n)}</b><small>${esc(p)}</small></span><span class="w">${esc(who)}</span></a></li>`).join('')}</ul></div>
<div id="guides">
<h2 class="hx duo-h">Stuck? Read the fix.</h2>
<ul class="mini">${glinks.map(g => `<li><a href="${g.url}"><span class="t1">${esc(g.h1)}</span>${ARROW}</a></li>`).join('')}</ul>
<div class="row-ctas"><a class="tlink" href="/guides/">All ${guides.length} guides ${ARROW}</a></div></div>
</div></div></section>

<section class="contact" id="contact"><div class="wrap">
<div class="ct-grid"><div><h2 class="hx" aria-label="Got a boring job? Hand it over.">Got a boring job? <del>Keep it.</del> Hand it over.</h2>
<p><a class="mail" href="mailto:hello@skillmerc.com">hello@skillmerc.com</a></p>
<p class="say">Questions, bugs, or a tool you wish existed. Every email gets read.</p></div>
<div class="sig"><div><span class="lbl">Company</span><p>SKILLMERC (Pty) Ltd. <a href="/about/">About us</a></p></div><div><span class="lbl">Registration</span><p>${REG}</p></div><div><span class="lbl">Sells through</span><p>Chrome Web Store, Firefox Add-ons, WordPress.org, Atlassian Marketplace, Apify, AppSumo</p></div></div></div>
</div></section>`;
}

export function guidesBody() {
  const guides = allGuides();
  const extra = [...new Set(guides.map(g => g.segs[0]))].filter(seg => !GUIDE_GROUPS.some(x => x[0] === seg)).map(seg => [seg, (HUBS[seg] && HUBS[seg].name) || 'More guides']);
  const groups = GUIDE_GROUPS.concat(extra).map(([seg, label]) => { const gs = guides.filter(g => g.segs[0] === seg); if (!gs.length) return ''; return `<section class="glist"><h2>${esc(label)} <span>${String(gs.length).padStart(2, '0')}</span></h2><ul class="toc-list">${gs.map((g, i) => `<li><a href="${g.url}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${esc(g.h1)}</span><span class="dl"></span><span class="g">Read</span></a></li>`).join('')}</ul></section>`; }).join('');
  return `<h1>Guides</h1><p>Short, practical fixes for the problems online stores hit most: payments stuck on pending, missing shipping methods, VAT that is a penny out, tables that will not paste. Most apply whichever plugin you use.</p>${groups}`;
}

// Opt-in email list block (plans/email-list/PLAN.md). A plain HTML form, no script. The wording is consent version v2 (with the tick box) in
// engine/services/hq/list.mjs (CONSENT): change both together and add a new version, never edit v2.
const SU_NAMES = { 'list-table': 'List &amp; Table Scraper', threadkeep: 'Threadkeep', shipping: 'Shipping for WooCommerce', changekeep: 'Changekeep', all: 'any SKILLMERC tool' };
export const signupBlock = (product, page) => { const n = SU_NAMES[product], id = 'su-' + product; return `<form class="su" method="post" action="https://api.skillmerc.com/api/subscribe" aria-labelledby="${id}-h"><p class="su-h" id="${id}-h"><b>Get an email when we ship something new for ${n}.</b> No spam; unsubscribe any time.</p><div class="su-row"><label for="${id}-e">Email address</label><input id="${id}-e" name="email" type="email" required maxlength="254" autocomplete="email" aria-describedby="${id}-c"><button type="submit">Email me updates</button></div><p class="su-ok"><input id="${id}-a" name="agree" type="checkbox" value="yes" required><label for="${id}-a">I agree that SKILLMERC (Pty) Ltd may email me about new releases and deals for ${n}.</label></p><input type="hidden" name="product" value="${product}"><input type="hidden" name="consent" value="v2"><input type="hidden" name="page" value="${page}"><div class="su-hp" aria-hidden="true"><label for="${id}-w">Leave this empty</label><input id="${id}-w" name="website" type="text" tabindex="-1" autocomplete="off"></div><p class="su-c" id="${id}-c">We send a link to confirm first. <a href="/privacy/email-updates/">How we handle your email</a>.</p></form>`; };

function homePage(rel, title, desc, body) {
  const org = ld({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': BASE + '/#org', name: 'SKILLMERC', legalName: 'SKILLMERC (Pty) Ltd', url: BASE + '/', email: 'hello@skillmerc.com', logo: BASE + '/assets/touch.png', address: { '@type': 'PostalAddress', addressCountry: 'ZA' }, sameAs: ['https://profiles.wordpress.org/skillmerc/', 'https://apify.com/skillmerc', 'https://www.youtube.com/@skillmerc', 'https://github.com/skillmerc'] },
    { '@type': 'WebSite', '@id': BASE + '/#site', url: BASE + '/', name: 'SKILLMERC', publisher: { '@id': BASE + '/#org' } }] });
  return `${head({ title, desc, url: BASE + '/', extra: org })}<body class="home">${bfcmBar('index.html')}${navHtml('home')}<main id="main">${nod(body)}<section class="su-band" aria-label="Email updates"><div class="wrap">${signupBlock('all', '/')}</div></section></main>${footHtml()}${scripts()}</body></html>`;
}

export function notFoundBody() {
  return `<section class="lost"><div class="wrap"><div class="num">404</div><h1 class="hx">This page is not here.</h1><p>The link is old or mistyped. Everything we make is one click from the front page.</p><div class="row-ctas">${btn(['Back to the front page', '/', ''], '')}<a class="tlink" href="/guides/">Browse the guides ${ARROW}</a></div></div></section>`;
}

// Story pages (the loud volume): the body arrives as finished sections from story.mjs.
export const STORY = { 'operations/index.html': ['operations', 'Operations'], 'about/index.html': ['about', 'About'] };
function storyPage(rel, title, desc, body) {
  const url = BASE + '/' + rel.replace(/index\.html$/, ''); const [key, name] = STORY[rel];
  registry.push({ rel, segs: [key], h1: name, url: '/' + rel.replace(/index\.html$/, ''), kind: 'Company' });
  const bl = ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' }, { '@type': 'ListItem', position: 2, name, item: url }] });
  return `${head({ title, desc, url, extra: bl })}<body class="story story-${key}">${navHtml(key)}<main id="main">${nod(body)}</main>${footHtml()}${scripts()}</body></html>`;
}

/** Render any page. Same signature as the old gen.mjs template. */
export function render(rel, title, desc, body) {
  if (rel === 'index.html') return homePage(rel, title, desc, body);
  if (STORY[rel]) return storyPage(rel, title, desc, body);
  if (rel === '404.html') return `${head({ title, desc, url: BASE + '/404.html', extra: '<meta name="robots" content="noindex">' })}<body class="home">${navHtml()}<main id="main">${body}</main>${footHtml()}${scripts()}</body></html>`;
  return docPage(rel, title, desc, body);
}

/** Re-shell an already published page that uses an older template (static pages kept outside gen.mjs). */
export function reshell(rel, html) {
  const headPart = html.split(/<body[^>]*>/)[0] || '';
  if (/http-equiv/i.test(headPart) || /<script/i.test(headPart)) return null;
  const t = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || 'SKILLMERC'; const d = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const m = html.match(/<main[^>]*>([\s\S]*)<\/main>/) || html.match(/<body[^>]*>([\s\S]*)<\/body>/); if (!m) return null;
  const un = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  return docPage(rel, un(t), un(d), m[1]);
}

/** Search index for the Cmd+K palette: every tool, then every page. */
export function searchIndex() {
  const tools = [['Shipping for WooCommerce', '/sa-shipping-woocommerce/', 'Tool', 'courier guy fastway pudo paxi locker rates label'], ['PayFast for WooCommerce', '/payfast-woocommerce/', 'Tool', 'payment gateway card eft snapscan mobicred itn'], ['WooCommerce to Sage Accounting', '/sage-accounting-woocommerce/', 'Tool', 'sage invoices vat bookkeeping'], ['WooCommerce to FreeAgent', '/freeagent-woocommerce/', 'Tool', 'freeagent invoices vat bookkeeping'], ['Ledgerline: Shopify to FreeAgent', '/shopify-freeagent/', 'Tool', 'shopify freeagent invoices vat'], ['List & Table Scraper', '/list-table-scraper/', 'Tool', 'scraper excel csv json table list firefox chrome'], ['Threadkeep', '/threadkeep/', 'Tool', 'chatgpt claude gemini deepseek chat export pdf markdown word library firefox chrome'], ['Riskwell for Jira', '/riskwell/', 'Tool', 'risk register matrix heat map jira'], ['Decision Keeper for Confluence', '/decision-keeper/', 'Tool', 'decision log record register confluence'], ['Ship Rules for Jira', '/ship-rules/', 'Tool', 'ship rules evidence release jira'], ['Data tools on Apify', '/#data', 'Tool', 'scraper companies house sec edgar form d youtube transcripts threads wayback'], ['Form D filings this week', '/form-d/', 'Data'], ['All guides', '/guides/', 'Guides']];
  // story pages are rendered by gen.mjs before the homepage, so they are in the registry by now
  const seen = new Set(tools.map(x => x[1]));
  const pages = registry.filter(r => !(r.segs[0] === 'form-d' && r.segs.length > 1) && !seen.has(r.url)).map(r => {
    const hub = HUBS[r.segs[0]]; const kind = r.kind ? r.kind : r.segs[1] === 'help' ? 'Guide' : r.segs[0] === 'apify' ? 'Data tool' : (r.segs[0] === 'privacy' || r.segs.includes('privacy')) ? 'Privacy' : r.segs.includes('terms') ? 'Terms' : (hub ? hub.name : 'Page');
    return [r.h1, r.url, kind];
  });
  return JSON.stringify(tools.concat(pages));
}

/** Copy theme assets into the build output and write the theme's root files. */
export function copyAssets(out) {
  const src = path.join(HERE, 'static/assets'); const walk = (d, rel = '') => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p, rel + f + '/'); else if (!tk311Skip(rel, f)) { const o = path.join(out, 'assets', rel + f); fs.mkdirSync(path.dirname(o), { recursive: true }); fs.copyFileSync(p, o); } } };
  walk(src);
  fs.writeFileSync(path.join(out, 'favicon.svg'), FAVICON);
  fs.writeFileSync(path.join(out, 'assets', 'search.json'), searchIndex());
  fs.writeFileSync(path.join(out, '404.html'), render('404.html', 'Page not found: SKILLMERC', 'This page does not exist.', notFoundBody()));
}
