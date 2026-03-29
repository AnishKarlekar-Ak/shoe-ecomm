/* ===== PRODUCTS DATA (Prices in INR ₹) ===== */
let PRODUCTS = [
  { id:1, name:'Red Runner X9', cat:'Footwear', price:10999, oldPrice:14999, rating:4.8, reviews:124, badge:'New', img:'images/products/red-runner-x9-side.png', gallery: ['images/products/red-runner-x9-side.png', 'images/products/red-runner-x9-top.png', 'images/products/red-runner-x9-front-back.png'], colors:[], sizes:['6','7','8','9','10','11'] },
  { id:2, name:'Stealth Hoodie', cat:'Clothing', price:7499, oldPrice:9999, rating:4.6, reviews:89, badge:'Sale', img:'images/products/product-2.png', colors:[], sizes:['XS','S','M','L','XL'] },
  { id:3, name:'RedCore Watch', cat:'Accessories', price:20999, oldPrice:27999, rating:4.9, reviews:211, badge:'Hot', img:'images/products/redcore-watch.png', gallery: ['images/products/redcore-watch.png', 'images/products/redcore-watch-side1.png', 'images/products/redcore-watch-side2.png'], colors:[], sizes:[] },
  { id:4, name:'Velocity Bag', cat:'Bags', price:12499, oldPrice:16999, rating:4.5, reviews:67, badge:'', img:'images/products/product-4.png', colors:[], sizes:[] },
  { id:5, name:'Flame Jacket', cat:'Clothing', price:16999, oldPrice:22999, rating:4.7, reviews:145, badge:'New', img:'images/products/product-5.png', colors:[], sizes:['S','M','L','XL','XXL'] },
  { id:6, name:'Casual Leather Lace-up', cat:'Footwear', price:6999, oldPrice:9499, rating:4.7, reviews:112, badge:'New', img:'images/products/casual-leather-side.png', gallery: ['images/products/casual-leather-side.png', 'images/products/casual-leather-front.png', 'images/products/casual-leather-back.png'], colors:[], sizes:['7','8','9','10'] },
  { id:7, name:'RedPro Tee', cat:'Clothing', price:3999, oldPrice:5799, rating:4.3, reviews:203, badge:'Sale', img:'images/products/redpro-tee.png', gallery: ['images/products/redpro-tee.png', 'images/products/redpro-tee-back.jpg', 'images/products/redpro-tee-front.jpg'], colors:[], sizes:['XS','S','M','L','XL','XXL'] },
  { id:8, name:'Urban Cap', cat:'Accessories', price:2499, oldPrice:3499, rating:4.6, reviews:92, badge:'', img:'images/products/urban-cap.png', gallery: ['images/products/urban-cap.png', 'images/products/urban-cap-2.png', 'images/products/urban-cap-3.png', 'images/products/urban-cap-4.png'], colors:[], sizes:['One Size'] },
  { id:9, name:'Rugged Terra Boots', cat:'Footwear', price:12999, oldPrice:18499, rating:4.8, reviews:156, badge:'Trending', img:'images/products/terra-boots-main.png', gallery: ['images/products/terra-boots-main.png', 'images/products/terra-boots-side.png', 'images/products/terra-boots-front.png'], colors:[], sizes:['7','8','9','10','11'] },
  { id:10, name:'Midnight Strider', cat:'Footwear', price:4999, oldPrice:6999, rating:4.5, reviews:112, badge:'', img:'images/products/midnight-strider-v2.png', gallery: ['images/products/midnight-strider-v2.png', 'images/products/midnight-strider-side-sq.png', 'images/products/midnight-strider-bottom-sq.png', 'images/products/midnight-strider-back-sq.png'], colors:[], sizes:['6','7','8','9','10'] },
  { id:11, name:'Titan Pro', cat:'Footwear', price:28999, oldPrice:34999, rating:5.0, reviews:28, badge:'Hot', img:'images/products/titan-pro-main.png', gallery: ['images/products/titan-pro-main.png', 'images/products/titan-pro-side.png', 'images/products/titan-pro-bottom-sq.png', 'images/products/titan-pro-back-sq.png'], colors:[], sizes:['8','9','10','11','12'] },
  { id:12, name:'Swift Neo', cat:'Footwear', price:3499, oldPrice:4999, rating:4.2, reviews:84, badge:'Sale', img:'images/products/swift-neo-v2.png', gallery: ['images/products/swift-neo-v2.png', 'images/products/swift-neo-top.png', 'images/products/swift-neo-side.png', 'images/products/swift-neo-back.png'], colors:[], sizes:['6','7','8','9'] },
  { id:13, name:'Polycotton Pink, Dark Green T-Shirt', cat:'Clothing', price:2500, oldPrice:null, rating:4.8, reviews:15, badge:'New', img:'images/products/polycotton-tshirt-original.jpg', gallery: ['images/products/polycotton-tshirt-original.jpg', 'images/products/polycotton-tshirt-packof2-back.png'], colors:[], sizes:['S','M','L','XL'] },
  { id:14, name:'WildHorn', cat:'Accessories', price:1200, oldPrice:1599, rating:4.5, reviews:42, badge:'New', img:'images/products/wildhorn-wallet.png', gallery: ['images/products/wildhorn-wallet.png', 'images/products/wildhorn-wallet-2.png', 'images/products/wildhorn-wallet-3.png', 'images/products/wildhorn-wallet-4.png', 'images/products/wildhorn-wallet-5.png'], colors:[], sizes:[] },
  { id:15, name:'Provogue ( Sunglasses )', cat:'Accessories', price:1500, oldPrice:2199, rating:4.7, reviews:56, badge:'New', img:'images/products/provogue-sunglasses.png', gallery: ['images/products/provogue-sunglasses.png', 'images/products/provogue-sunglasses-2.png', 'images/products/provogue-sunglasses-3.png', 'images/products/provogue-sunglasses-4.png', 'images/products/provogue-sunglasses-5.png'], colors:[], sizes:[] },
  { id:16, name:'Van Heusen ( Men cap )', cat:'Accessories', price:1780, oldPrice:2499, rating:4.8, reviews:34, badge:'New', img:'images/products/van-heusen-cap.png', gallery: ['images/products/van-heusen-cap.png', 'images/products/van-heusen-cap-2.png', 'images/products/van-heusen-cap-3.png', 'images/products/van-heusen-cap-4.png', 'images/products/van-heusen-cap-5.png'], colors:[], sizes:[] },
  { id:17, name:'WROGN (Printed USB Charging Port Reflective Strip Large Backpack with Rain Cover)', cat:'Bags', price:3500, oldPrice:4599, rating:4.9, reviews:84, badge:'Trending', img:'images/products/wrogn-backpack.png', gallery: ['images/products/wrogn-backpack.png', 'images/products/wrogn-backpack-2.png', 'images/products/wrogn-backpack-3.png', 'images/products/wrogn-backpack-4.png', 'images/products/wrogn-backpack-5.png', 'images/products/wrogn-backpack-6.png'], colors:[], sizes:[] },
  { id:18, name:'Skybags', cat:'Bags', price:6500, oldPrice:8999, rating:4.8, reviews:120, badge:'New', img:'images/products/skybags.png', gallery: ['images/products/skybags.png', 'images/products/skybags-2.png', 'images/products/skybags-3.png', 'images/products/skybags-4.png', 'images/products/skybags-5.jpg', 'images/products/skybags-6.png'], colors:[], sizes:[] },
  { id:19, name:'Provogue ( Azure Textured Hard-Sided Large Trolley Bag 121 L)', cat:'Bags', price:7000, oldPrice:10500, rating:4.8, reviews:45, badge:'New', img:'images/products/provogue-trolley.png', gallery: ['images/products/provogue-trolley.png', 'images/products/provogue-trolley-2.png', 'images/products/provogue-trolley-3.png', 'images/products/provogue-trolley-4.png', 'images/products/provogue-trolley-5.png', 'images/products/provogue-trolley-6.png'], colors:[], sizes:[] }
];

