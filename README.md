# One Night Standalone

A classroom storefront for Blind Dates with Books, using plain HTML, CSS, and JavaScript. Ten fictional packages share the existing wrapped-book design. No build tools are required.

## Run locally

From this folder, run `python3 -m http.server 8000` and open `http://localhost:8000`. Keep the same address for all pages so they share browser storage. JavaScript and localStorage must be enabled.

## Shopping flow

- Home and Shop: add a package directly from its card, see immediate confirmation and the updated available stock.
- Product details: choose a quantity and add it to the same cart.
- Cart: see names, unit prices, quantities, line totals, and subtotal; adjust quantities, remove items, clear the cart, or go to checkout.
- Stock: adding reserves copies; removing or clearing releases them. Zero available stock disables the Add to Cart button and displays an `Out of Stock` hover tooltip.
- Checkout: enter fictional shipping details and demo card `4242 4242 4242 4242`, a current or future expiration month, and a made-up security code. `READ10` applies a 10% discount.
- Confirmation: shows an order number, date, purchased items, discount, and total. The cart is cleared and purchased quantities remain deducted. Refreshing the confirmation does not place another order.

## Files

| File | Purpose |
| --- | --- |
| index.html | Homepage with product cards |
| shop.html | Full product listing |
| product.html | Details selected by catalog ID, such as `?id=BD-001` |
| cart.html | Cart controls and totals |
| checkout.html | Shipping, payment demo, coupon, and confirmation |
| about.html / contact.js | Business story and contact form |
| catalog.js | Ten sample products and starting quantities |
| store.js | Cart, stock, coupon, validation, and order logic |
| styles.css | Shared responsive design |
| homepage_mockup.png | Original design reference |

## Browser storage

`ons-store-v2` in localStorage contains cart quantities, purchased counts, and the latest receipt. Existing `ons-cart-v1` carts are imported when the new key does not exist. Cart changes are reflected in other open tabs on the same origin. Shipping and payment form values are never saved.

Stock is a classroom simulation in this browser, not shared inventory across customers or devices. No payment is processed and no order is sent to a server.

To reset the sample inventory for another demonstration, remove only `ons-store-v2` and `ons-cart-v1` in DevTools > Application > Local Storage, then refresh. This also removes the saved cart and receipt.
