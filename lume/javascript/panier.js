let discountApplied = false;
let discountRate    = 0;

function getCart()       { return JSON.parse(localStorage.getItem('cart')) || []; }
function saveCart(cart)  { localStorage.setItem('cart', JSON.stringify(cart)); }
function calcSubtotal(c) { return c.reduce((s, i) => s + i.price * i.quantity, 0); }
function fmt(n)          { return '€' + n.toFixed(2); }

function redirectToProduct(id) { window.location.href = `product.html?id=${id}`; }

function removeProduct(id) {
  saveCart(getCart().filter(i => i.id !== id));
  displayCart();
}

function updateQuantity(id, val) {
  let cart = getCart();
  const idx = cart.findIndex(i => i.id === id);
  if (idx !== -1) { cart[idx].quantity = Math.max(1, parseInt(val) || 1); saveCart(cart); displayCart(); }
}

function displayCart() {
  const container = document.getElementById('cartItems');
  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">◇</div>
        <p>Your cart is empty</p>
        <a href="home.html" class="btn btn-primary" style="text-decoration:none;display:inline-block;">Discover our jewellery</a>
      </div>`;
    updateSummary(0);
    return;
  }

  container.innerHTML = '';
  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${item.img}" alt="${item.name}" onclick="redirectToProduct(${item.id})">
      <div class="item-info">
        <p class="collection">${item.collections}</p>
        <h3>${item.name}</h3>
        <p class="unit-price">${fmt(item.price)} / piece</p>
        <div class="qty-controls">
          <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
          <input type="number" value="${item.quantity}" min="1" max="99"
            onchange="updateQuantity(${item.id}, this.value)">
          <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
        </div>
      </div>
      <div class="item-right">
        <span class="item-total">${fmt(item.price * item.quantity)}</span>
        <button class="remove-btn" onclick="removeProduct(${item.id})">Remove</button>
      </div>`;
    container.appendChild(el);
  });

  updateSummary(calcSubtotal(cart));
}

function updateSummary(subtotal) {
  const discount = discountApplied ? subtotal * discountRate : 0;
  document.getElementById('subtotalDisplay').textContent = fmt(subtotal);
  document.getElementById('totalDisplay').textContent    = fmt(subtotal - discount);
  const row = document.getElementById('discountRow');
  if (discountApplied && discount > 0) {
    row.style.display = 'flex';
    document.getElementById('discountDisplay').textContent = '−' + fmt(discount);
  } else {
    row.style.display = 'none';
  }
}

function applyPromoCode() {
  const code     = document.getElementById('promoCode').value.trim().toUpperCase();
  const feedback = document.getElementById('promoFeedback');
  if (code === 'LUME20') {
    discountApplied = true; discountRate = 0.20;
    feedback.textContent = '✦ Code applied — 20% discount activated';
    feedback.className   = 'promo-feedback success';
  } else {
    discountApplied = false; discountRate = 0;
    feedback.textContent = 'Invalid code. Try LUME20';
    feedback.className   = 'promo-feedback error';
  }
  updateSummary(calcSubtotal(getCart()));
}

document.addEventListener('DOMContentLoaded', displayCart);