/* ===== INR FORMATTER ===== */
function fmtINR(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

/* ===== UTILS ===== */
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);
const on = (el, ev, fn) => el && el.addEventListener(ev, fn);

function idAsJsString(id) {
  return JSON.stringify(String(id));
}

/* ===== DARK MODE ===== */
function initDarkMode() {
  const btn = $('#dark-toggle');
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateDarkIcon(saved);
  on(btn, 'click', () => {
    const curr = document.documentElement.getAttribute('data-theme');
    const next = curr === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateDarkIcon(next);
  });
}
function updateDarkIcon(theme) {
  const btn = $('#dark-toggle');
  if (btn) btn.innerHTML = theme === 'dark'
    ? '<i class="fa-regular fa-sun" aria-hidden="true"></i>'
    : '<i class="fa-regular fa-moon" aria-hidden="true"></i>';
}

/* ===== LOADER ===== */
function initLoader() {
  const loader = $('#loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (typeof gsap !== 'undefined') {
        gsap.to(loader, { opacity: 0, duration: 0.5, onComplete: () => loader.style.display = 'none' });
      } else {
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.5s';
        setTimeout(() => loader.style.display = 'none', 500);
      }
    }, 1500);
  });
}

/* ===== NAVBAR ===== */
function initNavbar() {
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobile-menu');

  window.addEventListener('scroll', () => {
    navbar && navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateScrollProgress();
    updateBackTop();
  });

  on(hamburger, 'click', () => {
    hamburger.classList.toggle('open');
    mobileMenu && mobileMenu.classList.toggle('open');
  });

  // Close menu on link click
  $$('#mobile-menu a').forEach(a => on(a, 'click', () => {
    hamburger && hamburger.classList.remove('open');
    mobileMenu && mobileMenu.classList.remove('open');
  }));

  // Active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a, #mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });
}

