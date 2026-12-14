# One Night Standalone

A classroom storefront for Blind Dates with Books, created by Melissa Webster. Customers choose wrapped books by genre and clues while the title stays a surprise. Built with plain HTML, CSS, and JavaScript. No framework, bundler, or build step is required. All ten products, prices, and stock counts are fictional classroom data.

## Run locally

1. Extract the project and open a terminal in the `ONS` folder containing `index.html`.
2. Run this command to start the server.
   ```sh
   python3 -m http.server 8000
   ```
   On Windows, use `py -m http.server 8000` if needed.
3. Open `http://localhost:8000/` in your browser.
4. Use the **Network Connection Test** link in any page's footer, or open `http://localhost:8000/network.html`.
5. Keep the terminal open while testing. Press Ctrl+C to stop the server.

Use the same hostname and port throughout testing. `localhost` and `127.0.0.1` have separate browser storage, as do different ports. JavaScript is required for the interactive features. The site uses localStorage to save the cart and launch history. Open the HTTP address instead of double-clicking an HTML file.

## Website functionality

### Home and shopping

- Homepage with brand introduction, wrapped-book illustrations, featured catalog, and business-story link.
- Shop page loops over ten product objects to create product cards.
- Both Home and Shop support **Add to cart** directly on the cards, available stock counts, immediate confirmation, and links to package details.
- Detail pages use the product ID in the URL (for example, `product.html?id=BD-001`) to show the genre, clue, description, condition, included extras, price, and stock. Customers select a quantity before adding.
- Invalid product IDs display a helpful unavailable message and a link back to the shop.
- Shared navigation provides Home, Shop Blind Dates, Our Story, and a cart quantity badge.

### Cart and inventory

- Displays product names, unit prices, quantities, line totals, and subtotal.
- Supports changing quantities, removing individual items, clearing the entire cart, continuing shopping, and proceeding to checkout.
- Adding items reserves stock. Reducing quantities, removing items, or clearing the cart releases it.
- Quantities are limited to the stock remaining after previous practice purchases.
- Products with no available stock display a disabled **Out of Stock** button and an **Out of Stock** hover tooltip.
- Cart contents survive refreshes and browser restarts when site data is retained. Open tabs on the same origin update when stored cart data changes.
- Empty-cart messages explain how to continue shopping. Checkout is unavailable until the cart contains items.

### Practice checkout and confirmation

- Shipping form requires full name, email, street address, city, two-letter state abbreviation, ZIP code, and phone number.
- Purchase form requires cardholder name, demo card number, expiration date, and security code. Coupon code is optional.
- Validates required fields, email format, state/ZIP format, US phone format, demo card number, expiration month/year, and three- or four-digit security code.
- Use fictional details and demo card **4242 4242 4242 4242**, a current or future expiration month in **MM/YY** format, and a made-up security code.
- Coupon **READ10** applies a 10% discount, ignoring letter case and surrounding spaces. Unknown coupon codes must be corrected or removed before checkout. Totals update as the coupon is entered.
- Successful checkout creates a receipt containing the order number, date, products, quantities, subtotal, discount, and total.
- Checkout clears the cart and keeps purchased copies deducted from stock. Refreshing the confirmation displays the same receipt without placing another order.
- Shipping and payment form values are cleared after checkout and are never stored or submitted to a server.

### Our Story and contact form

- Explains the business, wrapped-book concept, and included extras.
- Provides Full Name, Email Address, Subject, and Message fields. Email and Message are required. Whitespace-only messages are rejected.
- A valid submission displays an on-page practice confirmation. No email is sent and no message is saved.

### Network Connection Test

The footer on every page links to `network.html`. The page automatically tests the website server and provides a **Test connection again** button.

| Display | Meaning |
| --- | --- |
| Local Host Name | Hostname from the current URL, such as `localhost` |
| Current Communication Port | Explicit URL port, such as `8000`. Defaults to 80 for HTTP or 443 for HTTPS |
| Current Transmission Protocol | URL protocol, such as HTTP or HTTPS |
| Last Time Launched | Previous launch of the Network Connection Test page in this browser and origin, saved in localStorage. The first visit is labeled |
| This Launch | Current page-load date/time |
| Browser Network Status | Browser-reported online/offline state |
| Last Connection Check | Date/time when the most recent connection check finished |

