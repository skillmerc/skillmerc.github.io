// The built-in sample: a made-up theme app extension, so anyone can see a result in seconds.
// Its hosts are the example hosts from Shopify's own guide, plus fonts, a WebSocket and an address built at run time.
export const SAMPLE = [
  {
    path: "extensions/reviews/blocks/reviews.liquid",
    text: `<div id="reviews" data-product-id="{{ product.id }}"></div>
<a href="https://app.example.com/reviews/{{ product.handle }}">Read all reviews</a>
<a href="{{ routes.cart_url }}">Cart</a>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter&display=swap">
<link rel="stylesheet" href="{{ 'reviews.css' | asset_url }}">
<script src="https://cdn.app.example.com/widget.js" defer></script>
<script src="{{ 'reviews.js' | asset_url }}" defer></script>
{% comment %} Old loader: <script src="https://legacy.example.com/old.js"></script> {% endcomment %}

{% schema %}
{
  "name": "Product reviews",
  "target": "section"
}
{% endschema %}
`,
  },
  {
    path: "extensions/reviews/assets/reviews.js",
    text: `// Docs: https://example.com/reviews-api
const container = document.getElementById('reviews');

fetch(\`https://api.app.example.com/reviews?product_id=\${container.dataset.productId}\`)
  .then((response) => response.json())
  .then((reviews) => renderReviews(container, reviews));

const live = new WebSocket('wss://live.app.example.com/feed');
const region = container.dataset.region;
fetch(\`https://\${region}.api.app.example.com/stats\`);
fetch('/apps/reviews/summary');

function renderReviews(el, list) {
  const img = new Image();
  img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
  el.dataset.count = String(list.length);
}
`,
  },
  {
    path: "extensions/reviews/assets/reviews.css",
    text: `@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;700");
.reviews { background: url("https://img.app.example.com/stars.svg") no-repeat; }
.badge { background: url({{ 'badge.png' | asset_url }}); }
`,
  },
  {
    path: "extensions/reviews/blocks/help.liquid",
    text: `<a href="https://help.app.example.com/reviews">How reviews work</a>
<script>
  document.querySelector('.go').addEventListener('click', () => { window.location.href = 'https://pay.app.example.com/checkout'; });
</script>
`,
  },
];