/* ===== SCROLL PROGRESS ===== */
function updateScrollProgress() {
  const bar = $('#scroll-progress');
  if (!bar) return;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = total ? (window.scrollY / total * 100) + '%' : '0%';
}

/* ===== BACK TO TOP ===== */
function initBackTop() {
  const btn = $('#back-top');
  on(btn, 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
function updateBackTop() {
  const btn = $('#back-top');
  btn && btn.classList.toggle('visible', window.scrollY > 400);
}

/* ===== SEARCH ===== */
function initSearch() {
  const overlay = $('#search-overlay');
  const input = $('#search-input');
  const searchBtns = $$('.search-btn');
  const closeBtn = $('#search-close');

  searchBtns.forEach(btn => on(btn, 'click', () => {
    overlay && overlay.classList.add('active');
    setTimeout(() => input && input.focus(), 100);
  }));
  on(closeBtn, 'click', () => overlay && overlay.classList.remove('active'));
  on(overlay, 'click', e => { if (e.target === overlay) overlay.classList.remove('active'); });
  on(document, 'keydown', e => {
    if (e.key === 'Escape') overlay && overlay.classList.remove('active');
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); overlay && overlay.classList.add('active'); setTimeout(() => input && input.focus(), 100); }
  });
  on(input, 'input', () => {
    const q = input.value.toLowerCase().trim();
    if (!q) return;
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
    showSearchResults(matches, overlay);
  });
}
function showSearchResults(results, overlay) {
  let list = overlay.querySelector('.search-results');
  if (!list) { list = document.createElement('ul'); list.className = 'search-results'; list.style.cssText = 'list-style:none;padding:16px 0 0;max-height:300px;overflow-y:auto;'; overlay.querySelector('.search-box').after(list); }
  list.innerHTML = results.length ? results.map(p => `<li style="padding:10px 8px;border-bottom:1px solid rgba(255,255,255,0.06);cursor:pointer;" onclick="location.href='product.html?id=${encodeURIComponent(String(p.id))}'"><strong>${p.name}</strong> <span style="color:#888;font-size:.8rem;">— ${p.cat}</span> <span style="color:#e60000;font-weight:700;float:right;">${fmtINR(p.price)}</span></li>`).join('') : '<li style="padding:10px 8px;color:#888;">No products found.</li>';
}

/* ===== TOAST ===== */
function showToast(msg, type = 'success') {
  let container = $('#toast-container');
  if (!container) { container = document.createElement('div'); container.id = 'toast-container'; document.body.appendChild(container); }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${type === 'success' ? '<i class="fa-solid fa-circle-check" aria-hidden="true"></i>' : '<i class="fa-solid fa-circle-xmark" aria-hidden="true"></i>'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

/* ===== LAZY LOADING ===== */
function initLazyLoad() {
  const imgs = $$('img[data-src]');
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.src = e.target.dataset.src; e.target.removeAttribute('data-src'); o.unobserve(e.target); } });
  }, { threshold: 0.1 });
  imgs.forEach(img => obs.observe(img));
}