The test requests `connection-test.txt` from the same server, bypasses caching, checks both the HTTP success status and expected response text, and times out after five seconds. It retests when the browser reports an online/offline change. A successful result verifies access to the website server. A local server can respond without internet access. Launch/check times use the browser's local timezone. If storage is blocked, the page still tests the connection and explains that launch history is unavailable. A `file:` URL displays instructions to start the server instead of claiming a connection.

### Responsive design and accessibility

- Shared vintage bookstore palette and responsive CSS for phone, tablet, and desktop widths.
- Semantic headings, navigation, main content, sections, and footer.
- Keyboard skip link, visible focus outlines, descriptive form labels, and current-page navigation indicators.
- Accessible descriptions for the CSS book illustrations and live status messages for cart, contact, coupon, and connection feedback.
- Text labels accompany connection success/failure colors. Footer focus outlines contrast with the dark background.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Homepage and catalog cards |
| `shop.html` | Full product listing |
| `product.html` | Product detail selected by catalog ID |
| `cart.html` | Cart controls and totals |
| `checkout.html` | Shipping, demo purchase, coupon, and order confirmation |
| `about.html` | Business story and contact form |
| `network.html` | Network Connection Test page |
| `catalog.js` | Ten sample products and starting stock quantities |
| `store.js` | Catalog rendering, cart, inventory, coupon, validation, and order logic |
| `contact.js` | Contact form validation and feedback |
| `network.js` | Connection details, launch history, and server test |
| `connection-test.txt` | Known response used to verify the server connection |
| `styles.css` | Shared theme, responsive layouts, and focus styles |
| `homepage_mockup.png` | Original design reference |
| `README.md` | Functionality, setup, roadmap, and testing notes |

## Browser storage and reset

| localStorage key | Contents |
| --- | --- |
| `ons-store-v2` | Cart quantities, purchased quantities, and latest practice receipt |
| `ons-cart-v1` | Legacy cart, read when the newer state does not exist |
| `ons-network-last-launched-v1` | ISO timestamp of the most recent network-page launch |

To reset sample inventory, remove only `ons-store-v2` and `ons-cart-v1` in DevTools → Application → Local Storage, then refresh. This also clears the cart and receipt. Remove `ons-network-last-launched-v1` separately to demonstrate a first launch. Do not clear unrelated assignments' storage.

## Completed roadmap

| Milestone | Status |
| --- | --- |
| Page structure, shared navigation, homepage, and brand styling | Complete |
| Product records, catalog cards, detail pages, and responsive layout | Complete |
| Cart add/remove/update, stock awareness, persistence, and feedback | Complete |
| Contact and checkout forms, validation, coupon, and order confirmation | Complete |
| Final network page, accessibility/layout polish, local testing, and README | Complete |

Real payment processing, shared server inventory, customer accounts, message delivery, and additional product lines remain outside the classroom prototype's scope. Stock and receipts belong to this browser's local storage and do not synchronize across devices. Concurrent tabs are not a production inventory reservation system.

## Verification

Local testing uses `http://localhost:8000/`. Expected network values are `localhost`, `8000`, and `HTTP`, followed by a successful HTTP 200 connection result. Reload the network page to see the previous launch timestamp. Stop the server while leaving the page open and select **Test connection again** to see failure. Restart the server and retest to see recovery.

In Chromium, the local server returned HTTP 200 and the page displayed the expected host, port, and protocol. Reloading restored the previous launch time. Simulated network failures and recovery, blocked browser storage, keyboard navigation, cart updates, stock limits, form validation, discounts, and order confirmation were also checked. All seven pages fit viewport widths of 320, 390, 768, and 1280 pixels. Automated axe checks for WCAG 2.0 and 2.1 A and AA rules reported no violations in the tested page states.

## Project screenshots

[Homepage](screenshots/home.png) · [Network test on desktop](screenshots/network.png) · [Network test at phone width](screenshots/mobile.png)
