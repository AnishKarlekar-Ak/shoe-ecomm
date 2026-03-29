/* ===== AUTH SYSTEM (API-FIRST WITH FALLBACK UX) ===== */

function authTokenExists() {
  return Boolean(window.ApiClient && window.ApiClient.getToken && window.ApiClient.getToken());
}

function getSession() {
  return JSON.parse(localStorage.getItem('rs_session') || 'null');
}

function setSession(user) {
  localStorage.setItem('rs_session', JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem('rs_session');
  if (window.ApiClient && window.ApiClient.logout) {
    window.ApiClient.logout();
  }
}

function isEmail(str) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
}

function showFieldError(field, msg) {
  if (!field) return;
  field.classList.add('error');
  const err = field.parentElement.querySelector('.error-msg');
  if (err) {
    err.textContent = msg;
    err.classList.add('show');
  }
}

function clearFieldError(field) {
  if (!field) return;
  field.classList.remove('error');
  const err = field.parentElement.querySelector('.error-msg');
  if (err) err.classList.remove('show');
}

function clearAllErrors(form) {
  form.querySelectorAll('.form-control').forEach(clearFieldError);
}

function applyAuthLinks() {
  const session = getSession();
  document.querySelectorAll('#login-nav-link').forEach((link) => {
    if (!link) return;
    if (session) {
      link.href = 'dashboard.html';
      link.setAttribute('title', session.name);
      link.innerHTML = `<span style="font-size:.72rem;font-weight:700">${session.name.split(' ')[0]}</span>`;
    } else {
      link.href = 'login.html';
      link.innerHTML = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
    }
  });
}

async function syncSessionFromApi() {
  if (!authTokenExists()) {
    applyAuthLinks();
    return;
  }

  try {
    const user = await window.ApiClient.getCurrentUser();
    setSession(user);
  } catch (_error) {
    clearSession();
  }

  applyAuthLinks();
}

function initPasswordToggle() {
  document.querySelectorAll('.pw-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const field = document.getElementById(btn.dataset.target);
      if (!field) return;
      field.type = field.type === 'password' ? 'text' : 'password';
      btn.innerHTML = field.type === 'password'
        ? '<i class="fa-regular fa-eye" aria-hidden="true"></i>'
        : '<i class="fa-regular fa-eye-slash" aria-hidden="true"></i>';
    });
  });
}

function initLoginForm() {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAllErrors(form);

    const emailEl = form.querySelector('#login-email');
    const pwEl = form.querySelector('#login-password');

    let valid = true;
    if (!emailEl.value.trim() || !isEmail(emailEl.value.trim())) {
      showFieldError(emailEl, 'Enter a valid email');
      valid = false;
    }
    if (!pwEl.value.trim()) {
      showFieldError(pwEl, 'Password is required');
      valid = false;
    }
    if (!valid) return;

    try {
      const user = await window.ApiClient.loginUser({
        email: emailEl.value.trim(),
        password: pwEl.value
      });
      setSession(user);
      if (window.showToast) showToast(`Welcome back, ${user.name}!`);
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 500);
    } catch (error) {
      showFieldError(pwEl, error.message || 'Invalid credentials');
      if (window.showToast) showToast(error.message || 'Login failed', 'error');
    }
  });
}

function initSignupForm() {
  const form = document.getElementById('signup-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAllErrors(form);

    const nameEl = form.querySelector('#fullname');
    const emailEl = form.querySelector('#email');
    const phoneEl = form.querySelector('#phone');
    const pwEl = form.querySelector('#password');
    const confirmEl = form.querySelector('#confirm-password');
    const termsEl = form.querySelector('#terms');

    let valid = true;

    if (!nameEl.value.trim()) {
      showFieldError(nameEl, 'Full name is required');
      valid = false;
    }

    if (!emailEl.value.trim() || !isEmail(emailEl.value.trim())) {
      showFieldError(emailEl, 'Enter a valid email');
      valid = false;
    }

    if (!pwEl.value.trim() || pwEl.value.trim().length < 6) {
      showFieldError(pwEl, 'Password must be at least 6 characters');
      valid = false;
    }

    if (pwEl.value !== confirmEl.value) {
      showFieldError(confirmEl, 'Passwords do not match');
      valid = false;
    }

    if (termsEl && !termsEl.checked) {
      valid = false;
      if (window.showToast) showToast('Please accept the terms', 'error');
    }

    if (!valid) return;

    try {
      const user = await window.ApiClient.registerUser({
        name: nameEl.value.trim(),
        email: emailEl.value.trim(),
        phone: phoneEl.value.trim(),
        password: pwEl.value
      });
      setSession(user);
      if (window.showToast) showToast(`Account created. Welcome, ${user.name}!`);
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 500);
    } catch (error) {
      showFieldError(emailEl, error.message || 'Could not create account');
    }
  });
}