/* ===== PRODUCT CARD RENDER ===== */
function renderProductCard(p, index = 0) {
  const idLiteral = idAsJsString(p.id);
  const savings = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const imgHtml = p.img
    ? `<img src="${p.img}" alt="${p.name}" loading="lazy" class="main-card-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
       <div class="product-img-placeholder" style="display:none;align-items:center;justify-content:center;height:100%;font-size:4rem;">${getCatEmoji(p.cat)}</div>`
    : `<div class="product-img-placeholder" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:4rem;">${getCatEmoji(p.cat)}</div>`;

  const colorHtml = (p.colors && p.colors.length) ? `
    <div class="card-colors">
      ${p.colors.map(c => `<span class="card-color-dot" style="background:${c}" onclick="event.preventDefault(); event.stopPropagation();"></span>`).join('')}
    </div>` : '';

  return `
  <div class="product-card" style="animation-delay:${index * 0.07}s" data-id="${String(p.id)}" onclick="window.location.href='product.html?id=${encodeURIComponent(String(p.id))}'">
    <div class="product-img">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      ${imgHtml}
      <button class="product-wishlist" onclick="event.stopPropagation(); toggleWishlist(${idLiteral}, this)" title="Wishlist" aria-label="Add to wishlist">♡</button>
      <div class="product-actions">
        <button class="quick-btn" onclick="event.stopPropagation(); openQuickView(${idLiteral})">Quick View</button>
        <button class="quick-btn" onclick="event.stopPropagation(); addToCart(${idLiteral})">Add to Cart</button>
      </div>
    </div>
    <div class="product-info">
      <p class="product-cat">${p.cat}</p>
      <p class="product-name">${p.name}</p>
      <div class="product-rate">
        <span class="stars">${renderStars(p.rating)}</span>
        <span class="rate-count">(${p.reviews})</span>
      </div>
      ${colorHtml}
      ${p.badge === 'New' ? `<div class="delivery-info"><span><i class="fa-solid fa-bolt" aria-hidden="true"></i></span> 30 Min Delivery</div>` : ''}
      <div class="product-price">
        <span class="price-current">${fmtINR(p.price)}</span>
        ${p.oldPrice ? `<span class="price-old">${fmtINR(p.oldPrice)}</span><span class="price-save">-${savings}%</span>` : ''}
      </div>
      <button class="add-cart-btn btn-ripple" onclick="event.stopPropagation(); addToCart(${idLiteral})">Add to Cart</button>
    </div>
  </div>`;
}

function getCatEmoji(cat) {
  const map = {
    Footwear: '<i class="fa-solid fa-shoe-prints" aria-hidden="true"></i>',
    Clothing: '<i class="fa-solid fa-shirt" aria-hidden="true"></i>',
    Accessories: '<i class="fa-regular fa-clock" aria-hidden="true"></i>',
    Bags: '<i class="fa-solid fa-briefcase" aria-hidden="true"></i>'
  };
  return map[cat] || '<i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>';
}

function renderStars(rating) {
  const full = Math.max(0, Math.floor(Number(rating) || 0));
  const empty = Math.max(0, 5 - full);
  return `${'<i class="fa-solid fa-star" aria-hidden="true"></i>'.repeat(full)}${'<i class="fa-regular fa-star" aria-hidden="true"></i>'.repeat(empty)}`;
}

/* ===== HOME PAGE PRODUCTS ===== */
function renderHomeProducts() {
  const grid = $('#featured-products');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.slice(0, 4).map((p, i) => renderProductCard(p, i)).join('');
  const trending = $('#trending-products');
  if (trending) trending.innerHTML = PRODUCTS.slice(4).map((p, i) => renderProductCard(p, i)).join('');
}

async function hydrateProductsFromApi() {
  if (!window.ApiClient) return;
  try {
    const apiProducts = await window.ApiClient.fetchProducts();
    if (Array.isArray(apiProducts) && apiProducts.length > 0) {
      PRODUCTS = apiProducts;
      window.PRODUCTS = PRODUCTS;
    }
  } catch (_error) {
    // Keep local fallback data when backend is unavailable.
  } finally {
    // Notify page-specific scripts (shop/cart/product) that product data is available.
    window.dispatchEvent(new CustomEvent('products:updated'));
  }
}

