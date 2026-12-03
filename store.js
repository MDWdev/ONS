// The cart holds package IDs and quantities only. Contact details stay in the form.
const cartKey = "ons-cart-v1";
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const select = (selector) => document.querySelector(selector);

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey)) || {};
    const cart = {};
    for (const item of packages) {
      const count = saved[item.id];
      if (Number.isInteger(count) && count > 0) {
        cart[item.id] = Math.min(count, item.quantity);
      }
    }
    return cart;
  } catch {
    return {};
  }
}

function updateBadge(cart) {
  select("[data-cart-count]").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
}

function saveCart(cart, feedback) {
  try {
    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateBadge(cart);
    return true;
  } catch {
    feedback.textContent = "Your browser could not save the cart. Allow site storage and try again.";
    return false;
  }
}

// Templates below use only the catalog's own text and validated quantities.
function bookArt(item) {
  return `<div class="product-art ${item.art}" role="img" aria-label="${item.altText}">
    <div class="mini-book" aria-hidden="true">${item.genre.toUpperCase()}<span>${item.symbol}</span></div>
  </div>`;
}

function showCards(container) {
  const heading = select("#featured") ? "h3" : "h2";
  container.innerHTML = packages.map(item => `
    <article class="product">
      ${bookArt(item)}
      <div class="product-meta">
        <div><${heading}>${item.name}</${heading}><p>${item.clue}</p></div>
        <strong>${money.format(item.price)}</strong>
      </div>
      <a class="product-action" aria-label="View ${item.name} package"
         href="product.html?id=${item.id}">View package</a>
    </article>`).join("");
}

function showProduct() {
  const id = new URLSearchParams(location.search).get("id");
  const item = packages.find(entry => entry.id === id);
  const feedback = select("#feedback");
  if (!item) {
    select("#product-title").textContent = "Package unavailable";
    feedback.textContent = "Return to the shop to choose an available package.";
    return;
  }
  document.title = `${item.name} | One Night Standalone`;
  select("#product-title").textContent = item.name;
  select("#package-art").innerHTML = bookArt(item);
  select("#clue").textContent = item.clue;
  select("#package-info").innerHTML = `<p>${item.description}</p><dl>
    <dt>Condition</dt><dd>${item.condition}</dd>
    <dt>Inside the package</dt><dd>${item.includedItems.join(" and ")}</dd>
    <dt>Price</dt><dd>${money.format(item.price)}</dd>
    <dt>Sample stock</dt><dd>${item.quantity} packages</dd></dl>`;
  const form = select("#add-form");
  const quantity = select("#quantity");
  const button = form.querySelector("button");
  function updateLimit() {
    const remaining = item.quantity - (readCart()[id] || 0);
    quantity.max = remaining;
    quantity.disabled = button.disabled = remaining === 0;
    quantity.value = remaining ? 1 : 0;
    button.textContent = remaining ? "Add to cart" : "All available copies in cart";
  }
  form.hidden = false;
  updateLimit();
  window.addEventListener("pageshow", updateLimit);
  window.addEventListener("storage", updateLimit);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const cart = readCart();
    const amount = quantity.valueAsNumber;
    const newCount = (cart[id] || 0) + amount;
    if (!Number.isInteger(amount) || amount < 1 || newCount > item.quantity) {
      feedback.textContent = "Check the available quantity and try again.";
      updateLimit();
      return;
    }
    cart[id] = newCount;
    if (saveCart(cart, feedback)) {
      feedback.textContent = `Added to cart. You have ${newCount} of this package.`;
      updateLimit();
    }
  });
}

function cartTotal(cart) {
  return packages.reduce((sum, item) => sum + (cart[item.id] || 0) * item.price, 0);
}

function showCart() {
  const cart = readCart();
  const items = packages.filter(item => cart[item.id]);
  const container = select("#cart-items");
  select("#checkout-link").hidden = items.length === 0;
  if (!items.length) {
    container.innerHTML = "<p>Your cart is empty. Visit the shop to find your first blind date.</p>";
    return;
  }
  container.innerHTML = items.map(item => `
    <article class="cart-row">
      <div class="line-title"><h2><a href="product.html?id=${item.id}">${item.name}</a></h2>
        <p>${money.format(item.price)} each</p></div>
      <div><label for="qty-${item.id}">Quantity<span class="sr-only"> for ${item.name}</span></label>
        <select id="qty-${item.id}" data-quantity="${item.id}">
          ${Array.from({length: item.quantity}, (_, i) =>
            `<option value="${i + 1}" ${i + 1 === cart[item.id] ? "selected" : ""}>${i + 1}</option>`).join("")}
        </select></div>
      <strong>${money.format(item.price * cart[item.id])}</strong>
      <button class="remove" data-remove="${item.id}" aria-label="Remove ${item.name}">Remove</button>
    </article>`).join("") + `<p><strong>Subtotal: ${money.format(cartTotal(cart))}</strong></p>`;
}