async function loadOrdersIntoTable() {
  const tbody = document.getElementById('orders-tbody');
  if (!tbody || !window.ApiClient) return [];

  try {
    const orders = await window.ApiClient.getMyOrders();
    if (orders.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--gray)">No orders yet. <a href="shop.html" style="color:var(--red)">Start shopping →</a></td></tr>';
      return orders;
    }

    tbody.innerHTML = orders.map((o) => {
      const itemCount = (o.items || []).reduce((sum, item) => sum + Number(item.qty || 0), 0);
      return `
      <tr>
        <td><strong>${o.id.slice(-8).toUpperCase()}</strong></td>
        <td>${new Date(o.date).toLocaleDateString('en-IN')}</td>
        <td>${itemCount} items</td>
        <td><strong>${window.fmtINR ? fmtINR(o.total) : '₹' + Number(o.total).toLocaleString('en-IN')}</strong></td>
        <td><span class="status-badge">${o.status || 'Placed'}</span></td>
        <td><a href="#" style="color:var(--red);font-size:.85rem;" onclick="showToast('Order details are coming soon')">View →</a></td>
      </tr>`;
    }).join('');

    return orders;
  } catch (_error) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--gray)">Unable to load orders.</td></tr>';
    return [];
  }
}

function renderSimpleAnalytics(orders) {
  const container = document.getElementById('analytics-container');
  const trendContainer = document.getElementById('trend-container');
  if (!container) return;

  const totalOrders = orders.length;
  const totalSpend = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const average = totalOrders ? totalSpend / totalOrders : 0;

  container.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;">
      <div class="metric-card"><p>Total Orders</p><h3>${totalOrders}</h3></div>
      <div class="metric-card"><p>Total Spend</p><h3>${window.fmtINR ? fmtINR(totalSpend) : '₹' + totalSpend.toLocaleString('en-IN')}</h3></div>
      <div class="metric-card"><p>Average Order</p><h3>${window.fmtINR ? fmtINR(Math.round(average)) : '₹' + Math.round(average).toLocaleString('en-IN')}</h3></div>
    </div>`;

  if (!trendContainer) return;
  if (!orders.length) {
    trendContainer.innerHTML = '<p style="color:var(--gray);font-size:.85rem;">No trend data yet.</p>';
    return;
  }

  trendContainer.innerHTML = orders.slice(0, 6).map((o) => {
    const amount = Number(o.total || 0);
    return `<div style="display:flex;justify-content:space-between;padding:10px 12px;border:1px solid var(--border);border-radius:10px;margin-bottom:8px;"><span>${new Date(o.date).toLocaleDateString('en-IN')}</span><strong>${window.fmtINR ? fmtINR(amount) : '₹' + amount.toLocaleString('en-IN')}</strong></div>`;
  }).join('');
}

function initDashboardTabs() {
  const tabBtns = document.querySelectorAll('.dash-tab-btn');
  const panels = document.querySelectorAll('.dash-panel');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      tabBtns.forEach((b) => b.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(btn.dataset.panel);
      if (panel) panel.classList.add('active');
    });
  });
}

async function initDashboard() {
  if (!document.getElementById('dashboard-page')) return;

  const session = getSession();
  if (!session) {
    window.location.href = 'login.html';
    return;
  }

  document.querySelectorAll('.dash-username').forEach((el) => {
    el.textContent = session.name;
  });
  document.querySelectorAll('.dash-email').forEach((el) => {
    el.textContent = session.email;
  });

  const avatar = document.querySelector('.dash-avatar');
  if (avatar) avatar.textContent = session.name.slice(0, 1).toUpperCase();

  const nameField = document.getElementById('profile-fullname');
  const emailField = document.getElementById('profile-email');
  const phoneField = document.getElementById('profile-phone');
  if (nameField) nameField.value = session.name || '';
  if (emailField) emailField.value = session.email || '';
  if (phoneField) phoneField.value = session.phone || '';

  initDashboardTabs();

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      clearSession();
      if (window.showToast) showToast('Logged out');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 400);
    });
  }

  const profileForm = document.getElementById('profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const updated = await window.ApiClient.updateCurrentUser({
          name: nameField.value.trim(),
          phone: phoneField.value.trim()
        });
        setSession(updated);
        applyAuthLinks();
        if (window.showToast) showToast('Profile updated');
      } catch (_error) {
        if (window.showToast) showToast('Could not update profile', 'error');
      }
    });
  }

  const orders = await loadOrdersIntoTable();
  renderSimpleAnalytics(orders);

  if (typeof renderWishlistPage === 'function') {
    renderWishlistPage();
  }
  renderAddresses();
}

function getAddresses() {
  return JSON.parse(localStorage.getItem('rs_addresses') || '[]');
}

function saveAddresses(addresses) {
  localStorage.setItem('rs_addresses', JSON.stringify(addresses));
}

function renderAddresses() {
  const list = document.getElementById('address-list');
  if (!list) return;

  const addresses = getAddresses();
  if (!addresses.length) {
    list.innerHTML = '<div style="color:var(--gray);">No saved addresses yet.</div>';
    return;
  }

  list.innerHTML = addresses.map((a) => `
    <div class="address-card" style="border:1px solid var(--border);border-radius:12px;padding:16px;background:var(--dark-card)">
      <p style="font-weight:700;margin-bottom:6px;">${a.label}</p>
      <p style="font-size:.86rem;color:var(--gray)">${a.name} • ${a.phone}</p>
      <p style="font-size:.86rem;color:var(--gray);margin-top:6px;">${a.street}, ${a.city}</p>
      <p style="font-size:.86rem;color:var(--gray);">${a.stateZip}</p>
      <button class="btn-secondary" style="margin-top:12px;padding:8px 12px;border-radius:8px;" onclick="deleteAddress('${a.id}')">Delete</button>
    </div>`).join('');
}

function openAddressModal() {
  const modal = document.getElementById('address-modal');
  if (modal) modal.style.display = 'flex';
}

function closeAddressModal() {
  const modal = document.getElementById('address-modal');
  if (modal) modal.style.display = 'none';
}

function saveAddress(e) {
  e.preventDefault();
  const addresses = getAddresses();
  const item = {
    id: Date.now().toString(),
    label: document.getElementById('addr-label').value.trim(),
    name: document.getElementById('addr-name').value.trim(),
    phone: document.getElementById('addr-phone').value.trim(),
    street: document.getElementById('addr-street').value.trim(),
    city: document.getElementById('addr-city').value.trim(),
    stateZip: document.getElementById('addr-state-zip').value.trim()
  };
  addresses.push(item);
  saveAddresses(addresses);
  closeAddressModal();
  renderAddresses();
  if (window.showToast) showToast('Address saved');
}

function deleteAddress(id) {
  const addresses = getAddresses().filter((a) => a.id !== id);
  saveAddresses(addresses);
  renderAddresses();
}

function updateAnalyticsFilter() {
  // Placeholder for future server-side analytics filtering.
}

function initCheckoutForm() {
  const form = document.getElementById('checkout-form-el');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!authTokenExists()) {
      showToast('Please login first', 'error');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 700);
      return;
    }

    const shippingAddress = {
      name: document.getElementById('billing-name')?.value.trim() || '',
      email: document.getElementById('billing-email')?.value.trim() || '',
      phone: document.getElementById('billing-phone')?.value.trim() || '',
      address: document.getElementById('billing-address')?.value.trim() || '',
      city: document.getElementById('billing-city')?.value.trim() || '',
      state: document.getElementById('billing-state')?.value.trim() || '',
      zip: document.getElementById('billing-zip')?.value.trim() || ''
    };

    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value || 'cod';

    if (!shippingAddress.name || !shippingAddress.email || !shippingAddress.address || !shippingAddress.city || !shippingAddress.zip) {
      showToast('Please fill all required billing fields', 'error');
      return;
    }

    try {
      const order = await window.ApiClient.checkout({ shippingAddress, paymentMethod });
      if (window.refreshCart) await window.refreshCart();
      showToast(`Order placed: #${order.id.slice(-8).toUpperCase()}`);
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 900);
    } catch (error) {
      showToast(error.message || 'Checkout failed', 'error');
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name')?.value.trim();
    const email = document.getElementById('contact-email')?.value.trim();
    const message = document.getElementById('contact-message')?.value.trim();

    if (!name || !email || !message) {
      showToast('Please fill required fields', 'error');
      return;
    }

    showToast('Thanks, we received your message');
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  initPasswordToggle();
  initLoginForm();
  initSignupForm();
  initCheckoutForm();
  initContactForm();
  await syncSessionFromApi();
  await initDashboard();
});

window.getSession = getSession;
window.clearSession = clearSession;
window.openAddressModal = openAddressModal;
window.closeAddressModal = closeAddressModal;
window.saveAddress = saveAddress;
window.deleteAddress = deleteAddress;
window.updateAnalyticsFilter = updateAnalyticsFilter;