/* ===== WISHLIST ===== */
function getWishlist() { return JSON.parse(localStorage.getItem('wishlist') || '[]'); }
function saveWishlist(w) { localStorage.setItem('wishlist', JSON.stringify(w)); }
function toggleWishlist(id, btn) {
  const normalizedId = String(id);
  let w = getWishlist().map((item) => String(item));
  const idx = w.indexOf(normalizedId);
  if (idx === -1) { w.push(normalizedId); btn.textContent = '♥'; btn.classList.add('active'); showToast('Added to wishlist!'); }
  else { w.splice(idx, 1); btn.textContent = '♡'; btn.classList.remove('active'); showToast('Removed from wishlist', 'error'); }
  saveWishlist(w);
  btn.classList.add('wishlist-active-anim');
  setTimeout(() => btn.classList.remove('wishlist-active-anim'), 400);
}

/* ===== QUICK VIEW MODAL ===== */
function openQuickView(id) {
  const p = PRODUCTS.find(x => String(x.id) === String(id));
  if (!p) return;
  const modal = $('#quick-view-modal');
  if (!modal) return;
  const idLiteral = idAsJsString(p.id);
  const savings = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const imgContent = p.img
    ? `<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:contain;transform:scale(1.2);" onerror="this.style.display='none';this.nextSibling.style.display='flex'">
       <div style="display:none;align-items:center;justify-content:center;font-size:5rem;">${getCatEmoji(p.cat)}</div>`
    : `<div style="font-size:5rem;">${getCatEmoji(p.cat)}</div>`;
  modal.querySelector('.modal-body').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start">
      <div style="background:var(--black-3);border-radius:12px;aspect-ratio:1;overflow:hidden;display:flex;align-items:center;justify-content:center;">${imgContent}</div>
      <div>
        <p style="color:var(--red);font-size:.75rem;letter-spacing:2px;text-transform:uppercase;margin-bottom:6px;">${p.cat}</p>
        <h3 style="font-size:1.3rem;font-weight:900;margin-bottom:12px;">${p.name}</h3>
        <div style="margin-bottom:16px;">
          <span style="font-size:1.5rem;font-weight:900;">${fmtINR(p.price)}</span>
          ${p.oldPrice ? `<span style="color:#888;text-decoration:line-through;margin-left:10px;">${fmtINR(p.oldPrice)}</span><span style="color:#22c55e;font-weight:700;margin-left:8px;">-${savings}%</span>` : ''}
        </div>
        ${p.sizes.length ? `<p style="font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Size</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">${p.sizes.map(s => `<button class="size-btn" onclick="this.parentNode.querySelectorAll('.size-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">${s}</button>`).join('')}</div>` : ''}
        <button class="add-cart-btn btn-ripple" onclick="addToCart(${idLiteral});closeModal()" style="margin-top:8px;">Add to Cart</button>
        <a href="product.html?id=${encodeURIComponent(String(p.id))}" class="btn-secondary" style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px;border-radius:8px;padding:10px;">View Full Details →</a>
      </div>
    </div>`;
  modal.classList.add('active');
}
function closeModal() {
  $$('.modal-overlay').forEach(m => m.classList.remove('active'));
}

/* ===== RIPPLE EFFECT ===== */
document.addEventListener('click', e => {
  const btn = e.target.closest('.btn-ripple');
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const r = document.createElement('span');
  const size = Math.max(rect.width, rect.height);
  r.className = 'ripple-circle';
  r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;top:${e.clientY - rect.top - size/2}px;`;
  btn.appendChild(r);
  setTimeout(() => r.remove(), 700);
});

/* ===== SCROLL REVEAL (CSS fallback) ===== */
function initScrollReveal() {
  const els = $$('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', async () => {
  initDarkMode();
  initLoader();
  initNavbar();
  initBackTop();
  initSearch();
  initLazyLoad();
  initScrollReveal();
  await hydrateProductsFromApi();
  renderHomeProducts();

  // Modal close buttons
  $$('.modal-close-btn').forEach(btn => on(btn, 'click', closeModal));
  $$('.modal-overlay').forEach(overlay => on(overlay, 'click', e => { if (e.target === overlay) closeModal(); }));
});

// Expose helpers globally
window.PRODUCTS = PRODUCTS;
window.fmtINR = fmtINR;
window.showToast = showToast;
window.toggleWishlist = toggleWishlist;
window.openQuickView = openQuickView;
window.closeModal = closeModal;
window.renderProductCard = renderProductCard;
window.getCatEmoji = getCatEmoji;
