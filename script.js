const menuItems = [
  {
    id: 1,
    name: "Italian Pizza",
    category: "Pizza",
    price: 199,
    description: "Cheesy pizza with fresh toppings.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Classic Burger",
    category: "Burger",
    price: 149,
    description: "Juicy burger with fresh vegetables.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "White Sauce Pasta",
    category: "Pasta",
    price: 179,
    description: "Creamy pasta with delicious sauce.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 229,
    description: "Classic pizza with cheese and tomato.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Cheese Burger",
    category: "Burger",
    price: 179,
    description: "A burger loaded with cheese.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Cold Coffee",
    category: "Drinks",
    price: 99,
    description: "Refreshing chilled coffee.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80"
  }
];

let cart = [];

const menuGrid = document.getElementById("menu-grid");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");
const orderSection = document.getElementById("order-section");
const orderForm = document.getElementById("order-form");

function displayMenu(category = "All") {
  const filteredItems = category === "All"
    ? menuItems
    : menuItems.filter(item => item.category === category);

  menuGrid.innerHTML = filteredItems.map(item => `
    <article class="food-card">
      <img src="${item.image}" alt="${item.name}">
      <div class="food-info">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="food-bottom">
          <span class="price">₹${item.price}</span>
          <button class="add-btn" onclick="addToCart(${item.id})">
            + Add
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn =>
      btn.classList.remove("active")
    );
    button.classList.add("active");
    displayMenu(button.dataset.category);
  });
});

function addToCart(id) {
  const item = menuItems.find(product => product.id === id);
  const existingItem = cart.find(product => product.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  updateCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  cartCount.textContent = totalItems;
  cartTotal.textContent = `₹${totalPrice}`;
  checkoutBtn.disabled = cart.length === 0;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-message">Your cart is empty. Add something delicious!</p>';
    orderSection.hidden = true;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <h3>${item.name}</h3>
        <p>₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}</p>
      </div>
      <div class="quantity-controls">
        <button onclick="changeQuantity(${item.id}, -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join("");
}

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  orderSection.hidden = false;
  orderSection.scrollIntoView({ behavior: "smooth" });
});

orderForm.addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const address = document.getElementById("customer-address").value.trim();

  if (!/^[6-9][0-9]{9}$/.test(phone)) {
    alert("Please enter a valid 10-digit Indian mobile number.");
    return;
  }

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  let message = `Hello Spice Garden! I would like to place an order.\n\n`;
  message += `Customer: ${name}\nPhone: ${phone}\nAddress: ${address}\n\n`;
  message += `ORDER DETAILS:\n`;

  cart.forEach(item => {
    message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
  });

  message += `\nTotal: ₹${totalPrice}`;

  const restaurantNumber = "919876543210";
  const whatsappURL =
    `https://wa.me/${restaurantNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});

displayMenu();
updateCart();