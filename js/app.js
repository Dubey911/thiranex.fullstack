import { products } from "./data.js";
import { getRoute, navigate } from "./router.js";
import { homePage, productsPage, productPage, cartPage, productCard } from "./components.js";

const state = {
  cart: JSON.parse(localStorage.getItem("shoply-cart")) || []
};

const app = document.getElementById("app");
const cartCount = document.getElementById("cart-count");
const themeButton = document.getElementById("theme-toggle");

function saveCart() {
  localStorage.setItem("shoply-cart", JSON.stringify(state.cart));
}

function updateCartCount() {
  const count = state.cart.reduce((total, item) => total + item.quantity, 0);
  if (cartCount) {
    cartCount.textContent = count;
  }
}

function addToCart(id) {
  const existing = state.cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ id, quantity: 1 });
  }

  saveCart();
  updateCartCount();
}

function updateQuantity(id, amount) {
  const index = state.cart.findIndex(item => item.id === id);
  if (index === -1) return;

  state.cart[index].quantity += amount;

  if (state.cart[index].quantity <= 0) {
    state.cart.splice(index, 1);
  }

  saveCart();
  render();
}

function setupProductControls() {
  const searchInput = document.getElementById("product-search");
  const categorySelect = document.getElementById("category-filter");
  const sortSelect = document.getElementById("sort-products");
  const grid = document.getElementById("products-grid");

  if (!searchInput || !categorySelect || !sortSelect || !grid) return;

  function filterAndRender() {
    let list = [...products];
    const query = searchInput.value.trim().toLowerCase();

    if (query) {
      list = list.filter(p => p.name.toLowerCase().includes(query));
    }

    if (categorySelect.value !== "all") {
      list = list.filter(p => p.category === categorySelect.value);
    }

    switch (sortSelect.value) {
      case "low":
        list.sort((a, b) => a.price - b.price);
        break;
      case "high":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    grid.innerHTML = list.length
      ? list.map(productCard).join("")
      : `<div class="empty-state"><h3>No matches found</h3><p>Try resetting filters.</p></div>`;
  }

  searchInput.addEventListener("input", filterAndRender);
  categorySelect.addEventListener("change", filterAndRender);
  sortSelect.addEventListener("change", filterAndRender);
}

function render() {
  const route = getRoute();

  switch (route.page) {
    case "home":
      app.innerHTML = homePage();
      break;

    case "products":
      app.innerHTML = productsPage();
      setupProductControls();
      break;

    case "product":
      const item = products.find(p => p.id === route.id);
      app.innerHTML = productPage(item);
      break;

    case "cart":
      app.innerHTML = cartPage(state.cart);
      break;

    default:
      app.innerHTML = `
        <section class="empty-state">
          <h2>404 — Page Not Found</h2>
          <p>We couldn't find the page you're looking for.</p>
          <a href="/" data-link class="btn btn-primary" style="margin-top: 1rem;">Go Home</a>
        </section>
      `;
  }

  updateCartCount();
  window.scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const link = e.target.closest("[data-link]");
  if (link) {
    e.preventDefault();
    navigate(link.getAttribute("href"));
    return;
  }

  const actionBtn = e.target.closest("[data-action]");
  if (!actionBtn) return;

  const action = actionBtn.dataset.action;
  const id = Number(actionBtn.dataset.id);

  if (action === "add") addToCart(id);
  if (action === "increase") updateQuantity(id, 1);
  if (action === "decrease") updateQuantity(id, -1);
  if (action === "details") navigate(`/product/${id}`);
});

document.addEventListener("click", e => {
  if (e.target.id === "checkout-button") {
    alert("Checkout functionality is a demo preview.");
  }
});

window.addEventListener("popstate", render);

/* Theme Toggle */
function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  if (themeButton) themeButton.textContent = isDark ? "☀️" : "🌙";
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark");
    applyTheme(isDark);
    localStorage.setItem("shoply-theme", isDark ? "dark" : "light");
  });
}

// Initial Theme Check
const savedTheme = localStorage.getItem("shoply-theme") === "dark";
applyTheme(savedTheme);

// Boot
render();