/* ============================================================
   cart.js — Shared cart state for Blubber Burgers
   Uses sessionStorage so state persists across page navigations
   ============================================================ */

const CART_KEY = "bb_cart";

/**
 * @typedef {{ id: string, name: string, price: number, qty: number }} CartItem
 */

/** Load cart from sessionStorage */
function loadCart() {
  try {
    return JSON.parse(sessionStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

/** Save cart to sessionStorage */
function saveCart(cart) {
  sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/** Add or increment an item */
function addItem(item) {
  const cart = loadCart();
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += item.qty ?? 1;
  } else {
    cart.push({ ...item, qty: item.qty ?? 1 });
  }
  saveCart(cart);
  return cart;
}

/** Update qty of a cart item (removes if qty <= 0) */
function updateQty(id, qty) {
  let cart = loadCart();
  if (qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  } else {
    const item = cart.find((c) => c.id === id);
    if (item) item.qty = qty;
  }
  saveCart(cart);
  return cart;
}

/** Clear entire cart */
function clearCart() {
  sessionStorage.removeItem(CART_KEY);
}

/** Compute totals */
function calcTotals(cart) {
  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const vat = subtotal * 0.12;
  const total = subtotal + vat;
  return { subtotal, vat, total };
}

/** Format peso */
function peso(amount) {
  return "₱" + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
