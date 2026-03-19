/**
 * NoName Shop – Application Logic
 * Handles: products, cart state, page routing, checkout validation
 */

/* ============================================================
   Product Data
   ============================================================ */
const PRODUCTS = [
  {
    id: 1,
    name: 'Kabellose Kopfhörer',
    category: 'Elektronik',
    price: 79.99,
    emoji: '🎧',
    description: 'Hochwertige Over-Ear-Kopfhörer mit aktiver Geräuschunterdrückung und 30 h Akkulaufzeit.',
  },
  {
    id: 2,
    name: 'Smartwatch',
    category: 'Elektronik',
    price: 149.99,
    emoji: '⌚',
    description: 'Stilvolle Smartwatch mit Gesundheits-Tracking, GPS und 7-Tage-Akku.',
  },
  {
    id: 3,
    name: 'Rucksack Pro',
    category: 'Taschen',
    price: 59.95,
    emoji: '🎒',
    description: 'Ergonomischer Laptop-Rucksack (bis 17") mit USB-Ladeanschluss und wasserabweisendem Material.',
  },
  {
    id: 4,
    name: 'Bio-Kaffeebohnen',
    category: 'Lebensmittel',
    price: 14.90,
    emoji: '☕',
    description: 'Fairtrade-zertifizierte Arabica-Bohnen aus Äthiopien – intensiv und aromatisch.',
  },
  {
    id: 5,
    name: 'Yoga-Matte',
    category: 'Sport',
    price: 34.90,
    emoji: '🧘',
    description: 'Rutschfeste, 6 mm dicke Yogamatte aus umweltfreundlichem TPE-Schaum.',
  },
  {
    id: 6,
    name: 'Notizbuch Deluxe',
    category: 'Bürobedarf',
    price: 12.50,
    emoji: '📓',
    description: 'A5-Notizbuch mit Hardcover, Punktraster und Lesezeichenband – 200 Seiten.',
  },
  {
    id: 7,
    name: 'Pflanzen-Set',
    category: 'Heim & Garten',
    price: 24.99,
    emoji: '🌿',
    description: '3er-Set pflegeleichte Zimmerpflanzen in hübschen Keramiktöpfen.',
  },
  {
    id: 8,
    name: 'Tragbarer Lautsprecher',
    category: 'Elektronik',
    price: 49.99,
    emoji: '🔊',
    description: 'Wasserdichter Bluetooth-Lautsprecher mit 360°-Klang und 12 h Laufzeit.',
  },
];

/* ============================================================
   Cart State
   ============================================================ */

/** @type {Array<{productId: number, quantity: number}>} */
let cart = [];

function getCartItem(productId) {
  return cart.find(item => item.productId === productId) || null;
}

function addToCart(productId) {
  const existing = getCartItem(productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }
  updateCartBadge();
  showToast('✅ Produkt zum Warenkorb hinzugefügt', 'success');
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.productId !== productId);
  updateCartBadge();
  renderCart();
}

function updateQuantity(productId, delta) {
  const item = getCartItem(productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  updateCartBadge();
  renderCart();
}

function clearCart() {
  cart = [];
  updateCartBadge();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function getCartItemCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  const count = getCartItemCount();
  badge.textContent = count;

  // Animate badge bump
  badge.classList.remove('bump');
  void badge.offsetWidth; // reflow to restart animation
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 300);
}

/* ============================================================
   Page Routing
   ============================================================ */

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  if (pageId === 'cart') renderCart();
  if (pageId === 'checkout') renderCheckoutSummary();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================================
   Product Rendering
   ============================================================ */

