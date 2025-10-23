// Cart & Favorites Storage
let cart = [];
let favorites = [];

// Function to add product to Cart
function addToCart(productName, price) {
  cart.push({ name: productName, price: price });
  alert(`${productName} added to cart!`);
  updateCartCounter();
}

// Function to add product to Favorites
function addToFavorites(productName) {
  if (!favorites.includes(productName)) {
    favorites.push(productName);
    alert(`${productName} added to favorites!`);
  } else {
    alert(`${productName} is already in favorites!`);
  }
}

// Update cart counter in the header (optional)
function updateCartCounter() {
  let cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

// Apply coupon
function applyCoupon() {
  const codeInput = document.getElementById("coupon-code").value.trim().toUpperCase();
  if (!codeInput) {
    alert("Please enter a coupon code.");
    return;
  }
  let discount = 0;
  switch (codeInput) {
    case "REBORN10": discount = 10; break;
    case "REBORN20": discount = 20; break;
    case "REBORN50": discount = 50; break;
    default: alert("Invalid coupon code!"); return;
  }
  alert(`Coupon applied! You get ${discount}% OFF`);
}
