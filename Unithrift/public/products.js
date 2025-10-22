// =========================
// UniSwap Product Rendering
// =========================

// --- Sample Products ---
// These are just example listings I added for testing.
// They help me see how the layout works before real data is loaded.
const sampleProducts = [
  {
    id: 201,
    title: "Modern Study Desk",
    price: 45,
    location: "Endcliffe, Sheffield",
    image: "images/placeholder.jpg", // This one uses a local image
    badge: "Eco", // I use this to show an "Eco" label on the card
    category: "furniture",
    delivery: "pickup",
    university: "sheffield"
  },
];

// --- Get All Products from Local Storage ---
// This combines sample listings with anything the user added via the sell form.
// It doesn't include backend listings — I use this mostly for fallback.
function getAllProducts() {
  const sellerItems = JSON.parse(localStorage.getItem("sellerItems")) || [];
  return [...sampleProducts, ...sellerItems];
}

// --- Add to Basket ---
// When someone clicks "Add to Basket", this checks if the item is already there.
// If it is, it increases the quantity. If not, it adds it with quantity = 1.
function addToBasket(productId) {
  const allProducts = getAllProducts(); // Only uses local items for now
  const selectedProduct = allProducts.find(p => String(p.id) === String(productId));
  if (!selectedProduct) {
    alert("Product not found.");
    return;
  }

  const basketItems = JSON.parse(localStorage.getItem("basketItems")) || [];
  const existingItem = basketItems.find(item => String(item.id) === String(productId));

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    selectedProduct.quantity = 1;
    basketItems.push(selectedProduct);
  }

  localStorage.setItem("basketItems", JSON.stringify(basketItems));

  // Update the cart icon with the new total
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    const totalCount = basketItems.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;
  }

  alert("Item added to basket!");
}

// --- Render Product Cards ---
// This takes an array of products and creates HTML cards for each one.
// I use this on category pages and the browse page.
function renderProducts(products) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = ""; // Clear previous listings

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.tabIndex = 0;

    const badgeHTML = product.badge
      ? `<span class="product-badge">${product.badge}</span>`
      : "";

    // If the image is from the backend, prepend /uploads path
    const imagePath = product.image?.startsWith("images/")
      ? product.image
      : `http://localhost:5000/uploads/${product.image || "placeholder.jpg"}`;

    card.innerHTML = `
      ${badgeHTML}
      <img src="${imagePath}" alt="${product.title} image" />
      <div class="product-title">${product.title}</div>
      <div class="product-price">£${product.price}</div>
      <div class="product-location">${product.location}</div>
      <button class="btn btn-primary" onclick="addToBasket(${product.id})">Add to Basket</button>
    `;

    grid.appendChild(card);
  });
}

// --- Filter Products (Browse Page) ---
// This runs when the user clicks "Apply Filters" on the browse page.
// It fetches all products from the backend and filters them based on the form.
function filterProducts(e) {
  e.preventDefault();

  fetch("http://localhost:5000/products")
    .then(res => res.json())
    .then(data => {
      let filtered = data;

      // Get values from the filter form
      const category = document.getElementById("category")?.value;
      const price = document.getElementById("price")?.value;
      const delivery = document.getElementById("delivery")?.value;
      const university = document.getElementById("university")?.value;
      const eco = document.getElementById("eco")?.checked;

      // Apply filters one by one
      if (category) filtered = filtered.filter(p => p.category === category);

      if (price) {
        if (price === "0-20") filtered = filtered.filter(p => p.price <= 20);
        if (price === "20-50") filtered = filtered.filter(p => p.price > 20 && p.price <= 50);
        if (price === "50-200") filtered = filtered.filter(p => p.price > 50 && p.price <= 200);
        if (price === "200+") filtered = filtered.filter(p => p.price > 200);
      }

      if (delivery) filtered = filtered.filter(p => p.delivery === delivery);
      if (university) filtered = filtered.filter(p => p.university === university);
      if (eco) filtered = filtered.filter(p => p.badge?.toLowerCase() === "eco");

      renderProducts(filtered); // Show the filtered results
    })
    .catch(err => {
      console.error("Failed to load products:", err);
    });
}

// --- Page-Aware Rendering ---
// This runs when any page loads. It checks which page we're on and shows the right listings.
// If it's a category page (like tech.html), it filters by category.
// If it's the browse page, it shows everything and enables filtering.
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  // Update cart count on page load
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    const basketItems = JSON.parse(localStorage.getItem("basketItems")) || [];
    const totalCount = basketItems.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;
  }

  // Get the current page name (e.g. "tech" from tech.html)
  const page = window.location.pathname.split("/").pop().split(".")[0].toLowerCase();
  const validCategories = ["furniture", "tech", "fashion", "books", "kitchenware"];

  if (validCategories.includes(page)) {
    // If it's a category page, fetch products and filter by that category
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(p => p.category.toLowerCase() === page);
        renderProducts(filtered);
      })
      .catch(err => {
        console.error("Failed to load products:", err);
      });
  } else if (document.getElementById("filter-form")) {
    // If it's the browse page, show all listings and enable filtering
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => {
        renderProducts(data); // Show everything by default
        document.getElementById("filter-form").addEventListener("submit", filterProducts);
      })
      .catch(err => {
        console.error("Failed to load products:", err);
      });
  } else {
    // If it's any other page, just show local listings
    renderProducts(getAllProducts());
  }
});