/* ===== AUTH SYSTEM ===== */

/* ---- Helpers ---- */
const authGet = k => localStorage.getItem(k);
const authSet = (k, v) => localStorage.setItem(k, v);

function getUsers() { return JSON.parse(localStorage.getItem('rs_users') || '[]'); }
function saveUsers(users) { localStorage.setItem('rs_users', JSON.stringify(users)); }
function getSession() { return JSON.parse(localStorage.getItem('rs_session') || 'null'); }
function setSession(user) { localStorage.setItem('rs_session', JSON.stringify(user)); }
function clearSession() { localStorage.removeItem('rs_session'); }

/* ---- Validation Helpers ---- */
function isEmail(str) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str); }
function isPhone(str) { return /^\+?[\d\s\-]{7,15}$/.test(str); }
function passwordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

function showFieldError(field, msg) {
  field.classList.add('error');
  const err = field.parentElement.querySelector('.error-msg');
  if (err) { err.textContent = msg; err.classList.add('show'); }
}
function clearFieldError(field) {
  field.classList.remove('error');
  const err = field.parentElement.querySelector('.error-msg');
  if (err) err.classList.remove('show');
}
function clearAllErrors(form) {
  form.querySelectorAll('.form-control').forEach(clearFieldError);
}

/* ---- Password Strength Bar ---- */
function initPasswordStrength() {
  const pwField = document.getElementById('password');
  const bar = document.getElementById('strength-fill');
  const label = document.getElementById('strength-label');
  if (!pwField || !bar) return;
  const colors = ['', '#ef4444', '#f97316', '#eab308', '#22c55e'];
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  pwField.addEventListener('input', () => {
    const s = passwordStrength(pwField.value);
    bar.style.width = (s / 4 * 100) + '%';
    bar.style.background = colors[s] || '#888';
    if (label) label.textContent = labels[s] || '';
  });
}

/* ---- Toggle Password Visibility ---- */
function initPasswordToggle() {
  document.querySelectorAll('.pw-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const field = document.getElementById(btn.dataset.target);
      if (!field) return;
      field.type = field.type === 'password' ? 'text' : 'password';
      btn.textContent = field.type === 'password' ? '👁️' : '🙈';
    });
  });
}

/* ---- LOGIN ---- */
function initLoginForm() {
  const form = document.getElementById('login-form');
  if (!form) return;

  // Pre-fill if remembered
  const remembered = authGet('rs_remember');
  if (remembered) {
    const data = JSON.parse(remembered);
    const emailEl = form.querySelector('#login-email');
    const rememberEl = form.querySelector('#remember');
    if (emailEl) emailEl.value = data.email;
    if (rememberEl) rememberEl.checked = true;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearAllErrors(form);
    let valid = true;
    const emailEl = form.querySelector('#login-email');
    const pwEl = form.querySelector('#login-password');
    const rememberEl = form.querySelector('#remember');

    if (!emailEl.value.trim()) { showFieldError(emailEl, 'Email is required'); valid = false; }
    else if (!isEmail(emailEl.value)) { showFieldError(emailEl, 'Enter a valid email'); valid = false; }
    if (!pwEl.value.trim()) { showFieldError(pwEl, 'Password is required'); valid = false; }

    if (!valid) return;

    const users = getUsers();
    const user = users.find(u => u.email === emailEl.value.trim() && u.password === pwEl.value);
    if (!user) {
      showFieldError(pwEl, 'Invalid email or password');
      if (window.showToast) showToast('Login failed. Check your credentials.', 'error');
      return;
    }

    // Remember me
    if (rememberEl && rememberEl.checked) {
      authSet('rs_remember', JSON.stringify({ email: user.email }));
    } else {
      localStorage.removeItem('rs_remember');
    }

    setSession(user);
    if (window.showToast) showToast(`Welcome back, ${user.name}! 👋`);
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
  });
}

