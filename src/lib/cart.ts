// Cart kept in the shopper's browser: variant ID to quantity.
const KEY = 'retro-metro-drip-cart';
export const MAX_QTY = 10;
export type Cart = Record<string, number>;

export function readCart(): Cart {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    return Object.fromEntries(
      Object.entries(saved).filter(([, n]) => Number.isInteger(n) && (n as number) > 0),
    ) as Cart;
  } catch {
    return {};
  }
}

export function setQuantity(variantId: string, quantity: number): void {
  const cart = readCart();
  if (quantity > 0) cart[variantId] = Math.min(quantity, MAX_QTY);
  else delete cart[variantId];
  localStorage.setItem(KEY, JSON.stringify(cart));
  document.dispatchEvent(new Event('cart:change'));
}

export function addToCart(variantId: string, quantity: number): void {
  setQuantity(variantId, (readCart()[variantId] ?? 0) + quantity);
}

export function cartCount(): number {
  return Object.values(readCart()).reduce((sum, n) => sum + n, 0);
}
