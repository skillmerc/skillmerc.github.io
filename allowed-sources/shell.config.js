// The one file a bet edits (scripts/new-bet.mjs fills slug, name and the two URLs). Everything else reads it:
// the build writes name, pitch, accent and the security policy into the page; the card prints shortUrl;
// the share line ends with baseUrl plus the share tag; the counting hooks send to collector.
export default {
  slug: "allowed-sources", // lower case, digits and dashes; the page lives at skillmerc.com/<slug>/
  name: "Allowed Sources Finder", // the tool name on the page header, the card and the share line
  pitch: "Read your Shopify app's extension files and get the network_access block for shopify.app.toml.", // one line under the headline, and the page description
  shortUrl: "skillmerc.com/allowed-sources", // printed on every card, so a screenshot still leads back here
  baseUrl: "https://skillmerc.com/allowed-sources/", // the address shared links point at (the share tag is added to it)
  accent: "teal", // ONE kit accent: indigo, plum, teal, ocean, forest or rose
  collector: "https://api.skillmerc.com/t", // the HQ tracker, same address as the site script (playbooks/site-analytics.md)
  sample: 1, // send events for one page view in N (1 = all); the report multiplies by N ("When one hits")
  listEndpoint: "", // the email service form address; the sign-up box stays hidden while this is empty
  paidLink: "", // a paid step on the share screen (counted as "out"); hidden while empty
  paidLabel: "Get Pro", // the words on the paid button (WORDING.md: Get Pro)
  crossLinks: [],
  // The footer link "Get told about the next Shopify app deadline" (counted as out, z "list"). Empty = hidden.
  // Left empty on purpose: skillmerc.com has no standalone email updates page yet (site/gen.mjs only has the
  // sign-up band on the home page and on product pages). HQ sets the address when that page exists.
  updatesLink: "", // [{ name: "My AI Year", url: "https://skillmerc.com/year/" }]: footer links, counted as "out"
};
