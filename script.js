/*
  Lasani Plaza Online - front-end demo store
  Replace the temporary product details and image URLs before launch.
  Add your verified WhatsApp number in SUPPORT_WHATSAPP when available.
*/
const SUPPORT_WHATSAPP = ""; // Example: 923001234567 (digits only)

const icons = {
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>',
  cart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h2l2.2 12.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7.5" cy="19" r="1.8"/><circle cx="17.5" cy="19" r="1.8"/></svg>',
  price: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 13 13 20.5 3.5 11V3.5H11z"/><circle cx="8" cy="8" r="1.2"/></svg>',
  help: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-8.8 8.4 9 9 0 0 1-3.8-.9L3 21l1.5-4.7a8.2 8.2 0 1 1 16.5-4.8Z"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.7-2.5 2-2.5 4M12 16.5h.01"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5.2-8.8 11-8.8 11S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  support: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13v-2a8 8 0 0 1 16 0v2"/><path d="M4 13H3v4a2 2 0 0 0 2 2h2v-6H4Zm16 0h1v4a2 2 0 0 1-2 2h-2v-6h3Z"/><path d="M15 20c-.8 1-2 1-3 1"/></svg>'
};

const products = [
  { id: 1, name: "Everyday Beauty Essentials Set", category: "Beauty", tag: "Popular", price: 699, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=82", alt: "Beauty and makeup products arranged on a table" },
  { id: 2, name: "Classic Style Shoulder Bag", category: "Fashion", tag: "Featured", price: 699, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=82", alt: "Classic handbag" },
  { id: 3, name: "Elegant Everyday Jewellery", category: "Jewellery", tag: "New find", price: 699, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=82", alt: "Gold jewellery close up" },
  { id: 4, name: "Kitchen Storage Organiser", category: "Kitchen", tag: "Useful pick", price: 699, image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=82", alt: "Organised modern kitchen" },
  { id: 5, name: "Home Styling Decor Piece", category: "Home", tag: "Popular", price: 699, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=82", alt: "Warm home interior decor" },
  { id: 6, name: "Kids Playtime Soft Toy", category: "Toys", tag: "Little favourite", price: 699, image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=700&q=82", alt: "Soft toy for children" },
  { id: 7, name: "Comfort Everyday Slippers", category: "Footwear", tag: "Featured", price: 699, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=82", alt: "Women's footwear" },
  { id: 8, name: "Daily Wear Clothing Pick", category: "Fashion", tag: "New find", price: 699, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=82", alt: "Fashion clothing shopping" },
  { id: 9, name: "Makeup Brush Collection", category: "Beauty", tag: "Useful pick", price: 699, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=82", alt: "Makeup brushes and cosmetics" },
  { id: 10, name: "Kitchen Serving Essentials", category: "Kitchen", tag: "Popular", price: 699, image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=700&q=82", alt: "Kitchen serving items" },
  { id: 11, name: "Minimal Home Accent", category: "Home", tag: "Featured", price: 699, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=82", alt: "Minimal interior accent" },
  { id: 12, name: "Children's Playtime Toy", category: "Toys", tag: "Little favourite", price: 699, image: "https://images.unsplash.com/photo-1560961911-ba7ef651a56c?auto=format&fit=crop&w=700&q=82", alt: "Children's toys" }
];

let selectedCategory = "All";
let searchTerm = "";
let showFavouritesOnly = false;
let visibleCount = 8;
let cart = readStorage("lasani-cart", {});
let favourites = new Set(readStorage("lasani-favourites", []));
let toastTimer;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = amount => `Rs ${Number(amount).toLocaleString("en-PK")}`;
function readStorage(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}
function saveStorage() {
  try {
    localStorage.setItem("lasani-cart", JSON.stringify(cart));
    localStorage.setItem("lasani-favourites", JSON.stringify([...favourites]));
  } catch { /* Storage may be disabled; the demo remains usable in memory. */ }
}
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function setIcon(id, icon) { const node = document.getElementById(id); if (node) node.innerHTML = icons[icon]; }

setIcon("loginIcon", "user");
setIcon("cartIcon", "cart");
setIcon("searchIcon", "search");
setIcon("deliveryIcon", "truck");
setIcon("priceIcon", "price");
setIcon("supportIcon", "help");
setIcon("homeNavIcon", "home");
setIcon("shopNavIcon", "grid");
setIcon("favouriteNavIcon", "heart");
setIcon("supportNavIcon2", "support");
setIcon("profileNavIcon", "user");
$("#modalLoginIcon").innerHTML = icons.user;
$("#modalSupportIcon").innerHTML = icons.help;
$("#currentYear").textContent = new Date().getFullYear();

function filteredProducts() {
  let list = products.filter(product => {
    const categoryMatch = selectedCategory === "All" || product.category === selectedCategory;
    const searchMatch = !searchTerm || `${product.name} ${product.category} ${product.tag}`.toLowerCase().includes(searchTerm.toLowerCase());
    const favouriteMatch = !showFavouritesOnly || favourites.has(product.id);
    return categoryMatch && searchMatch && favouriteMatch;
  });
  const sort = $("#sortSelect").value;
  if (sort === "name") list.sort((a,b) => a.name.localeCompare(b.name));
  if (sort === "price-low") list.sort((a,b) => a.price - b.price);
  if (sort === "price-high") list.sort((a,b) => b.price - a.price);
  return list;
}

function productCard(product) {
  const isFav = favourites.has(product.id);
  return `<article class="product-card" data-product-id="${product.id}">
    <div class="product-image-wrap">
      <img class="product-image" src="${product.image}" alt="${product.alt}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('image-fallback')" />
      <span class="product-label">${product.tag}</span>
      <button class="favorite-button ${isFav ? "is-favourite" : ""}" data-favourite="${product.id}" aria-label="${isFav ? "Remove from" : "Add to"} favourites">${icons.heart}</button>
    </div>
    <div class="product-info">
      <span class="product-category">${product.category}</span>
      <h3 class="product-title">${product.name}</h3>
      <div class="product-bottom"><strong class="product-price">${money(product.price)}</strong><button class="add-button" data-add="${product.id}">Add to cart <span>+</span></button></div>
    </div>
  </article>`;
}

function renderProducts() {
  const list = filteredProducts();
  const shown = list.slice(0, visibleCount);
  $("#productGrid").innerHTML = shown.map(productCard).join("");
  const empty = list.length === 0;
  $("#emptyState").hidden = !empty;
  $("#productGrid").hidden = empty;
  $("#loadMoreButton").parentElement.hidden = empty || shown.length >= list.length;
  const filtering = selectedCategory !== "All" || searchTerm || showFavouritesOnly;
  $("#activeFilters").hidden = !filtering;
  $("#filterSummary").textContent = `${showFavouritesOnly ? "Your favourites" : selectedCategory === "All" ? "All categories" : selectedCategory}${searchTerm ? ` · Search: “${searchTerm}”` : ""}`;
  $("#productHeading").textContent = showFavouritesOnly ? "Your favourites" : selectedCategory === "All" ? (searchTerm ? "Search results" : "Popular right now") : `${selectedCategory} collection`;
  $("#productSubheading").textContent = showFavouritesOnly ? "The products you have saved." : searchTerm ? `${list.length} matching product${list.length === 1 ? "" : "s"} found.` : "A few favourites to get you started.";
  $$(".product-card").forEach((card, index) => {
    card.style.transitionDelay = `${Math.min(index, 7) * 45}ms`;
    requestAnimationFrame(() => card.classList.add("visible"));
  });
  updateCategoryNav();
  if (showFavouritesOnly) $("#products").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateCategoryNav() {
  $$(".category-link").forEach(button => button.classList.toggle("active", button.dataset.category === selectedCategory));
}
function chooseCategory(category) {
  selectedCategory = category;
  showFavouritesOnly = false;
  searchTerm = "";
  $("#searchInput").value = "";
  visibleCount = 8;
  setActiveNav(category === "All" ? "home" : "shop");
  renderProducts();
  closeDrawers();
  $("#products").scrollIntoView({ behavior: "smooth", block: "start" });
}
function setActiveNav(name) {
  $$(".bottom-nav-item").forEach(item => item.classList.toggle("active", item.dataset.nav === name));
}

function cartCount() { return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0); }
function updateCounts() {
  $("#cartCount").textContent = cartCount();
  $("#drawerCartCount").textContent = `(${cartCount()})`;
  $("#favouriteCount").textContent = favourites.size;
  $("#favouriteCount").hidden = favourites.size === 0;
}
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveStorage();
  updateCounts();
  renderCart();
  const product = products.find(item => item.id === id);
  showToast(`${product.name} added to your cart`);
}
function toggleFavourite(id) {
  if (favourites.has(id)) { favourites.delete(id); showToast("Removed from favourites"); }
  else { favourites.add(id); showToast("Added to favourites"); }
  saveStorage();
  updateCounts();
  renderProducts();
}
function renderCart() {
  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
  const cartItems = $("#cartItems");
  if (!entries.length) {
    cartItems.innerHTML = `<div class="cart-empty"><span>♡</span><h3>Your cart is empty</h3><p>Looks like you haven't added anything yet.</p></div>`;
  } else {
    cartItems.innerHTML = entries.map(([id, quantity]) => {
      const product = products.find(item => item.id === Number(id));
      if (!product) return "";
      return `<div class="cart-line"><img src="${product.image}" alt="${product.alt}"/><div><h3>${product.name}</h3><small>${money(product.price)} each</small><div class="quantity-control"><button data-quantity="${id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${quantity}</span><button data-quantity="${id}" data-change="1" aria-label="Increase quantity">+</button></div></div><strong class="cart-line-price">${money(product.price * quantity)}</strong></div>`;
    }).join("");
  }
  const subtotal = entries.reduce((sum, [id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    return sum + (product ? product.price * quantity : 0);
  }, 0);
  $("#cartSubtotal").textContent = money(subtotal);
  updateCounts();
}
function changeQuantity(id, change) {
  cart[id] = (cart[id] || 0) + change;
  if (cart[id] <= 0) delete cart[id];
  saveStorage();
  renderCart();
}

let activeDrawer = null;
function openDrawer(drawer) {
  closeDrawers();
  activeDrawer = drawer;
  if (drawer === $("#menuDrawer")) $("#menuButton").setAttribute("aria-expanded", "true");
  $("#overlay").hidden = false;
  requestAnimationFrame(() => $("#overlay").style.opacity = "1");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeDrawers() {
  [$("#cartDrawer"), $("#menuDrawer")].forEach(drawer => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  });
  $("#overlay").style.opacity = "0";
  $("#overlay").hidden = true;
  document.body.style.overflow = "";
  activeDrawer = null;
  $("#menuButton").setAttribute("aria-expanded", "false");
}
function openModal(modal) {
  closeDrawers();
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModals() {
  $$(".modal").forEach(modal => modal.hidden = true);
  document.body.style.overflow = "";
}

$("#cartButton").addEventListener("click", () => { renderCart(); openDrawer($("#cartDrawer")); });
$("#menuButton").addEventListener("click", () => { $("#menuButton").setAttribute("aria-expanded", "true"); openDrawer($("#menuDrawer")); });
$("#loginButton").addEventListener("click", () => openModal($("#loginModal")));
$("#overlay").addEventListener("click", closeDrawers);
$$(".side-drawer").forEach(drawer => drawer.addEventListener("click", event => { const close = event.target.closest("[data-close]"); if (close) { closeDrawers(); closeModals(); } }));
$("#loginModal [data-close]").addEventListener("click", () => { closeDrawers(); closeModals(); });
$("#supportModal [data-close]").addEventListener("click", () => { closeDrawers(); closeModals(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") { closeDrawers(); closeModals(); } });

$("#productGrid").addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const favourite = event.target.closest("[data-favourite]");
  if (add) addToCart(Number(add.dataset.add));
  if (favourite) toggleFavourite(Number(favourite.dataset.favourite));
});
$("#cartItems").addEventListener("click", event => {
  const control = event.target.closest("[data-quantity]");
  if (control) changeQuantity(control.dataset.quantity, Number(control.dataset.change));
});

[...$$(".category-link"), ...$$(".category-card"), ...$$(".menu-content [data-category]")].forEach(button => {
  button.addEventListener("click", () => chooseCategory(button.dataset.category));
});
$("#viewAllCategories").addEventListener("click", () => chooseCategory("All"));
$("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  searchTerm = $("#searchInput").value.trim();
  selectedCategory = "All";
  showFavouritesOnly = false;
  visibleCount = 12;
  renderProducts();
  $("#products").scrollIntoView({ behavior: "smooth", block: "start" });
});
$("#searchInput").addEventListener("input", event => {
  if (!event.target.value.trim() && searchTerm) {
    searchTerm = "";
    renderProducts();
  }
});
$("#sortSelect").addEventListener("change", renderProducts);
$("#clearFilters").addEventListener("click", () => { selectedCategory = "All"; searchTerm = ""; showFavouritesOnly = false; $("#searchInput").value = ""; visibleCount = 8; renderProducts(); });
$("#emptyReset").addEventListener("click", () => chooseCategory("All"));
$("#loadMoreButton").addEventListener("click", () => { visibleCount += 4; renderProducts(); });

$$(".bottom-nav-item").forEach(item => item.addEventListener("click", () => {
  const action = item.dataset.nav;
  if (action === "home") { selectedCategory = "All"; searchTerm = ""; showFavouritesOnly = false; $("#searchInput").value = ""; visibleCount = 8; renderProducts(); window.scrollTo({ top: 0, behavior: "smooth" }); setActiveNav("home"); }
  if (action === "shop") { selectedCategory = "All"; showFavouritesOnly = false; renderProducts(); $("#categories").scrollIntoView({ behavior: "smooth" }); setActiveNav("shop"); }
  if (action === "favourites") { showFavouritesOnly = true; selectedCategory = "All"; searchTerm = ""; visibleCount = 12; renderProducts(); setActiveNav("favourites"); }
  if (action === "support") { openModal($("#supportModal")); setActiveNav("support"); }
  if (action === "profile") { openModal($("#loginModal")); setActiveNav("profile"); }
}));

$$('[data-open="support"]').forEach(button => button.addEventListener("click", () => openModal($("#supportModal"))));
$$('[data-open="login"]').forEach(button => button.addEventListener("click", () => openModal($("#loginModal"))));

$("#checkoutButton").addEventListener("click", () => {
  if (!cartCount()) { showToast("Your cart is empty"); return; }
  showToast("Demo checkout only — connect order handling and payment before launch.");
});
$("#loginForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Login is a preview only and is not connected yet.");
  closeModals();
});
$("#supportModal").addEventListener("click", event => {
  if (event.target === $("#supportModal")) closeModals();
});
$("#loginModal").addEventListener("click", event => {
  if (event.target === $("#loginModal")) closeModals();
});
$("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Thanks! Newsletter sign-up will be connected before launch.");
  event.target.reset();
});

if (SUPPORT_WHATSAPP) {
  const supportLink = $("#supportWhatsApp");
  supportLink.href = `https://wa.me/${SUPPORT_WHATSAPP}`;
  supportLink.hidden = false;
}

renderProducts();
renderCart();
updateCounts();