function formatPrice(amount) {
  return amount.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map(product => `
    <article class="product-card" role="article" aria-label="${product.name}">
      <div class="product-card__image" role="img" aria-label="${product.name} Icon">${product.emoji}</div>
      <div class="product-card__body">
        <p class="product-card__category">${product.category}</p>
        <h3 class="product-card__name">${product.name}</h3>
        <p class="product-card__description">${product.description}</p>
        <div class="product-card__footer">
          <span class="product-card__price">${formatPrice(product.price)}</span>
          <button
            class="btn btn--primary btn--sm"
            onclick="addToCart(${product.id})"
            aria-label="${product.name} in den Warenkorb legen"
          >
            + In den Warenkorb
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

/* ============================================================
   Cart Rendering
   ============================================================ */

function renderCart() {
  const container = document.getElementById('cart-content');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty__icon">🛒</div>
        <p class="cart-empty__title">Dein Warenkorb ist leer</p>
        <p>Füge Produkte aus dem Shop hinzu.</p>
        <br/>
        <button class="btn btn--primary" onclick="showPage('shop')">Weiter einkaufen</button>
      </div>
    `;
    return;
  }

  const total = getCartTotal();
  const shippingThreshold = 50;
  const shippingCost = total >= shippingThreshold ? 0 : 4.95;
  const grandTotal = total + shippingCost;

  const rows = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product) return '';
    const lineTotal = product.price * item.quantity;
    return `
      <tr>
        <td>
          <div class="cart-item__product">
            <span class="cart-item__emoji" aria-hidden="true">${product.emoji}</span>
            <div>
              <div class="cart-item__name">${product.name}</div>
              <div class="cart-item__unit-price">${formatPrice(product.price)} / Stück</div>
            </div>
          </div>
        </td>
        <td class="col-price">${formatPrice(product.price)}</td>
        <td>
          <div class="qty-control" role="group" aria-label="Menge für ${product.name}">
            <button
              class="qty-control__btn"
              onclick="updateQuantity(${product.id}, -1)"
              aria-label="Menge verringern"
            >−</button>
            <span class="qty-control__value" aria-live="polite">${item.quantity}</span>
            <button
              class="qty-control__btn"
              onclick="updateQuantity(${product.id}, 1)"
              aria-label="Menge erhöhen"
            >+</button>
          </div>
        </td>
        <td class="cart-item__line-total">${formatPrice(lineTotal)}</td>
        <td>
          <button
            class="btn btn--danger btn--sm"
            onclick="removeFromCart(${product.id})"
            aria-label="${product.name} aus dem Warenkorb entfernen"
          >
            🗑️ Entfernen
          </button>
        </td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <table class="cart-table" aria-label="Warenkorb">
      <thead>
        <tr>
          <th>Produkt</th>
          <th class="col-price-head">Preis</th>
          <th>Menge</th>
          <th>Gesamt</th>
          <th></th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>

    <div class="cart-summary">
      <div class="cart-summary__row">
        <span>Zwischensumme</span>
        <span>${formatPrice(total)}</span>
      </div>
      <div class="cart-summary__row">
        <span>Versand</span>
        <span>${shippingCost === 0 ? '<span style="color:var(--color-success);font-weight:600;">Kostenlos</span>' : formatPrice(shippingCost)}</span>
      </div>
      ${shippingCost > 0 ? `
        <div class="cart-summary__row text-muted" style="font-size:.82rem;">
          <span>Noch ${formatPrice(shippingThreshold - total)} bis zur kostenlosen Lieferung</span>
        </div>
      ` : ''}
      <div class="cart-summary__total">
        <span>Gesamtbetrag</span>
        <span>${formatPrice(grandTotal)}</span>
      </div>
      <div class="cart-summary__actions">
        <button class="btn btn--primary btn--full" onclick="showPage('checkout')">Zur Kasse →</button>
        <button class="btn btn--outline btn--full" onclick="showPage('shop')">Weiter einkaufen</button>
      </div>
    </div>
  `;
}

/* ============================================================
   Checkout Summary (Aside)
   ============================================================ */

function renderCheckoutSummary() {
  const aside = document.getElementById('order-summary');
  if (!aside) return;

  const total = getCartTotal();
  const shippingCost = total >= 50 ? 0 : 4.95;
  const grandTotal = total + shippingCost;

  const items = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product) return '';
    return `
      <div class="order-summary__item">
        <span class="order-summary__item-name">${product.emoji} ${product.name}</span>
        <span class="order-summary__item-qty">× ${item.quantity}</span>
        <span class="order-summary__item-price">${formatPrice(product.price * item.quantity)}</span>
      </div>
    `;
  }).join('');

  aside.innerHTML = `
    <h2 class="order-summary__title">🧾 Bestellübersicht</h2>
    ${items}
    <hr class="order-summary__divider" />
    <div class="order-summary__shipping">
      <span>Versand</span>
      <span class="${shippingCost === 0 ? 'order-summary__free-shipping' : ''}">
        ${shippingCost === 0 ? 'Kostenlos' : formatPrice(shippingCost)}
      </span>
    </div>
    <div class="order-summary__total">
      <span>Gesamt</span>
      <span>${formatPrice(grandTotal)}</span>
    </div>
  `;
}

/* ============================================================
   Checkout Validation & Form Handling
   ============================================================ */

/* Luhn algorithm – validates credit card number checksum */
function luhnCheck(cardNumber) {
  const digits = cardNumber.replace(/\s/g, '');
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

/* Validates that a MM/JJ expiry string is in the future */
function isExpiryInFuture(value) {
  const match = value.trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!match) return false;
  const now = new Date();
  const currentYear  = now.getFullYear() % 100; // two-digit year
  const currentMonth = now.getMonth() + 1;       // 1-based
  const expMonth = parseInt(match[1], 10);
  const expYear  = parseInt(match[2], 10);
  return expYear > currentYear || (expYear === currentYear && expMonth >= currentMonth);
}

