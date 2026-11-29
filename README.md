# One Night Standalone

A classroom storefront for wrapped Blind Dates with Books. Choose a sample package by genre and clues, review its condition and extras, and try the cart and checkout. The title stays hidden until the book is unwrapped.

## Run locally

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000` in your browser. There is no build step. Use the same address for all pages so the cart can use browser storage. JavaScript is required for the catalog and cart.

## Site map

| Page | File | Purpose |
| --- | --- | --- |
| Home | index.html | Introduction and featured packages |
| Shop Blind Dates | shop.html | All packages with clues and prices |
| Package detail | product.html?id=BD-001 | Details and quantity selection for a catalog ID |
| Cart | cart.html | Change quantities, remove packages and review subtotal |
| Practice checkout | checkout.html | Fictional contact and shipping details, summary and confirmation |
| Our Story | about.html | The business and the wrapping concept |

## Project files

- `styles.css` sets the espresso, parchment, sage, amber and mauve palette. Grid and flex layouts adapt to narrow screens.
- `catalog.js` contains three fictional packages with stock limits. The wrapped-book illustrations are drawn in CSS.
- `store.js` renders cards and details, tracks quantities in localStorage, and validates the practice shopping flow.
- `homepage_mockup.png` is the original design reference.

## Feature roadmap

| Target | Planned work | Milestone progress |
| --- | --- | --- |
| Nov 22 | Repository, navigation, page structure and homepage theme | Six semantic pages share the original storefront design. |
| Nov 29 | Product data, shop cards, individual details and responsive styles | All three sample packages use shared records. |
| Dec 6 | Cart editing, practice checkout and validation | Initial flow implemented. Review edge cases and form feedback. |
| Dec 13 | Accessibility, browser and mobile checks, documentation | Expanded device and assistive-technology testing planned. |

Prices and stock are illustrative. Only package IDs and counts are saved locally. Use fictional details for checkout. There is no payment, transmission of form data, or fulfillment.
