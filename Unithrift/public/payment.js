// ==========================================
// UniSwap Payment Page Logic
// ==========================================

// --- Load Checkout Items ---
const checkoutItems = JSON.parse(localStorage.getItem("checkoutItems")) || [];
const summaryContainer = document.getElementById("payment-summary");

// --- Commission Calculation ---
function calculateCommission(price) {
  if (price <= 5) return price * 0.10;
  if (price <= 10) return price * 0.08;
  if (price <= 20) return price * 0.06;
  if (price <= 50) return price * 0.04;
  return price * 0.02;
}

// --- Render Basket Summary ---
function renderBasketSummary() {
  if (checkoutItems.length === 0) {
    summaryContainer.innerHTML = "<p>Your basket is empty.</p>";
    return;
  }

  let grandTotal = 0;

  checkoutItems.forEach(item => {
    const commission = calculateCommission(item.price);
    const itemTotal = (item.price + commission) * item.quantity;
    grandTotal += itemTotal;

    const card = document.createElement("div");
    card.className = "checkout-card";

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="checkout-image" />
      <div class="checkout-details">
        <h3>${item.title}</h3>
        <p>Price: £${item.price.toFixed(2)}</p>
        <p>Commission: £${commission.toFixed(2)}</p>
        <p>Quantity: ${item.quantity}</p>
        <p>Total: £${itemTotal.toFixed(2)}</p>
      </div>
    `;

    summaryContainer.appendChild(card);
  });

  const totalEl = document.createElement("p");
  totalEl.id = "checkout-total";
  totalEl.textContent = `Grand Total: £${grandTotal.toFixed(2)}`;
  summaryContainer.appendChild(totalEl);
}

renderBasketSummary();

// --- Payment Method Toggle ---
document.querySelectorAll('input[name="payment"]').forEach(input => {
  input.addEventListener("change", () => {
    const selected = document.querySelector('input[name="payment"]:checked')?.value;
    const cardSection = document.getElementById("card-section");
    cardSection.classList.toggle("hidden", selected !== "card");
  });
});

// --- Payment Form Submission ---
document.getElementById("payment-form").addEventListener("submit", function (e) {
  e.preventDefault();

  // --- Basic Info ---
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const property = document.getElementById("property").value.trim();
  const line1 = document.getElementById("address-line1").value.trim();
  const postcode = document.getElementById("postcode").value.trim();
  const method = document.getElementById("method").value;
  const paymentType = document.querySelector('input[name="payment"]:checked')?.value;

  if (!name || !email || !property || !line1 || !postcode || !method || !paymentType) {
    alert("Please complete all required fields.");
    return;
  }

  // --- Card Validation ---
  if (paymentType === "card") {
    const cardNumber = document.getElementById("card-number").value.trim();
    const expiry = document.getElementById("expiry").value.trim();
    const cvv = document.getElementById("cvv").value.trim();

    if (!cardNumber || !expiry || !cvv) {
      alert("Please enter full card details.");
      return;
    }

    // Optional: Add basic card format validation here
  }

  // --- Simulate Payment Success ---
  alert("Payment successful! Your featured listing is now active.");

  // Clear checkout and redirect
  localStorage.removeItem("checkoutItems");
  window.location.href = "homepage.html";
});