/* ===== CART SYSTEM ===== */

function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
  updateCartTotals();
}

function updateCartBadge() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

function addToCart(id, qty = 1, size = '', color = '') {
  const product = (window.PRODUCTS || []).find(p => p.id === id);
  if (!product) return;
  const cart = getCart();
  const key = `${id}-${size}-${color}`;
  const existing = cart.find(i => i.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ key, id, name: product.name, price: product.price, img: product.img, cat: product.cat, size, color, qty });
  }
  saveCart(cart);
  if (window.showToast) showToast(`${product.name} added to cart! 🛒`);

  // Animate cart icon
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.classList.add('cart-bounce');
    setTimeout(() => b.classList.remove('cart-bounce'), 400);
  });
}

function removeFromCart(key) {
  let cart = getCart().filter(i => i.key !== key);
  saveCart(cart);
  renderCartPage();
  if (window.showToast) showToast('Item removed from cart', 'error');
}

function updateQty(key, delta) {
  const cart = getCart();
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  renderCartPage();
}

function clearCart() {
  localStorage.removeItem('cart');
  updateCartBadge();
  renderCartPage();
}

function getCartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 1499 ? 0 : subtotal > 0 ? 149 : 0;
  const total = subtotal + shipping;
  return { subtotal, shipping, total, count: cart.length };
}

function updateCartTotals() {
  const { subtotal, shipping, total } = getCartTotals();
  const fmtEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const fmt = (v) => window.fmtINR ? window.fmtINR(v) : '₹' + v.toLocaleString('en-IN');
  fmtEl('cart-subtotal', fmt(subtotal));
  fmtEl('cart-shipping', shipping === 0 ? 'Free' : fmt(shipping));
  fmtEl('cart-total', fmt(total));
}

/* ===== RENDER CART PAGE ===== */
function renderCartPage() {
  const container = document.getElementById('cart-items-list');
  if (!container) return;
  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <div style="font-size:4rem;margin-bottom:16px;">🛒</div>
        <h3 style="margin-bottom:8px;">Your cart is empty</h3>
        <p>Add some products to get started!</p>
        <a href="shop.html" class="btn-primary" style="display:inline-flex;margin-top:20px;border-radius:99px;padding:12px 28px;">Shop Now →</a>
      </div>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item" data-key="${item.key}">
        <div class="cart-item-img">
          ${item.img
            ? `<img src="${item.img}" alt="${item.name}" loading="lazy">`
            : `<span style="font-size:2.5rem">${item.cat ? getCatEmojiLocal(item.cat) : '🛍️'}</span>`}
        </div>
        <div class="cart-item-info flex-1">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-variant">${[item.size && `Size: ${item.size}`, item.color && `Color: ${item.color}`].filter(Boolean).join(' · ')}</p>
          <p class="cart-item-price">${window.fmtINR ? fmtINR(item.price * item.qty) : '₹' + (item.price * item.qty).toLocaleString('en-IN')}</p>
        </div>
        <div class="cart-qty">
          <button class="cart-qty-btn" onclick="updateQty('${item.key}',-1)">−</button>
          <span>${item.qty}</span>
          <button class="cart-qty-btn" onclick="updateQty('${item.key}',1)">+</button>
        </div>
        <button class="cart-remove" onclick="removeFromCart('${item.key}')" title="Remove">🗑️</button>
      </div>`).join('');
  }

  updateCartTotals();
}

function getCatEmojiLocal(cat) {
  const map = { Footwear:'👟', Clothing:'👕', Accessories:'⌚', Bags:'🎒' };
  return map[cat] || '🛍️';
}

/* ===== WISHLIST PAGE ===== */
function renderWishlistPage() {
  const grid = document.getElementById('wishlist-grid');
  if (!grid) return;
  const ids = JSON.parse(localStorage.getItem('wishlist') || '[]');
  const products = (window.PRODUCTS || []).filter(p => ids.includes(p.id));
  if (products.length === 0) {
    grid.innerHTML = `<div style="text-align:center;padding:40px;color:var(--gray)">Your wishlist is empty. <a href="shop.html" style="color:var(--red)">Browse products →</a></div>`;
  } else {
    grid.innerHTML = products.map((p, i) => window.renderProductCard ? renderProductCard(p, i) : '').join('');
  }
}

/* ===== CHECKOUT ORDER SUMMARY ===== */
function renderCheckoutSummary() {
  const container = document.getElementById('checkout-order-items');
  if (!container) return;
  const cart = getCart();
  const { subtotal, shipping, total } = getCartTotals();
  container.innerHTML = cart.map(item => `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
      <div style="width:48px;height:48px;background:var(--black-3);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;flex-shrink:0;">
        ${item.img ? `<img src="${item.img}" style="max-width:100%;max-height:100%;object-fit:contain;" alt="">` : getCatEmojiLocal(item.cat)}
      </div>
      <div style="flex:1">
        <p style="font-weight:700;font-size:.875rem;">${item.name}</p>
        ${item.size ? `<p style="font-size:.75rem;color:var(--gray)">Size: ${item.size}</p>` : ''}
      </div>
      <span style="font-weight:700;font-size:.9rem;">×${item.qty} ${window.fmtINR ? fmtINR(item.price * item.qty) : '₹' + (item.price * item.qty).toLocaleString('en-IN')}</span>
    </div>`).join('') + `
    <hr class="summary-divider">
    <div class="summary-row"><span>Subtotal</span><strong>${window.fmtINR ? fmtINR(subtotal) : '₹' + subtotal.toLocaleString('en-IN')}</strong></div>
    <div class="summary-row"><span>Shipping</span><strong>${shipping === 0 ? 'Free' : (window.fmtINR ? fmtINR(shipping) : '₹' + shipping.toLocaleString('en-IN'))}</strong></div>
    <hr class="summary-divider">
    <div class="summary-row"><span class="summary-total">Total</span><strong class="summary-total">${window.fmtINR ? fmtINR(total) : '₹' + total.toLocaleString('en-IN')}</strong></div>`;
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderCartPage();
  renderWishlistPage();
  renderCheckoutSummary();

  // Coupon code
  const applyBtn = document.getElementById('apply-coupon');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const code = document.getElementById('coupon-input')?.value.toUpperCase();
      if (code === 'RED20') { showToast('Coupon applied! 20% off 🎉'); }
      else { showToast('Invalid coupon code', 'error'); }
    });
  }

  // Payment method selection
  document.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      opt.querySelector('input[type="radio"]').checked = true;
    });
  });
});

// Expose globally
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
window.clearCart = clearCart;
window.getCart = getCart;
window.getCartTotals = getCartTotals;