function setUpCart() {
  const container = select("#cart-items");
  const feedback = select("#cart-feedback");
  container.addEventListener("change", event => {
    const id = event.target.dataset.quantity;
    const cart = readCart();
    if (!cart[id]) return showCart();
    cart[id] = Number(event.target.value);
    if (saveCart(cart, feedback)) {
      showCart();
      select(`#qty-${id}`).focus();
      feedback.textContent = `Quantity updated. Subtotal: ${money.format(cartTotal(cart))}.`;
    }
  });
  container.addEventListener("click", event => {
    const id = event.target.dataset.remove;
    if (!id) return;
    const cart = readCart();
    delete cart[id];
    if (saveCart(cart, feedback)) {
      showCart();
      (container.querySelector("select") || select(".cart-actions a")).focus();
      feedback.textContent = "Package removed.";
    }
  });
  window.addEventListener("pageshow", showCart);
  window.addEventListener("storage", showCart);
  showCart();
}

function validateShipping(form) {
  for (const input of form.querySelectorAll("[required]")) {
    input.value = input.value.trim();
  }
  const phone = select("#phone");
  const digits = phone.value.replace(/[\s().-]/g, "");
  const validPhone = /^(?:\+?1)?[0-9]{10}$/.test(digits);
  phone.setCustomValidity(phone.value && !validPhone ? "Enter a 10-digit US phone number, optionally starting with 1." : "");
  return form.reportValidity();
}

function validatePurchase(form) {
  const cardholder = select("#cardholder");
  cardholder.value = cardholder.value.trim();
  const card = select("#card-number");
  const number = card.value.replace(/[\s-]/g, "");
  card.setCustomValidity(card.value && number !== "4242424242424242" ? "Use the demo card shown above." : "");

  const expiration = select("#expiration");
  const match = /^(0[1-9]|1[0-2])\/([0-9]{2})$/.exec(expiration.value.trim());
  let error = "";
  if (expiration.value && !match) {
    error = "Enter the expiration month and year as MM/YY.";
  } else if (match) {
    // A card is valid through the last day of its expiration month.
    const nextMonth = new Date(2000 + Number(match[2]), Number(match[1]), 1);
    if (nextMonth <= new Date()) error = "Use the current month or a future month.";
  }
  expiration.setCustomValidity(error);
  return form.reportValidity();
}

function calculateDiscount(subtotal, couponCode) {
  const code = couponCode.trim().toUpperCase();
  const applied = code === "READ10";
  const error = code && !applied ? "Unknown coupon. Check the code or leave it blank." : "";
  const subtotalCents = Math.round(subtotal * 100);
  const discountCents = applied ? Math.round(subtotalCents * 0.10) : 0;
  return { applied, error, discount: discountCents / 100, total: (subtotalCents - discountCents) / 100 };
}

function setUpCheckout() {
  const feedback = select("#checkout-status");
  const content = select("#checkout-content");
  const shipping = select("#shipping-form");
  const purchase = select("#checkout-form");
  const coupon = select("#coupon");
  shipping.noValidate = true;
  purchase.noValidate = true;
  let reviewed;
  function updateTotals() {
    const subtotal = cartTotal(reviewed);
    const result = calculateDiscount(subtotal, coupon.value);
    coupon.setCustomValidity(result.error);
    select("#coupon-status").textContent = result.applied
      ? `READ10 applied. You save ${money.format(result.discount)}.`
      : result.error;
    select("#order-subtotal").textContent = money.format(subtotal);
    select("#discount-line").hidden = !result.applied;
    select("#order-discount").textContent = money.format(-result.discount);
    select("#order-total").textContent = money.format(result.total);
    return result.total;
  }
  function review() {
    reviewed = readCart();
    const items = packages.filter(item => reviewed[item.id]);
    content.hidden = items.length === 0;
    feedback.textContent = items.length ? "" : "Your cart is empty.";
    select("#order-items").innerHTML = `<ul>${items.map(item =>
      `<li>${item.name} × ${reviewed[item.id]} — ${money.format(item.price * reviewed[item.id])}</li>`
    ).join("")}</ul>`;
    updateTotals();
  }
  review();
  coupon.addEventListener("input", updateTotals);
  window.addEventListener("pageshow", event => { if (event.persisted) review(); });
  window.addEventListener("storage", review);
  shipping.addEventListener("submit", event => {
    event.preventDefault();
    if (validateShipping(shipping)) select("#cardholder").focus();
  });
  purchase.addEventListener("submit", event => {
    event.preventDefault();
    const total = updateTotals();
    if (!validateShipping(shipping) || !validatePurchase(purchase)) return;
    if (JSON.stringify(readCart()) !== JSON.stringify(reviewed) || !Object.keys(reviewed).length) {
      review();
      feedback.textContent = "Your cart changed. Review the current items before placing a practice order.";
      return;
    }
    if (!saveCart({}, feedback)) return;
    shipping.reset();
    purchase.reset();
    content.hidden = true;
    select("#checkout-title").textContent = "Practice order confirmed";
    feedback.textContent = `Your practice total was ${money.format(total)}. No payment was taken. Thank you for visiting One Night Standalone!`;
  });
}

function refreshBadge() { updateBadge(readCart()); }
refreshBadge();
window.addEventListener("storage", refreshBadge);
window.addEventListener("pageshow", refreshBadge);
if (select("[data-products]")) showCards(select("[data-products]"));
if (select("#add-form")) showProduct();
if (select("#cart-items")) setUpCart();
if (select("#checkout-form")) setUpCheckout();