/* ---- SIGNUP ---- */
function initSignupForm() {
  const form = document.getElementById('signup-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearAllErrors(form);
    let valid = true;

    const nameEl = form.querySelector('#fullname');
    const emailEl = form.querySelector('#email');
    const phoneEl = form.querySelector('#phone');
    const pwEl = form.querySelector('#password');
    const confirmEl = form.querySelector('#confirm-password');
    const termsEl = form.querySelector('#terms');

    if (!nameEl.value.trim() || nameEl.value.trim().length < 2) { showFieldError(nameEl, 'Enter your full name'); valid = false; }
    if (!emailEl.value.trim()) { showFieldError(emailEl, 'Email is required'); valid = false; }
    else if (!isEmail(emailEl.value)) { showFieldError(emailEl, 'Enter a valid email'); valid = false; }
    if (phoneEl && phoneEl.value.trim() && !isPhone(phoneEl.value)) { showFieldError(phoneEl, 'Enter a valid phone number'); valid = false; }
    if (!pwEl.value.trim()) { showFieldError(pwEl, 'Password is required'); valid = false; }
    else if (pwEl.value.length < 6) { showFieldError(pwEl, 'Password must be at least 6 characters'); valid = false; }
    if (!confirmEl.value.trim()) { showFieldError(confirmEl, 'Please confirm your password'); valid = false; }
    else if (pwEl.value !== confirmEl.value) { showFieldError(confirmEl, 'Passwords do not match'); valid = false; }
    if (termsEl && !termsEl.checked) { if (window.showToast) showToast('Please accept the terms', 'error'); valid = false; }

    if (!valid) return;

    const users = getUsers();
    if (users.find(u => u.email === emailEl.value.trim())) {
      showFieldError(emailEl, 'Email already registered');
      return;
    }

    const newUser = {
      id: Date.now(),
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      phone: phoneEl ? phoneEl.value.trim() : '',
      password: pwEl.value,
      joined: new Date().toISOString(),
      orders: [],
      addresses: []
    };
    users.push(newUser);
    saveUsers(users);
    setSession(newUser);
    if (window.showToast) showToast(`Account created! Welcome, ${newUser.name}! 🎉`);
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
  });

  // Live validation on blur
  form.querySelectorAll('.form-control').forEach(field => {
    field.addEventListener('blur', () => { if (field.value.trim()) clearFieldError(field); });
  });
}

/* ---- DASHBOARD ---- */
function initDashboard() {
  const session = getSession();
  if (!session) {
    window.location.href = 'login.html';
    return;
  }

  // Fill profile info
  const nameEls = document.querySelectorAll('.dash-username, #profile-name-display');
  nameEls.forEach(el => el && (el.textContent = session.name));
  const emailEls = document.querySelectorAll('.dash-email, #profile-email-display');
  emailEls.forEach(el => el && (el.textContent = session.email));

  // Fill profile form
  const nameField = document.getElementById('profile-fullname');
  const emailField = document.getElementById('profile-email');
  const phoneField = document.getElementById('profile-phone');
  if (nameField) nameField.value = session.name;
  if (emailField) emailField.value = session.email;
  if (phoneField) phoneField.value = session.phone || '';

  // Tab switching
  const tabBtns = document.querySelectorAll('.dash-tab-btn');
  const panels = document.querySelectorAll('.dash-panel');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.panel);
      if (target) target.classList.add('active');
    });
  });

  // Logout
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      clearSession();
      if (window.showToast) showToast('Logged out successfully');
      setTimeout(() => { window.location.href = 'index.html'; }, 600);
    });
  }

  // Profile update
  const profileForm = document.getElementById('profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', e => {
      e.preventDefault();
      session.name = nameField ? nameField.value : session.name;
      session.phone = phoneField ? phoneField.value : session.phone;
      setSession(session);
      const users = getUsers();
      const idx = users.findIndex(u => u.id === session.id);
      if (idx > -1) { users[idx] = { ...users[idx], ...session }; saveUsers(users); }
      if (window.showToast) showToast('Profile updated successfully! ✅');
    });
  }

  // Render wishlist tab
  if (typeof renderWishlistPage === 'function') renderWishlistPage();

  // Render Addresses
  renderAddresses(session);

  // Render Real Orders & Analytics
  renderUserOrders(session);
  renderUserAnalytics(session);

  // Load navbar into auth-aware state
  document.querySelectorAll('#login-nav-link').forEach(el => {
    el.textContent = session.name.split(' ')[0];
    el.href = 'dashboard.html';
  });
}

