(function () {
  const API_BASE_URL = window.REDSTORE_API_BASE_URL || "http://localhost:5000/api";
  const TOKEN_KEY = "rs_auth_token";

  function getToken() {
    return localStorage.getItem(TOKEN_KEY) || "";
  }

  function setToken(token) {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  }

  async function request(path, options = {}) {
    const headers = {
      "Content-Type": "application/json",
      ...(options.headers || {})
    };

    const token = getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers
    });

    let payload = {};
    try {
      payload = await response.json();
    } catch (_err) {
      payload = {};
    }

    if (!response.ok) {
      const message = payload.message || "Request failed";
      throw new Error(message);
    }

    return payload;
  }

  async function fetchProducts(query = "") {
    const result = await request(`/products${query}`);
    return result.products || [];
  }

  async function fetchProductById(id) {
    const result = await request(`/products/${id}`);
    return result.product;
  }

  async function registerUser(data) {
    const result = await request("/auth/register", {
      method: "POST",
      body: JSON.stringify(data)
    });
    if (result.token) setToken(result.token);
    return result.user;
  }

  async function loginUser(data) {
    const result = await request("/auth/login", {
      method: "POST",
      body: JSON.stringify(data)
    });
    if (result.token) setToken(result.token);
    return result.user;
  }

  async function getCurrentUser() {
    const result = await request("/auth/me");
    return result.user;
  }

  async function updateCurrentUser(data) {
    const result = await request("/auth/me", {
      method: "PUT",
      body: JSON.stringify(data)
    });
    return result.user;
  }

  async function getCartItems() {
    const result = await request("/cart");
    return result.items || [];
  }

  async function addCartItem(data) {
    const result = await request("/cart/items", {
      method: "POST",
      body: JSON.stringify(data)
    });
    return result.items || [];
  }

  async function updateCartItem(data) {
    const result = await request("/cart/items", {
      method: "PATCH",
      body: JSON.stringify(data)
    });
    return result.items || [];
  }

  async function removeCartItem(data) {
    const result = await request("/cart/items", {
      method: "DELETE",
      body: JSON.stringify(data)
    });
    return result.items || [];
  }

  async function clearCart() {
    const result = await request("/cart/clear", {
      method: "DELETE"
    });
    return result.items || [];
  }

  async function checkout(data) {
    const result = await request("/orders/checkout", {
      method: "POST",
      body: JSON.stringify(data)
    });
    return result.order;
  }

  async function getMyOrders() {
    const result = await request("/orders/my");
    return result.orders || [];
  }

  function logout() {
    setToken("");
  }

  window.ApiClient = {
    baseUrl: API_BASE_URL,
    request,
    getToken,
    setToken,
    logout,
    fetchProducts,
    fetchProductById,
    registerUser,
    loginUser,
    getCurrentUser,
    updateCurrentUser,
    getCartItems,
    addCartItem,
    updateCartItem,
    removeCartItem,
    clearCart,
    checkout,
    getMyOrders
  };
})();
