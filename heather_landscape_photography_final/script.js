const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const cartCounts = document.querySelectorAll('.cart-count');
const statusAreas = document.querySelectorAll('.form-status');

function getCart() {
  return JSON.parse(localStorage.getItem('heatherPhotoCart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('heatherPhotoCart', JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const count = getCart().length;
  cartCounts.forEach((countBadge) => { countBadge.textContent = count; });
}
function showStatus(message) {
  statusAreas.forEach((area) => { area.textContent = message; });
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('#site-search');
if (searchForm && searchInput) {
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const searchTerm = searchInput.value.trim();
    if (!searchTerm) {
      showStatus('Please enter equipment to search for.');
      searchInput.focus();
      return;
    }
    showStatus(`Search submitted for: ${searchTerm}. Visit the Shop page to browse matching gear.`);
  });
}

document.querySelectorAll('.add-to-cart').forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.dataset.product;
    const cart = getCart();
    cart.push(product);
    saveCart(cart);
    showStatus(`${product} added to cart.`);
  });
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    showStatus('Thank you. Your message was submitted in this prototype.');
    contactForm.reset();
  });
}

const cartItems = document.querySelector('#cart-items');
const clearCartButton = document.querySelector('#clear-cart');
function renderCart() {
  if (!cartItems) return;
  const cart = getCart();
  cartItems.innerHTML = '';
  if (cart.length === 0) {
    const emptyItem = document.createElement('li');
    emptyItem.textContent = 'Your cart is empty.';
    cartItems.appendChild(emptyItem);
    return;
  }
  cart.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    cartItems.appendChild(li);
  });
}
if (clearCartButton) {
  clearCartButton.addEventListener('click', () => {
    saveCart([]);
    renderCart();
    showStatus('Cart cleared.');
  });
}

updateCartCount();
renderCart();