const VALIDATORS = {
  firstName: (v) => v.trim().length >= 2 ? null : 'Bitte gib deinen Vornamen ein.',
  lastName:  (v) => v.trim().length >= 2 ? null : 'Bitte gib deinen Nachnamen ein.',
  email:     (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? null : 'Bitte gib eine gültige E-Mail-Adresse ein.',
  street:    (v) => v.trim().length >= 5 ? null : 'Bitte gib deine Straße und Hausnummer ein.',
  zip:       (v) => /^\d{5}$/.test(v.trim()) ? null : 'Bitte gib eine gültige 5-stellige PLZ ein.',
  city:      (v) => v.trim().length >= 2 ? null : 'Bitte gib deine Stadt ein.',
  cardNumber:(v) => {
    if (!/^\d{4}(\s\d{4}){3}$/.test(v.trim())) return 'Bitte gib eine gültige 16-stellige Kartennummer ein.';
    if (!luhnCheck(v))                           return 'Die Kartennummer ist ungültig.';
    return null;
  },
  cardExpiry:(v) => {
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v.trim())) return 'Format: MM/JJ';
    if (!isExpiryInFuture(v))                         return 'Die Karte ist abgelaufen.';
    return null;
  },
  cardCvv:   (v) => /^\d{3,4}$/.test(v.trim()) ? null : 'Bitte gib einen gültigen CVV ein.',
};

function setFieldError(fieldName, message) {
  const errorEl = document.getElementById('error-' + fieldName);
  const inputEl = document.querySelector(`[name="${fieldName}"]`);
  if (errorEl) errorEl.textContent = message || '';
  if (inputEl) {
    if (message) {
      inputEl.classList.add('input--error');
    } else {
      inputEl.classList.remove('input--error');
    }
  }
}

function clearAllErrors() {
  document.querySelectorAll('.field-error').forEach(el => { el.textContent = ''; });
  document.querySelectorAll('.input--error').forEach(el => el.classList.remove('input--error'));
}

function getSelectedPayment() {
  const checked = document.querySelector('input[name="payment"]:checked');
  return checked ? checked.value : null;
}

function validateCheckout() {
  clearAllErrors();

  const form = document.getElementById('checkout-form');
  let isValid = true;

  const fields = ['firstName', 'lastName', 'email', 'street', 'zip', 'city'];

  fields.forEach(field => {
    const input = form.querySelector(`[name="${field}"]`);
    if (!input) return;
    const error = VALIDATORS[field](input.value);
    if (error) {
      setFieldError(field, error);
      isValid = false;
    }
  });

  const payment = getSelectedPayment();
  if (!payment) {
    setFieldError('payment', 'Bitte wähle eine Zahlungsart.');
    isValid = false;
  } else if (payment === 'credit-card') {
    ['cardNumber', 'cardExpiry', 'cardCvv'].forEach(field => {
      const input = form.querySelector(`[name="${field}"]`);
      if (!input) return;
      const error = VALIDATORS[field](input.value);
      if (error) {
        setFieldError(field, error);
        isValid = false;
      }
    });
  }

  return isValid;
}

/* Format card number as user types: "1234 5678 9012 3456" */
function formatCardNumber(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 16);
  val = val.replace(/(\d{4})(?=\d)/g, '$1 ');
  input.value = val;
}

/* Format expiry as user types: "MM/JJ" */
function formatExpiry(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 4);
  if (val.length >= 3) {
    val = val.substring(0, 2) + '/' + val.substring(2);
  }
  input.value = val;
}

/* Toggle credit card fields based on selected payment */
function toggleCreditCardFields() {
  const section = document.getElementById('credit-card-fields');
  const payment = getSelectedPayment();
  if (!section) return;
  section.style.display = payment === 'credit-card' ? 'block' : 'none';
}

/* ============================================================
   Toast Notifications
   ============================================================ */

function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');
  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

/* ============================================================
   Initialisation
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartBadge();

  // Checkout form submit
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (cart.length === 0) {
        showToast('❌ Dein Warenkorb ist leer.', 'error');
        return;
      }

      if (!validateCheckout()) {
        showToast('❌ Bitte korrigiere die markierten Felder.', 'error');
        // Scroll to first error
        const firstError = checkoutForm.querySelector('.input--error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      // Simulate successful order
      const orderId = 'NN-' + Math.floor(Math.random() * 90000 + 10000);
      const confirmIdEl = document.getElementById('confirmation-order-id');
      if (confirmIdEl) confirmIdEl.textContent = 'Bestellnummer: ' + orderId;

      clearCart();
      showPage('confirmation');
    });

    // Payment method toggle
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
      radio.addEventListener('change', toggleCreditCardFields);
    });
    toggleCreditCardFields(); // initial state

    // Live card number formatting
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
      cardNumberInput.addEventListener('input', () => formatCardNumber(cardNumberInput));
    }

    // Live expiry formatting
    const cardExpiryInput = document.getElementById('card-expiry');
    if (cardExpiryInput) {
      cardExpiryInput.addEventListener('input', () => formatExpiry(cardExpiryInput));
    }
  }
});
