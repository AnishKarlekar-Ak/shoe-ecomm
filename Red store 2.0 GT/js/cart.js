/* ===== CART SYSTEM (API-FIRST WITH LOCAL FALLBACK) ===== */

const LOCAL_CART_KEY = 'cart';
let cachedCart = JSON.parse(localStorage.getItem(LOCAL_CART_KEY) || '[]');

function hasApiAuth() {
  return Boolean(window.ApiClient && window.ApiClient.getToken && window.ApiClient.getToken());
}

function normalizeCartItem(item) {
  return {
    key: item.key || `${item.id}-${item.size || ''}-${item.color || ''}`,
    id: item.id,
    name: item.name,
    price: Number(item.price) || 0,
    img: item.img || item.image || '',
    cat: item.cat || item.category || '',
    size: item.size || '',
    color: item.color || '',
    qty: Math.max(1, Number(item.qty) || 1),
    inStock: item.inStock !== false
  };
}

function getCart() {
  return cachedCart;
}

function persistLocalCart(cart) {
  cachedCart = cart.map(normalizeCartItem);
  localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(cachedCart));
}

async function refreshCart() {
  if (!hasApiAuth()) {
    cachedCart = JSON.parse(localStorage.getItem(LOCAL_CART_KEY) || '[]').map(normalizeCartItem);
    updateCartBadge();
    renderCartPage();
    renderCheckoutSummary();
    return cachedCart;
  }

  try {
    const items = await window.ApiClient.getCartItems();
    cachedCart = items.map(normalizeCartItem);
    updateCartBadge();
    renderCartPage();
    renderCheckoutSummary();
    return cachedCart;
  } catch (_error) {
    cachedCart = JSON.parse(localStorage.getItem(LOCAL_CART_KEY) || '[]').map(normalizeCartItem);
    updateCartBadge();
    renderCartPage();
    renderCheckoutSummary();
    return cachedCart;
  }
}

