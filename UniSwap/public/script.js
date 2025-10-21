// =========================
// UniSwap Global Script
// =========================
// This file handles global UI logic like cart updates, login protection, and search input.
// It does NOT render products — that’s handled in products.js.

// ============================
// 🔐 LOGIN PROTECTION & TRACKING
// ============================

document.addEventListener("DOMContentLoaded", () => {
  // Check if the user is logged in by reading a flag from localStorage
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  // --- Protect Sell button ---
 const sellBtn = document.querySelector('a[href="sell.html"]');
  if (sellBtn) {
    sellBtn.addEventListener("click", (e) => {
      if (!isLoggedIn) {
        e.preventDefault();
        window.location.href = "register.html";
      }
    });
  }
  // --- Protect Basket icon ---
  const basketBtn = document.querySelector('a[href="basket.html"]');
  if (basketBtn) {
    basketBtn.addEventListener("click", (e) => {
      if (!isLoggedIn) {
        e.preventDefault();
        window.location.href = "register.html";
      }
    });
  }

  // --- Handle login form submission ---
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (email && password) {
        // Simulate login success (replace with real validation later)
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "homepage.html";
      } else {
        alert("Please enter a valid university email and password.");
      }
    });
  }

  // --- Optional logout button ---
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("isLoggedIn");
      window.location.href = "homepage.html";
    });
  }

  // ============================
  // 🧺 UPDATE CART COUNT
  // ============================
  // This function updates the basket icon with the number of items currently in the basket.
  // It runs on page load and whenever an item is added.
  updateCartCount();

  function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    const basketItems = JSON.parse(localStorage.getItem("basketItems")) || [];

    if (cartCount) {
      cartCount.textContent = basketItems.length;
    }
  }

  // ============================
  // 🧺 ADD TO BASKET FUNCTION
  // ============================
  // This function adds a product to the basket by ID.
  // It looks up the product from localStorage (sellerItems) and adds it to basketItems.
  // It also updates the cart count in the header.
  window.addToBasket = function (productId) {
    // Check login before allowing basket action
    if (!isLoggedIn) {
      alert("You must be logged in to add items to your basket.");
      window.location.href = "register.html";
      return;
    }

    const sellerItems = JSON.parse(localStorage.getItem("sellerItems")) || [];
    const sampleProducts = []; // Optional: preload sample items
    const allProducts = [...sampleProducts, ...sellerItems];

    const selected = allProducts.find(p => p.id === productId);
    if (!selected) return;

    const basketItems = JSON.parse(localStorage.getItem("basketItems")) || [];
    basketItems.push(selected);
    localStorage.setItem("basketItems", JSON.stringify(basketItems));

    updateCartCount();
  };

  // ============================
  // 🔍 GLOBAL SEARCH INPUT
  // ============================
  // This listens for typing in the search bar.
  // You can expand this to filter products or redirect to a search results page.
  const searchInput = document.getElementById("global-search");
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      const query = e.target.value.trim().toLowerCase();
      console.log("Search query:", query);
      // Future idea: filter products, redirect to search.html, etc.
    });
  }
});