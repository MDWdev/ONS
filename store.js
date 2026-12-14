// Store the cart, purchased stock, and latest receipt together. No form details are saved.
const cartKey = "ons-cart-v1"; // Read older carts once when starting the new store.
const storeKey = "ons-store-v2";
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const select = (selector) => document.querySelector(selector);

function readState() {
  try {
    const raw = localStorage.getItem(storeKey);
    const saved = raw ? JSON.parse(raw) : { cart: JSON.parse(localStorage.getItem(cartKey)) };
    const state = { cart: {}, sold: {}, order: saved?.order || null };
    for (const item of packages) {
      const sold = saved?.sold?.[item.id];
      state.sold[item.id] = Number.isInteger(sold) && sold > 0 ? Math.min(sold, item.quantity) : 0;
      const count = saved?.cart?.[item.id];
      const quantity = Math.min(count, item.quantity - state.sold[item.id]);
      if (Number.isInteger(count) && quantity > 0) state.cart[item.id] = quantity;
    }
    return state;
  } catch {
    return { cart: {}, sold: {}, order: null };
  }
}

function readCart() { return readState().cart; }
function stockLimit(item, state = readState()) {
  return item.quantity - (state.sold[item.id] || 0);
}
function availableStock(item, state = readState()) {
  return stockLimit(item, state) - (state.cart[item.id] || 0);
}
function updateBadge(cart) {
  const badge = select("[data-cart-count]");
  if (badge) badge.textContent = Object.values(cart).reduce((a, b) => a + b, 0);
}
function saveState(state, feedback) {
  try {
    // One write commits the inventory, receipt, and emptied cart together at checkout.
    localStorage.setItem(storeKey, JSON.stringify(state));
    updateBadge(state.cart);
    return true;
  } catch {
    feedback.textContent = "Your browser could not save the cart. Allow site storage and try again.";
    return false;
  }
}
function saveCart(cart, feedback) {
  const state = readState();
  state.cart = cart;
  return saveState(state, feedback);
}
function addToCart(id, amount, feedback) {
  const state = readState();
  const item = packages.find(entry => entry.id === id);
  if (!item || !Number.isInteger(amount) || amount < 1 || amount > availableStock(item, state)) {
    feedback.textContent = "Check the available quantity and try again.";
    return false;
  }
  state.cart[id] = (state.cart[id] || 0) + amount;
  if (!saveState(state, feedback)) return false;
  feedback.textContent = `Added ${amount} × ${item.name} to your cart.`;
  return true;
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
      <p class="stock" data-stock="${item.id}"></p>
      <div class="product-actions">
        <a class="product-action" aria-label="View package for ${item.name}"
           href="product.html?id=${item.id}">View package</a>
        <span data-add-wrapper="${item.id}">
          <button class="button" type="button" data-add="${item.id}"
            aria-label="Add to cart — ${item.name}">Add to cart</button>
        </span>
      </div>
      <p class="status card-feedback" id="added-${item.id}" role="status"></p>
    </article>`).join("");
  function refreshStock() {
    const state = readState();
    for (const item of packages) {
      const remaining = availableStock(item, state);
      const button = container.querySelector(`[data-add="${item.id}"]`);
      container.querySelector(`[data-stock="${item.id}"]`).textContent = `Available stock: ${remaining}`;
      button.disabled = remaining === 0;
      button.textContent = remaining ? "Add to cart" : "Out of Stock";
      button.setAttribute("aria-label", `${button.textContent} — ${item.name}`);
      button.title = remaining ? "" : "Out of Stock";
      container.querySelector(`[data-add-wrapper="${item.id}"]`).title = button.title;
    }
  }
  container.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (!button || button.disabled) return;
    addToCart(button.dataset.add, 1, select(`#added-${button.dataset.add}`));
    refreshStock();
  });
  refreshStock();
  window.addEventListener("pageshow", refreshStock);
  window.addEventListener("storage", refreshStock);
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
    <dt>Genre</dt><dd>${item.genre}</dd>
    <dt>Condition</dt><dd>${item.condition}</dd>
    <dt>Inside the package</dt><dd>${item.includedItems.join(" and ")}</dd>
    <dt>Price</dt><dd>${money.format(item.price)}</dd>
    <dt>Available stock</dt><dd id="available-stock"></dd></dl>`;
  const form = select("#add-form");
  const quantity = select("#quantity");
  const button = form.querySelector("button");
  function updateLimit() {
    const remaining = availableStock(item);
    select("#available-stock").textContent = `${remaining} ${remaining === 1 ? "package" : "packages"}`;
    quantity.max = remaining;
    quantity.disabled = button.disabled = remaining === 0;
    quantity.value = remaining ? 1 : 0;
    button.textContent = remaining ? "Add to cart" : "Out of Stock";
    button.title = remaining ? "" : "Out of Stock";
    button.parentElement.title = button.title;
  }
  form.hidden = false;
  updateLimit();
  window.addEventListener("pageshow", updateLimit);
  window.addEventListener("storage", event => {
    if (!event.key || event.key === storeKey || event.key === cartKey) updateLimit();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    addToCart(id, quantity.valueAsNumber, feedback);
    updateLimit();
  });
}

function cartTotal(cart) {
  return packages.reduce((sum, item) => sum + (cart[item.id] || 0) * item.price, 0);
}

function showCart() {
  const state = readState();
  const cart = state.cart;
  const items = packages.filter(item => cart[item.id]);
  const container = select("#cart-items");
  select("#checkout-link").hidden = items.length === 0;
  select("#clear-cart").disabled = items.length === 0;
  if (!items.length) {
    container.innerHTML = "<p>Your cart is empty. Visit the shop to find your first blind date.</p><p><strong>Subtotal: $0.00</strong></p>";
    return;
  }
  container.innerHTML = items.map(item => `
    <article class="cart-row">
      <div class="line-title"><h2><a href="product.html?id=${item.id}">${item.name}</a></h2>
        <p>${money.format(item.price)} each</p></div>
      <div><label for="qty-${item.id}">Quantity<span class="sr-only"> for ${item.name}</span></label>
        <select id="qty-${item.id}" data-quantity="${item.id}">
          ${Array.from({length: stockLimit(item, state)}, (_, i) =>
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
    const amount = Number(event.target.value);
    const item = packages.find(entry => entry.id === id);
    if (!item || !Number.isInteger(amount) || amount < 1 || amount > stockLimit(item)) {
      feedback.textContent = "Check the available quantity and try again.";
      showCart();
      return;
    }
    cart[id] = amount;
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
  select("#clear-cart").addEventListener("click", () => {
    if (saveCart({}, feedback)) {
      showCart();
      select(".cart-actions a").focus();
      feedback.textContent = "Cart cleared. All reserved packages are available again.";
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
    const state = readState();
    reviewed = state.cart;
    select("#order-confirmation").hidden = true;
    select("#checkout-title").textContent = "Practice checkout";
    if (!Object.keys(reviewed).length && state.order) {
      content.hidden = true;
      feedback.textContent = "";
      showConfirmation(state.order);
      return;
    }
    const items = packages.filter(item => reviewed[item.id]);
    content.hidden = items.length === 0;
    select("#checkout-title + p").hidden = content.hidden;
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
    const state = readState();
    const subtotal = cartTotal(reviewed);
    const discount = calculateDiscount(subtotal, coupon.value);
    const order = {
      id: `ONS-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      date: new Date().toISOString(),
      items: packages.filter(item => reviewed[item.id]).map(item => ({
        name: item.name, price: item.price, quantity: reviewed[item.id]
      })),
      subtotal, discount: discount.discount, total
    };
    for (const item of packages) {
      state.sold[item.id] = (state.sold[item.id] || 0) + (reviewed[item.id] || 0);
    }
    state.cart = {};
    state.order = order;
    if (!saveState(state, feedback)) return;
    reviewed = {};
    shipping.reset();
    purchase.reset();
    content.hidden = true;
    feedback.textContent = "Your practice order is confirmed. No payment was taken.";
    showConfirmation(order);
    select("#order-confirmation").focus();
  });
}

function showConfirmation(order) {
  const panel = select("#order-confirmation");
  select("#checkout-title").textContent = "Practice order confirmed";
  select("#checkout-title + p").hidden = true;
  panel.hidden = false;
  // Receipt strings come from storage, so insert them as text rather than HTML.
  panel.replaceChildren();
  const heading = document.createElement("h2");
  heading.textContent = `Order ${order.id}`;
  panel.append(heading);
  const date = document.createElement("p");
  date.textContent = new Date(order.date).toLocaleString();
  panel.append(date);
  const list = document.createElement("ul");
  for (const item of order.items || []) {
    const row = document.createElement("li");
    row.textContent = `${item.name} × ${item.quantity} at ${money.format(item.price)} each — ${money.format(item.price * item.quantity)}`;
    list.append(row);
  }
  panel.append(list);
  for (const line of [
    `Subtotal: ${money.format(order.subtotal)}`,
    `Discount: ${money.format(order.discount)}`,
    `Practice total: ${money.format(order.total)}`,
    "No payment was taken. Thank you for visiting One Night Standalone!"
  ]) {
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    panel.append(paragraph);
  }
}

function refreshBadge() { updateBadge(readCart()); }
refreshBadge();
window.addEventListener("storage", refreshBadge);
window.addEventListener("pageshow", refreshBadge);
if (select("[data-products]")) showCards(select("[data-products]"));
if (select("#add-form")) showProduct();
if (select("#cart-items")) setUpCart();
if (select("#checkout-form")) setUpCheckout();