function updateCartBadge() {
  const count = cachedCart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-badge').forEach((b) => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

async function resolveProductById(id) {
  const targetId = String(id);

  let product = (window.PRODUCTS || []).find((p) => String(p.id) === targetId);
  if (product) return product;

  const currentProduct = window.__currentViewedProduct;
  if (currentProduct && String(currentProduct.id) === targetId) {
    return currentProduct;
  }

  if (window.ApiClient && window.ApiClient.fetchProductById) {
    try {
      product = await window.ApiClient.fetchProductById(targetId);
      if (product) return product;
    } catch (_error) {
      // Ignore and fall through to null.
    }
  }

  return null;
}

async function addToCart(id, qty = 1, size = '', color = '') {
  const product = await resolveProductById(id);
  if (!product) {
    if (window.showToast) showToast('Product unavailable right now', 'error');
    return false;
  }

  if (hasApiAuth()) {
    try {
      const items = await window.ApiClient.addCartItem({
        productId: String(id),
        qty: Number(qty) || 1,
        size,
        color
      });
      cachedCart = items.map(normalizeCartItem);
    } catch (_error) {
      if (window.showToast) showToast('Could not add to server cart', 'error');
      return false;
    }
  } else {
    const key = `${id}-${size}-${color}`;
    const existing = cachedCart.find((i) => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cachedCart.push({
        key,
        id,
        name: product.name,
        price: product.price,
        img: product.img || product.image,
        cat: product.cat || product.category,
        size,
        color,
        qty
      });
    }
    persistLocalCart(cachedCart);
  }

  updateCartBadge();
  renderCartPage();
  renderCheckoutSummary();
  if (window.showToast) showToast(`${product.name} added to cart!`);
  return true;
}

async function removeFromCart(key) {
  const item = cachedCart.find((i) => i.key === key);
  if (!item) return;

  if (hasApiAuth()) {
    try {
      const items = await window.ApiClient.removeCartItem({
        productId: String(item.id),
        size: item.size || '',
        color: item.color || ''
      });
      cachedCart = items.map(normalizeCartItem);
    } catch (_error) {
      if (window.showToast) showToast('Could not remove item', 'error');
      return;
    }
  } else {
    cachedCart = cachedCart.filter((i) => i.key !== key);
    persistLocalCart(cachedCart);
  }

  updateCartBadge();
  renderCartPage();
  renderCheckoutSummary();
}

async function updateQty(key, delta) {
  const item = cachedCart.find((i) => i.key === key);
  if (!item) return;

  const nextQty = Math.max(1, item.qty + delta);

  if (hasApiAuth()) {
    try {
      const items = await window.ApiClient.updateCartItem({
        productId: String(item.id),
        size: item.size || '',
        color: item.color || '',
        qty: nextQty
      });
      cachedCart = items.map(normalizeCartItem);
    } catch (_error) {
      if (window.showToast) showToast('Could not update quantity', 'error');
      return;
    }
  } else {
    item.qty = nextQty;
    persistLocalCart(cachedCart);
  }

  updateCartBadge();
  renderCartPage();
  renderCheckoutSummary();
}

async function clearCart() {
  if (hasApiAuth()) {
    try {
      const items = await window.ApiClient.clearCart();
      cachedCart = items.map(normalizeCartItem);
    } catch (_error) {
      if (window.showToast) showToast('Could not clear server cart', 'error');
      return;
    }
  } else {
    cachedCart = [];
    persistLocalCart(cachedCart);
  }

  updateCartBadge();
  renderCartPage();
  renderCheckoutSummary();
}

function getCartTotals() {
  const subtotal = cachedCart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 1499 ? 0 : subtotal > 0 ? 149 : 0;
  const total = subtotal + shipping;
  return { subtotal, shipping, total, count: cachedCart.length };
}

function updateCartTotals() {
  const { subtotal, shipping, total } = getCartTotals();
  const fmtEl = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  const fmt = (v) => (window.fmtINR ? window.fmtINR(v) : '₹' + v.toLocaleString('en-IN'));
  fmtEl('cart-subtotal', fmt(subtotal));
  fmtEl('cart-shipping', shipping === 0 ? 'Free' : fmt(shipping));
  fmtEl('cart-total', fmt(total));
}

function renderCartPage() {
  const container = document.getElementById('cart-items-list');
  if (!container) return;

  if (cachedCart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <div style="font-size:4rem;margin-bottom:16px;"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i></div>
        <h3 style="margin-bottom:8px;">Your cart is empty</h3>
        <p>Add some products to get started!</p>
        <a href="shop.html" class="btn-primary" style="display:inline-flex;margin-top:20px;border-radius:99px;padding:12px 28px;">Shop Now →</a>
      </div>`;
  } else {
    container.innerHTML = cachedCart.map((item) => `
      <div class="cart-item" data-key="${item.key}">
        <div class="cart-item-img">
          ${item.img ? `<img src="${item.img}" alt="${item.name}" loading="lazy">` : `<span style="font-size:2.5rem">${item.cat ? getCatEmojiLocal(item.cat) : '<i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>'}</span>`}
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
        <button class="cart-remove" onclick="removeFromCart('${item.key}')" title="Remove"><i class="fa-regular fa-trash-can" aria-hidden="true"></i></button>
      </div>`).join('');
  }

  updateCartTotals();
}

function getCatEmojiLocal(cat) {
  const map = {
    Footwear: '<i class="fa-solid fa-shoe-prints" aria-hidden="true"></i>',
    Clothing: '<i class="fa-solid fa-shirt" aria-hidden="true"></i>',
    Accessories: '<i class="fa-regular fa-clock" aria-hidden="true"></i>',
    Bags: '<i class="fa-solid fa-briefcase" aria-hidden="true"></i>'
  };
  return map[cat] || '<i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>';
}

function renderWishlistPage() {
  const grid = document.getElementById('wishlist-grid');
  if (!grid) return;
  const ids = JSON.parse(localStorage.getItem('wishlist') || '[]');
  const products = (window.PRODUCTS || []).filter((p) => ids.includes(p.id) || ids.includes(Number(p.id)));
  if (products.length === 0) {
    grid.innerHTML = `<div style="text-align:center;padding:40px;color:var(--gray)">Your wishlist is empty. <a href="shop.html" style="color:var(--red)">Browse products →</a></div>`;
  } else {
    grid.innerHTML = products.map((p, i) => (window.renderProductCard ? renderProductCard(p, i) : '')).join('');
  }
}

function renderCheckoutSummary() {
  const container = document.getElementById('checkout-order-items');
  if (!container) return;

  const { subtotal, shipping, total } = getCartTotals();
  container.innerHTML = cachedCart.map((item) => `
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

document.addEventListener('DOMContentLoaded', async () => {
  await refreshCart();
  renderWishlistPage();

  const applyBtn = document.getElementById('apply-coupon');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const code = document.getElementById('coupon-input')?.value.toUpperCase();
      if (code === 'RED20') {
        showToast('Coupon applied! 20% off');
      } else {
        showToast('Invalid coupon code', 'error');
      }
    });
  }

  document.querySelectorAll('.payment-option').forEach((opt) => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach((o) => o.classList.remove('selected'));
      opt.classList.add('selected');
      const radio = opt.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    });
  });

  // Keep page-level cart/wishlist blocks fresh when products are hydrated from API.
  window.addEventListener('products:updated', () => {
    renderWishlistPage();
    renderCartPage();
  });
});

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
window.clearCart = clearCart;
window.getCart = getCart;
window.getCartTotals = getCartTotals;
window.refreshCart = refreshCart;