function renderUserOrders(session) {
  const ordersTable = document.getElementById('orders-tbody');
  if (!ordersTable) return;

  const orders = session.orders || [];
  if (orders.length === 0) {
    ordersTable.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--gray)">No orders yet. <a href="shop.html" style="color:var(--red)">Start shopping →</a></td></tr>`;
    return;
  }

  // Sort by date desc
  const sortedOrders = orders.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
  
  let html = '';
  let currentMonth = '';

  sortedOrders.forEach(o => {
    const date = new Date(o.date);
    const monthYear = date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    
    if (monthYear !== currentMonth) {
      currentMonth = monthYear;
      html += `<tr class="order-month-header"><td colspan="6">${currentMonth}</td></tr>`;
    }

    html += `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
        <td>${o.items.reduce((sum, i) => sum + i.qty, 0)} items</td>
        <td><strong>${window.fmtINR ? fmtINR(o.total) : '₹' + o.total.toLocaleString('en-IN')}</strong></td>
        <td><span class="status-badge status-${o.status.toLowerCase()}">${o.status}</span></td>
        <td><a href="#" style="color:var(--red);font-size:.85rem;" onclick="showToast('Order details coming soon!')">View →</a></td>
      </tr>`;
  });

  ordersTable.innerHTML = html;
}

function updateAnalyticsFilter() {
  const range = document.getElementById('insights-range').value;
  const session = getSession();
  if (session) renderUserAnalytics(session, range);
}

function renderUserAnalytics(session, range = 'all') {
  const container = document.getElementById('analytics-container');
  if (!container) return;

  let orders = session.orders || [];
  const now = new Date();

  if (range !== 'all') {
    const days = parseInt(range);
    const cutoff = new Date();
    cutoff.setDate(now.getDate() - days);
    orders = orders.filter(o => new Date(o.date) >= cutoff);
  }

  if (orders.length === 0) {
    container.innerHTML = `<div class="empty-analytics">No data available for this period. 🛍️</div>`;
    document.getElementById('trend-section').style.display = 'none';
    return;
  }

  // Reset display
  document.getElementById('trend-section').style.display = 'block';

  // Calculate stats
  const catCounts = {};
  let totalSpent = 0;
  let totalItems = 0;

  orders.forEach(order => {
    totalSpent += order.total;
    order.items.forEach(item => {
      totalItems += item.qty;
      const cat = item.cat || 'Other';
      catCounts[cat] = (catCounts[cat] || 0) + item.qty;
    });
  });

  const sortedCats = Object.entries(catCounts).sort((a, b) => b[1] - a[1]);
  const mostLoved = sortedCats[0] ? sortedCats[0][0] : 'N/A';
  const mostLovedEmoji = { Footwear:'👟', Clothing:'👕', Accessories:'⌚', Bags:'🎒' }[mostLoved] || '🛍️';

  container.innerHTML = `
    <div class="stats-grid-mini">
      <div class="stat-card-mini">
        <span class="stat-label-mini">Total Spent</span>
        <span class="stat-val-mini">${window.fmtINR ? fmtINR(totalSpent) : '₹' + totalSpent.toLocaleString('en-IN')}</span>
      </div>
      <div class="stat-card-mini">
        <span class="stat-label-mini">Items Ordered</span>
        <span class="stat-val-mini">${totalItems}</span>
      </div>
      <div class="stat-card-mini highlight">
        <span class="stat-label-mini">Most Loved</span>
        <span class="stat-val-mini">${mostLovedEmoji} ${mostLoved}</span>
      </div>
    </div>
    
    <div class="cat-breakdown">
      <h3 style="font-size:0.9rem;margin-bottom:16px;font-weight:700;">Category Breakdown</h3>
      ${sortedCats.map(([cat, count]) => {
        const percent = Math.round((count / totalItems) * 100);
        return `
          <div class="cat-bar-item">
            <div class="cat-bar-info">
              <span>${cat}</span>
              <span>${count} items (${percent}%)</span>
            </div>
            <div class="cat-bar-bg">
              <div class="cat-bar-fill" style="width: ${percent}%"></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  renderSpendingTrend(session.orders || []); // Trend always uses all orders for perspective
}

function renderSpendingTrend(allOrders) {
  const container = document.getElementById('trend-container');
  if (!container) return;

  // Group by Month Year
  const monthlyData = {};
  allOrders.forEach(o => {
    const d = new Date(o.date);
    const key = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
    monthlyData[key] = (monthlyData[key] || 0) + o.total;
  });

  const months = Object.keys(monthlyData).sort((a, b) => {
    const [ma, ya] = a.split(' ');
    const [mb, yb] = b.split(' ');
    return new Date(`${ma} 20${ya}`) - new Date(`${mb} 20${yb}`);
  });

  if (months.length === 0) return;

  const maxSpend = Math.max(...Object.values(monthlyData));
  
  container.innerHTML = months.map(m => {
    const val = monthlyData[m];
    const height = (val / maxSpend) * 100;
    return `
      <div class="trend-bar-wrapper">
        <div class="trend-bar" style="height: ${height}%" data-value="₹${val.toLocaleString('en-IN')}"></div>
        <span class="trend-label">${m}</span>
      </div>
    `;
  }).join('');
}

