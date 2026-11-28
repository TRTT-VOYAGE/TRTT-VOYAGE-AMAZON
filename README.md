# TRTT Voyage — Amazon Picks

**Project:** DR-TRTT-OPS-001  
**Brand:** [TRTT Voyage](https://trttvoyage.com) — From Vision to Global Brand! Explore Beyond. Discover Everything.

A lightweight, responsive directory for exactly six Owner-approved items. It contains exactly six Amazon products approved by the Owner for TRTT Voyage recommendations.

## Included

- Exactly six approved product labels and exact supplied affiliate URLs.
- Direct item-level links that open in a new tab.
- Search and category filters.
- Visible affiliate disclosure and privacy/security notes.
- No product images, unverified prices, ratings, stock claims, cookies, analytics, accounts, checkout, or payment collection.
- Dependency-free JavaScript and Node validation.

## Run locally

Requires Node.js 20+ for tests. The site itself is static; serve the repository root with any static file server so the JSON catalog can be fetched.

```bash
npm test
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Approved product source

The allowlist is copied exactly from the merged Owner-authorized implementation:
- Source repository: [TRTT News Bot](https://github.com/TRTT-VOYAGE/Cocvghuj-trtt-news-bot)
- Source PR: [#145 — Amazon Picks menu](https://github.com/TRTT-VOYAGE/Cocvghuj-trtt-news-bot/pull/145)
- Source file: `blogger-pages/amazon-picks.html`
- Policy: `docs/PRODUCT-SCOPE.md`

Do not add, replace, rename, or rewrite an Amazon product URL without explicit Owner approval. The historical general affiliate URL `https://amzn.to/4shg6Hn` is not a product-specific link and is intentionally excluded from this catalog.

## Affiliate and verification notice

TRTT Voyage may earn a commission from qualifying purchases at no additional cost to the buyer. Product identity, marketplace, redirects, current prices, availability, and affiliate attribution are not independently verified. Visitors must review the Amazon listing before purchase.

## Deployment boundary

This repository build does not activate GitHub Pages or any production deployment. Hosting, domain routing, and live integration require separate Owner approval.


## Diamond King connected project bridge

This repository is the Amazon Picks module in the DR-TRTT-OPS-001 ecosystem coordinated by [Diamond King Command Center](https://github.com/TRTT-VOYAGE/trttvoyage-diamond-king-chatgpt-6). It connects with the [Learning Journey](https://github.com/TRTT-VOYAGE/diamond-raja-diamond-king-learning-journey) and [Travelpayout](https://github.com/TRTT-VOYAGE/Travelpayout) modules. The Command Center owns cross-project memory, decisions and the machine-readable registry; this repository remains the source of truth for the six-item Amazon catalog. See [the bridge guide](docs/DIAMOND-KING-BRIDGE-001.md).
