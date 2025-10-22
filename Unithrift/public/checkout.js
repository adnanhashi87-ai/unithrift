const basketItems = JSON.parse(localStorage.getItem("basketItems")) || [];
const container = document.getElementById("checkout-items");
const totalEl = document.getElementById("checkout-total");

function calculateCommission(price) {
  if (price <= 5) return price * 0.10;
  if (price <= 10) return price * 0.08;
  if (price <= 20) return price * 0.06;
  if (price <= 50) return price * 0.04;
  return price * 0.02;
}

function renderItems() {
  container.innerHTML = "";
  let grandTotal = 0;

  if (basketItems.length === 0) {
    container.innerHTML = "<p>Your basket is empty.</p>";
    totalEl.textContent = "";
    return;
  }

  basketItems.forEach((item, index) => {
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
        <button class="btn btn-secondary" onclick="removeItem(${index})">Remove</button>
      </div>
    `;

    container.appendChild(card);
  });

  totalEl.textContent = `Grand Total: £${grandTotal.toFixed(2)}`;
}

function removeItem(index) {
  basketItems.splice(index, 1);
  localStorage.setItem("basketItems", JSON.stringify(basketItems));
  renderItems();
}

document.getElementById("confirm-checkout").addEventListener("click", () => {
  if (basketItems.length === 0) {
    alert("Your basket is empty.");
    return;
  }

  localStorage.setItem("checkoutItems", JSON.stringify(basketItems));
  window.location.href = "paymentpage.html";
});

renderItems();