/* ---- ADDRESS MANAGEMENT ---- */
function renderAddresses(session) {
  const container = document.getElementById('address-list');
  if (!container) return;

  const addresses = session.addresses || [];
  if (addresses.length === 0) {
    container.innerHTML = `
      <div class="empty-addresses">
        <p>No addresses saved yet.</p>
        <button class="btn-secondary" onclick="openAddressModal()" style="margin-top:12px;border-radius:10px;">+ Add Your First Address</button>
      </div>`;
    return;
  }

  container.innerHTML = addresses.map(addr => `
    <div class="address-card ${addr.isDefault ? 'default' : ''}">
      ${addr.isDefault ? '<span class="address-default-badge">Default</span>' : ''}
      <p style="font-weight:700;margin-bottom:6px">${addr.label}</p>
      <p style="font-size:.875rem;color:var(--gray);line-height:1.6">
        ${addr.name}<br>
        ${addr.street}<br>
        ${addr.city}, ${addr.stateZip}<br>
        ${addr.phone}
      </p>
      <div style="display:flex;gap:10px;margin-top:12px">
        <button class="btn-secondary btn-sm" onclick="openAddressModal('${addr.id}')">✏️ Edit</button>
        <button class="btn-secondary btn-sm" style="border-color:rgba(230,0,0,.4);color:var(--red)" onclick="deleteAddress('${addr.id}')">🗑️ Remove</button>
        ${!addr.isDefault ? `<button class="btn-secondary btn-sm" onclick="setDefaultAddress('${addr.id}')">⭐ Set Default</button>` : ''}
      </div>
    </div>`).join('');
}

function openAddressModal(id = null) {
  const modal = document.getElementById('address-modal');
  const title = document.getElementById('modal-title');
  const form = document.getElementById('address-form');
  if (!modal || !form) return;

  form.reset();
  document.getElementById('address-id').value = id || '';

  if (id) {
    title.textContent = 'Edit Address';
    const session = getSession();
    const addr = session.addresses.find(a => a.id === id);
    if (addr) {
      document.getElementById('addr-label').value = addr.label;
      document.getElementById('addr-name').value = addr.name;
      document.getElementById('addr-phone').value = addr.phone;
      document.getElementById('addr-street').value = addr.street;
      document.getElementById('addr-city').value = addr.city;
      document.getElementById('addr-state-zip').value = addr.stateZip;
    }
  } else {
    title.textContent = 'Add New Address';
  }

  modal.classList.add('active');
}

function closeAddressModal() {
  const modal = document.getElementById('address-modal');
  if (modal) modal.classList.remove('active');
}

function saveAddress(e) {
  e.preventDefault();
  const session = getSession();
  if (!session) return;

  const id = document.getElementById('address-id').value;
  const newAddr = {
    id: id || 'ADDR-' + Date.now(),
    label: document.getElementById('addr-label').value,
    name: document.getElementById('addr-name').value,
    phone: document.getElementById('addr-phone').value,
    street: document.getElementById('addr-street').value,
    city: document.getElementById('addr-city').value,
    stateZip: document.getElementById('addr-state-zip').value,
    isDefault: false
  };

  session.addresses = session.addresses || [];

  if (id) {
    const idx = session.addresses.findIndex(a => a.id === id);
    if (idx > -1) {
      newAddr.isDefault = session.addresses[idx].isDefault;
      session.addresses[idx] = newAddr;
    }
  } else {
    if (session.addresses.length === 0) newAddr.isDefault = true;
    session.addresses.push(newAddr);
  }

  updateUserInStorage(session);
  closeAddressModal();
  renderAddresses(session);
  if (window.showToast) showToast('Address saved successfully! ✅');
}

