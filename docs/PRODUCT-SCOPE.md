# TRTT Voyage Amazon Picks — Product Scope 001

## Purpose
Provide one clear, mobile-friendly place for the six Amazon products explicitly approved by the Owner for TRTT Voyage recommendations.

## Included
- Exactly six approved product labels and exact supplied short affiliate URLs.
- Direct item-level outbound links; each opens in a new tab.
- Search and category filtering over the six-item allowlist.
- Visible affiliate disclosure.
- Responsive layout, keyboard focus, and text-safe DOM rendering.
- Static hosting compatibility and dependency-free validation.

## Explicit exclusions
- No seventh product or replacement URL without Owner approval.
- No use of the generic historical link `https://amzn.to/4shg6Hn` as a product URL.
- No product images, prices, ratings, stock claims, specifications, or marketplace claims without verification and approved assets.
- No Amazon API, credentials, tracking dashboard, conversion/commission reporting, cookies, analytics, checkout, or payments.
- No Blogger import, live publication, GitHub Pages activation, or production deployment in this build.

## Source of truth
The six product labels and URLs were recovered from the already merged Owner-authorized Amazon Picks implementation in `TRTT-VOYAGE/Cocvghuj-trtt-news-bot`, PR #145, branch `feature/blogger-amazon-six-item-menu-20261127`. The catalog preserves those six values exactly.

## Acceptance checks
1. Exactly six catalog entries exist.
2. All six labels and URLs match the approved source exactly.
3. No unapproved Amazon URL appears in the catalog.
4. Every item opens its direct link in a new tab with sponsored/nofollow/noopener protections.
5. Affiliate disclosure is visible.
6. No unsafe HTML injection or external runtime dependency is introduced.
7. Test suite passes.
