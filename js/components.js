import { products } from "./data.js";

export function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}

export function productCard(product) {
  return `
    <article class="product-card">
      <img
        src="${product.image}"
        alt="${product.name}"
        class="product-image"
        loading="lazy"
        width="400"
        height="400"
      >
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-price">${formatPrice(product.price)}</p>
        <div class="product-actions">
          <button class="btn btn-secondary" data-action="details" data-id="${product.id}">
            View
          </button>
          <button class="btn btn-primary" data-action="add" data-id="${product.id}">
            Add
          </button>
        </div>
      </div>
    </article>
  `;
}

export function homePage() {
  const featured = products.slice(0, 4).map(productCard).join("");

  return `
    <section class="hero">
      <div>
        <h1>Shop <span>Smarter.</span></h1>
        <p>Discover a curated collection of modern essentials designed for work, home, and active living.</p>
        <a href="/products" data-link class="btn btn-primary">Explore Products →</a>
      </div>
      <div class="hero-image">
        <img
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80"
          alt="Online Shopping Experience"
          width="600"
          height="450"
        >
      </div>
    </section>

    <section>
      <div class="page-header">
        <h2>Featured Products</h2>
        <p>Handpicked items from our store.</p>
      </div>
      <div class="product-grid">${featured}</div>
    </section>
  `;
}

export function productsPage() {
  const allProducts = products.map(productCard).join("");

  return `
    <section>
      <div class="page-header">
        <h1>All Products</h1>
        <p>Browse through our complete catalog.</p>
      </div>

      <div class="controls">
        <input
          id="product-search"
          class="search-box"
          type="search"
          placeholder="Search products..."
          aria-label="Search products"
        >

        <select id="category-filter" aria-label="Filter products by category">
          <option value="all">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home">Home</option>
        </select>

        <select id="sort-products" aria-label="Sort products">
          <option value="default">Sort by</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="name">Name</option>
        </select>
      </div>

      <div id="products-grid" class="product-grid">${allProducts}</div>
    </section>
  `;
}

export function productPage(product) {
  if (!product) {
    return `
      <section class="empty-state">
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist or was removed.</p>
        <a href="/products" data-link class="btn btn-primary" style="margin-top: 1rem;">Back to Catalog</a>
      </section>
    `;
  }

  return `
    <section class="product-detail">
      <img src="${product.image}" alt="${product.name}" class="detail-image" width="600" height="600">
      <div class="detail-info">
        <span class="product-category">${product.category}</span>
        <h1>${product.name}</h1>
        <div class="detail-price">${formatPrice(product.price)}</div>
        <p class="detail-description">${product.description}</p>
        <button class="btn btn-primary" data-action="add" data-id="${product.id}">Add to Cart</button>
        <div style="margin-top: 2rem;">
          <a href="/products" data-link class="btn btn-secondary">← Back to Products</a>
        </div>
      </div>
    </section>
  `;
}

export function cartPage(cart) {
  if (cart.length === 0) {
    return `
      <section class="empty-state">
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <a href="/products" data-link class="btn btn-primary" style="margin-top: 1rem;">Start Shopping</a>
      </section>
    `;
  }

  let total = 0;

  const itemsMarkup = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";

    const lineTotal = product.price * item.quantity;
    total += lineTotal;

    return `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.name}" width="80" height="80">
        <div>
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)}</p>
          <div class="quantity">
            <button data-action="decrease" data-id="${product.id}" aria-label="Decrease quantity">-</button>
            <span>${item.quantity}</span>
            <button data-action="increase" data-id="${product.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <strong>${formatPrice(lineTotal)}</strong>
      </article>
    `;
  }).join("");

  return `
    <section>
      <div class="page-header">
        <h1>Shopping Cart</h1>
      </div>
      <div class="cart-layout">
        <div class="cart-items">${itemsMarkup}</div>
        <aside class="cart-summary">
          <h2>Summary</h2>
          <div class="summary-row">
            <span>Subtotal</span>
            <span>${formatPrice(total)}</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div class="summary-row total">
            <span>Total</span>
            <span>${formatPrice(total)}</span>
          </div>
          <button id="checkout-button" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </section>
  `;
}