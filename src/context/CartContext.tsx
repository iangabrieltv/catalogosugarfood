import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  CartItem,
  CartItemFlavor,
  Product,
  ProductOption,
} from '../types/catalog';
import { getCartItemSubtotal } from '../utils/format';

const CART_STORAGE_KEY = 'sugar-food-natal-cart-v1';

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  lastAddedAt: number;
  toastMessage: string | null;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  dismissToast: () => void;
  addSimpleProduct: (product: Product, quantity: number) => void;
  addOptionProduct: (product: Product, option: ProductOption, quantity: number) => void;
  addFlavorMixProduct: (product: Product, flavors: CartItemFlavor[]) => void;
  updateItemQuantity: (cartItemId: string, nextQuantity: number) => void;
  updateFlavorQuantity: (cartItemId: string, flavorId: string, nextQuantity: number) => void;
  removeItem: (cartItemId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadPersistedCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.cartItemId === 'string' &&
        typeof item.productId === 'string' &&
        typeof item.name === 'string' &&
        typeof item.unitPrice === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

function buildFlavorMixSignature(productId: string, flavors: CartItemFlavor[]): string {
  const active = flavors
    .filter((f) => f.quantity > 0)
    .map((f) => `${f.flavorId}:${f.quantity}`)
    .sort()
    .join('|');
  return `mix:${productId}:${active}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadPersistedCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [lastAddedAt, setLastAddedAt] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignora erros de quota/armazenamento privado
    }
  }, [items]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const notifyAdded = useCallback((label: string) => {
    setLastAddedAt(Date.now());
    setToastMessage(`${label} adicionado ao carrinho`);
  }, []);

  const addSimpleProduct = useCallback(
    (product: Product, quantity: number) => {
      const safeQuantity = Math.max(1, Math.floor(quantity));
      const cartItemId = `simple:${product.id}`;

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.cartItemId === cartItemId);
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + safeQuantity }
              : item
          );
        }

        const newItem: CartItem = {
          cartItemId,
          productId: product.id,
          name: product.name,
          categoryLabel: product.categoryLabel,
          imageUrl: product.imageUrl,
          imageAlt: product.imageAlt,
          selectionType: 'simple',
          unitPrice: product.price,
          quantity: safeQuantity,
        };
        return [...prev, newItem];
      });

      notifyAdded(product.name);
    },
    [notifyAdded]
  );

  const addOptionProduct = useCallback(
    (product: Product, option: ProductOption, quantity: number) => {
      const safeQuantity = Math.max(1, Math.floor(quantity));
      const cartItemId = `option:${product.id}:${option.id}`;

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.cartItemId === cartItemId);
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + safeQuantity }
              : item
          );
        }

        const newItem: CartItem = {
          cartItemId,
          productId: product.id,
          name: product.name,
          categoryLabel: product.categoryLabel,
          imageUrl: product.imageUrl,
          imageAlt: product.imageAlt,
          selectionType: 'required-option',
          unitPrice: option.price,
          quantity: safeQuantity,
          selectedOption: option,
        };
        return [...prev, newItem];
      });

      notifyAdded(`${product.name} (${option.label})`);
    },
    [notifyAdded]
  );

  const addFlavorMixProduct = useCallback(
    (product: Product, flavors: CartItemFlavor[]) => {
      const activeFlavors = flavors
        .filter((flavor) => flavor.quantity > 0)
        .map((flavor) => ({
          ...flavor,
          quantity: Math.floor(flavor.quantity),
          unitPrice: flavor.unitPrice ?? product.price,
        }));

      const totalQuantity = activeFlavors.reduce((acc, f) => acc + f.quantity, 0);
      if (totalQuantity <= 0) return;

      const signatureId = buildFlavorMixSignature(product.id, activeFlavors);

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.cartItemId === signatureId);
        if (existingIndex >= 0) {
          return prev.map((item, idx) => {
            if (idx !== existingIndex || !item.selectedFlavors) return item;
            const mergedFlavors = item.selectedFlavors.map((existingFlavor) => {
              const incoming = activeFlavors.find(
                (f) => f.flavorId === existingFlavor.flavorId
              );
              return incoming
                ? { ...existingFlavor, quantity: existingFlavor.quantity + incoming.quantity }
                : existingFlavor;
            });
            return {
              ...item,
              selectedFlavors: mergedFlavors,
              quantity: mergedFlavors.reduce((sum, f) => sum + f.quantity, 0),
            };
          });
        }

        const newItem: CartItem = {
          cartItemId: signatureId,
          productId: product.id,
          name: product.name,
          categoryLabel: product.categoryLabel,
          imageUrl: product.imageUrl,
          imageAlt: product.imageAlt,
          selectionType: 'flavor-mix',
          unitPrice: product.price,
          quantity: totalQuantity,
          selectedFlavors: activeFlavors,
        };
        return [...prev, newItem];
      });

      notifyAdded(product.name);
    },
    [notifyAdded]
  );

  const updateItemQuantity = useCallback((cartItemId: string, nextQuantity: number) => {
    const safeQuantity = Math.max(1, Math.floor(nextQuantity));
    setItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: safeQuantity } : item
      )
    );
  }, []);

  const updateFlavorQuantity = useCallback(
    (cartItemId: string, flavorId: string, nextQuantity: number) => {
      const safeQuantity = Math.max(0, Math.floor(nextQuantity));
      setItems((prev) =>
        prev.map((item) => {
          if (item.cartItemId !== cartItemId || !item.selectedFlavors) return item;
          const updatedFlavors = item.selectedFlavors
            .map((flavor) =>
              flavor.flavorId === flavorId
                ? { ...flavor, quantity: safeQuantity }
                : flavor
            )
            .filter((flavor) => flavor.quantity > 0);
          const nextTotal = updatedFlavors.reduce((sum, f) => sum + f.quantity, 0);
          // Impede que a quantidade total caia abaixo de 1 pelo seletor;
          // para excluir o item inteiro, usa-se o botão Remover.
          if (nextTotal < 1) {
            return item;
          }
          return {
            ...item,
            selectedFlavors: updatedFlavors,
            quantity: nextTotal,
          };
        })
      );
    },
    []
  );

  const removeItem = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openCart = useCallback(() => {
    setIsCheckoutOpen(false);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const openCheckout = useCallback(() => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }, []);

  const closeCheckout = useCallback(() => {
    setIsCheckoutOpen(false);
  }, []);

  const dismissToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + getCartItemSubtotal(item), 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotal,
      isCartOpen,
      isCheckoutOpen,
      lastAddedAt,
      toastMessage,
      openCart,
      closeCart,
      openCheckout,
      closeCheckout,
      dismissToast,
      addSimpleProduct,
      addOptionProduct,
      addFlavorMixProduct,
      updateItemQuantity,
      updateFlavorQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      totalItems,
      subtotal,
      isCartOpen,
      isCheckoutOpen,
      lastAddedAt,
      toastMessage,
      openCart,
      closeCart,
      openCheckout,
      closeCheckout,
      dismissToast,
      addSimpleProduct,
      addOptionProduct,
      addFlavorMixProduct,
      updateItemQuantity,
      updateFlavorQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart deve ser usado dentro de CartProvider.');
  }
  return ctx;
}
