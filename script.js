const menuData = [
  { id: 1, name: "Charred Burrata & Heirloom Tomato", category: "starters", tag: "Vegetarian", price: 14.5, desc: "Wood-fired sourdough, basil oil, aged balsamic." },
  { id: 2, name: "Crispy Calamari & Smoked Aioli", category: "starters", tag: "Popular", price: 16.0, desc: "Flash-seared squid, charred lemon, sea salt." },
  { id: 3, name: "Wood-Fired Ribeye (12oz)", category: "mains", tag: "Chef's Pick", price: 34.0, desc: "Rosemary bone marrow butter, blistered vine tomatoes." },
  { id: 4, name: "Roasted Cauliflower Steak", category: "mains", tag: "Vegan", price: 22.0, desc: "Romesco sauce, toasted hazelnuts, herb gremolata.", vegan: true },
  { id: 5, name: "Wild Mushroom Truffle Flatbread", category: "vegan", tag: "Vegan", price: 19.5, desc: "Cashew crema, thyme, roasted garlic oil.", vegan: true },
  { id: 6, name: "Blood Orange & Rosemary Spritz", category: "drinks", tag: "Zero-Proof Option", price: 11.0, desc: "Fresh citrus, botanical bitter, sparkling water." }
];

let cart = [];
let orderMode = "Pickup";

const menuGrid = document.getElementById("menuGrid");
const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");

function renderMenu(filter = "all") {
  const filtered = menuData.filter(item => {
    if (filter === "all") return true;
    if (filter === "vegan") return item.vegan;
    return item.category === filter;
  });

  menuGrid.innerHTML = filtered.map(item => `
    <article class="menu-card">
      <div>
        <div class="card-visual">
          <span>${item.category}</span>
          <span>${item.tag}</span>
        </div>
        <div class="menu-top">
          <h3>${item.name}</h3>
          <span class="price">$${item.price.toFixed(2)}</span>
        </div>
        <p class="menu-desc">${item.desc}</p>
        <span class="badge">${item.tag}</span>
      </div>
      <button class="btn btn-outline" onclick="addToCart(${item.id})">+ Add to Order</button>
    </article>
  `).join("");
}

function addToCart(id) {
  const found = cart.find(i => i.id === id);
  if (found) found.qty += 1;
  else {
    const item = menuData.find(i => i.id === id);
    cart.push({ ...item, qty: 1 });
  }
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

function updateCart() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  cartCount.textContent = totalQty;
  cartTotalEl.textContent = `$${totalPrice.toFixed(2)}`;

  if (!cart.length) {
    cartItemsEl.innerHTML = `<p class="empty-msg">Your order is empty. Add dishes from the menu.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <div style="font-size:0.85rem;color:#6b6460;">${item.qty} &times; $${item.price.toFixed(2)}</div>
      </div>
      <button class="btn btn-outline" onclick="removeFromCart(${item.id})">Remove</button>
    </div>
  `).join("");
}

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.filter);
  });
});

// Drawer controls
const drawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("backdrop");
document.getElementById("openCartBtn").onclick = () => { drawer.classList.add("open"); backdrop.classList.add("show"); };
document.getElementById("closeCartBtn").onclick = closeDrawer;
backdrop.onclick = closeDrawer;
function closeDrawer() { drawer.classList.remove("open"); backdrop.classList.remove("show"); }

// Pickup / Delivery toggle
document.querySelectorAll(".mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    orderMode = btn.dataset.mode;
  });
});

// Checkout simulation
document.getElementById("checkoutBtn").addEventListener("click", () => {
  const status = document.getElementById("orderStatus");
  if (!cart.length) {
    status.textContent = "Add at least one item first.";
    return;
  }
  status.textContent = `Demo ${orderMode} order received! Ready to connect to Toast, Square, or Stripe.`;
  cart = [];
  updateCart();
});

// Reservation vs Event Enquiry tabs
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("bookingType").value = btn.dataset.type;
  });
});

document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const type = document.getElementById("bookingType").value;
  const name = document.getElementById("guestName").value;
  const size = document.getElementById("partySize").value;
  document.getElementById("bookingStatus").textContent =
    `Thanks ${name}! Your ${type} (${size}) has been logged.`;
  e.target.reset();
});

renderMenu();
