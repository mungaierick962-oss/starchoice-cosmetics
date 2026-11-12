import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products as allProducts, productMap } from "@/data/products";
import type { Product } from "@/types/catalog";

// Cart and wishlist both persist to localStorage. Because this prototype has
// no user accounts, data is device-local only and is lost if the user clears
// browser storage or switches devices.

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface ResolvedCartLine {
  product: Product;
  quantity: number;
  unitPrice: number | null;
  lineTotal: number | null;
}

interface ShopState {
  cart: CartLine[];
  wishlist: string[];
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  resolvedCart: ResolvedCartLine[];
  subtotal: number | null;
  toggleWishlist: (productId: string) => void;
  isWished: (productId: string) => boolean;
  lastAdded: string | null;
}

const CART_KEY = "sc_cart_v1";
const WISH_KEY = "sc_wishlist_v1";

const ShopContext = createContext<ShopState | null>(null);

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => readJSON<CartLine[]>(CART_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readJSON<string[]>(WISH_KEY, []));
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = useCallback((productId: string, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.productId === productId);
      if (existing) {
        return prev.map((l) =>
          l.productId === productId ? { ...l, quantity: l.quantity + quantity } : l,
        );
      }
      return [...prev, { productId, quantity }];
    });
    setLastAdded(productId);
    window.setTimeout(() => setLastAdded(null), 2500);
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((l) => l.productId !== productId));
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setCart((prev) =>
      quantity <= 0
        ? prev.filter((l) => l.productId !== productId)
        : prev.map((l) => (l.productId === productId ? { ...l, quantity } : l)),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  }, []);

  const isWished = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const resolvedCart = useMemo<ResolvedCartLine[]>(() => {
    return cart
      .map((line) => {
        const product = productMap[line.productId];
        if (!product) return null;
        const unitPrice = product.price;
        const lineTotal = unitPrice != null ? unitPrice * line.quantity : null;
        return { product, quantity: line.quantity, unitPrice, lineTotal };
      })
      .filter((x): x is ResolvedCartLine => x !== null);
  }, [cart]);

  const subtotal = useMemo<number | null>(() => {
    let sum = 0;
    let anyNull = false;
    for (const l of resolvedCart) {
      if (l.unitPrice == null) {
        anyNull = true;
      } else {
        sum += l.unitPrice * l.quantity;
      }
    }
    return anyNull ? null : sum;
  }, [resolvedCart]);

  const cartCount = useMemo(
    () => cart.reduce((n, l) => n + l.quantity, 0),
    [cart],
  );

  const value: ShopState = {
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    setQuantity,
    clearCart,
    cartCount,
    resolvedCart,
    subtotal,
    toggleWishlist,
    isWished,
    lastAdded,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopState {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}

export { allProducts };