function deleteAddress(id) {
  if (!confirm('Are you sure you want to remove this address?')) return;
  const session = getSession();
  if (!session) return;

  session.addresses = (session.addresses || []).filter(a => a.id !== id);
  // If we deleted the default, set a new one if possible
  if (session.addresses.length > 0 && !session.addresses.some(a => a.isDefault)) {
    session.addresses[0].isDefault = true;
  }

  updateUserInStorage(session);
  renderAddresses(session);
  if (window.showToast) showToast('Address removed', 'error');
}

function setDefaultAddress(id) {
  const session = getSession();
  if (!session) return;

  session.addresses.forEach(a => a.isDefault = (a.id === id));
  updateUserInStorage(session);
  renderAddresses(session);
  if (window.showToast) showToast('Default address updated');
}

function updateUserInStorage(session) {
  setSession(session);
  const users = getUsers();
  const idx = users.findIndex(u => u.id === session.id);
  if (idx > -1) {
    users[idx] = { ...users[idx], ...session };
    saveUsers(users);
  }
}

/* ---- CONTACT FORM ---- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    clearAllErrors(form);
    let valid = true;
    const nameEl = form.querySelector('#contact-name');
    const emailEl = form.querySelector('#contact-email');
    const msgEl = form.querySelector('#contact-message');
    if (!nameEl.value.trim()) { showFieldError(nameEl, 'Name is required'); valid = false; }
    if (!emailEl.value.trim() || !isEmail(emailEl.value)) { showFieldError(emailEl, 'Enter a valid email'); valid = false; }
    if (!msgEl.value.trim() || msgEl.value.length < 10) { showFieldError(msgEl, 'Message must be at least 10 characters'); valid = false; }
    if (!valid) return;
    if (window.showToast) showToast('Message sent! We\'ll get back to you soon. 📩');
    form.reset();
  });
}

/* ---- CHECKOUT FORM ---- */
function initCheckoutForm() {
  const form = document.getElementById('checkout-form-el');
  if (!form) return;

  // Pre-fill if logged in
  const session = getSession();
  if (session) {
    const nameEl = form.querySelector('#billing-name');
    const emailEl = form.querySelector('#billing-email');
    const phoneEl = form.querySelector('#billing-phone');
    if (nameEl) nameEl.value = session.name;
    if (emailEl) emailEl.value = session.email;
    if (phoneEl) phoneEl.value = session.phone || '';
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearAllErrors(form);
    let valid = true;
    const required = form.querySelectorAll('[required]');
    required.forEach(field => {
      if (!field.value.trim()) { showFieldError(field, 'This field is required'); valid = false; }
      else if (field.type === 'email' && !isEmail(field.value)) { showFieldError(field, 'Enter a valid email'); valid = false; }
    });
    if (!valid) { if (window.showToast) showToast('Please fill all required fields', 'error'); return; }
    
    // Process Order
    const cart = typeof getCart === 'function' ? getCart() : [];
    if (cart.length === 0) { if (window.showToast) showToast('Your cart is empty', 'error'); return; }

    const { total } = typeof getCartTotals === 'function' ? getCartTotals() : { total: 0 };
    const orderId = '#RS-' + Math.floor(Math.random() * 9000 + 1000);
    
    const orderData = {
      id: orderId,
      date: new Date().toISOString(),
      items: cart,
      total: total,
      status: 'Processing'
    };

    // Save to user history
    if (session) {
      session.orders = session.orders || [];
      session.orders.push(orderData);
      setSession(session);
      
      const users = getUsers();
      const idx = users.findIndex(u => u.id === session.id);
      if (idx > -1) {
        users[idx].orders = users[idx].orders || [];
        users[idx].orders.push(orderData);
        saveUsers(users);
      }
    }

    if (window.showToast) showToast(`Order placed successfully! 🎉 ${orderId}`);
    if (typeof clearCart === 'function') clearCart();
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 2000);
  });
}

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  initPasswordToggle();
  initPasswordStrength();
  initLoginForm();
  initSignupForm();
  initContactForm();
  initCheckoutForm();

  // Dashboard init if on that page
  if (document.getElementById('dashboard-page')) initDashboard();

  // Redirect if already logged in
  const session = getSession();
  if (session && (window.location.pathname.includes('login.html') || window.location.pathname.includes('signup.html'))) {
    window.location.href = 'dashboard.html';
  }

  // Update nav login link
  document.querySelectorAll('#login-nav-link').forEach(el => {
    if (session) {
      el.textContent = '👤 ' + session.name.split(' ')[0];
      el.href = 'dashboard.html';
      el.title = 'My Account';
    }
  });
});
