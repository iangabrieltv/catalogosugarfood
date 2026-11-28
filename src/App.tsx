import { Suspense, lazy, useMemo, useState } from 'react';
import { Check, ShoppingBag, X } from 'lucide-react';
import { BrandMarquee } from './components/BrandMarquee';
import { Catalog } from './components/Catalog';
import { Favorites } from './components/Favorites';
import { Footer } from './components/Footer';
import { GiftKits } from './components/GiftKits';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StoreInformation } from './components/StoreInformation';
import { CartProvider, useCart } from './context/CartContext';
import { CATALOG_CATEGORIES, PRODUCTS } from './data/products';
import { Product } from './types/catalog';

const ProductPreviewSheet = lazy(() =>
  import('./components/ProductPreviewSheet').then((module) => ({
    default: module.ProductPreviewSheet,
  }))
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((module) => ({
    default: module.CartDrawer,
  }))
);
const CheckoutModal = lazy(() =>
  import('./components/CheckoutModal').then((module) => ({
    default: module.CheckoutModal,
  }))
);

function CartFeedbackToast() {
  const { toastMessage, openCart, dismissToast } = useCart();

  if (!toastMessage) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 left-4 z-40 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-[#236442]/25 bg-[#112419] px-4 py-3 text-white shadow-[0_14px_34px_rgba(17,36,25,0.35)] sm:left-auto sm:right-6 sm:bottom-6"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#236442] text-white">
          <Check className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
        </span>
        <p className="truncate text-xs font-medium text-white/95 sm:text-sm">
          {toastMessage}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            dismissToast();
            openCart();
          }}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#B92835] px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#9E1F2B]"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ver carrinho</span>
        </button>

        <button
          type="button"
          onClick={dismissToast}
          aria-label="Fechar aviso"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [selectionState, setSelectionState] = useState<{
    product: Product | null;
    useFavoritePreset: boolean;
  }>({ product: null, useFavoritePreset: false });

  const handleSelectProduct = (product: Product, useFavoritePreset = false) => {
    setSelectionState({ product, useFavoritePreset });
  };

  const availableProducts = useMemo(
    () => PRODUCTS.filter((product) => product.isAvailable),
    []
  );

  const favoriteProducts = useMemo(
    () => availableProducts.filter((product) => product.isFavorite),
    [availableProducts]
  );

  const kitProducts = useMemo(
    () => availableProducts.filter((product) => product.isGiftKit),
    [availableProducts]
  );

  return (
    <CartProvider>
      <div className="min-h-screen overflow-x-hidden bg-white text-stone-900">
        <Header />

        <main>
          <Hero />
          <BrandMarquee />
          <Favorites
            products={favoriteProducts}
            onSelectProduct={handleSelectProduct}
          />
          <Catalog
            categories={CATALOG_CATEGORIES}
            products={availableProducts}
            onSelectProduct={(product) => handleSelectProduct(product, false)}
          />
          <GiftKits
            products={kitProducts}
            onSelectProduct={(product) => handleSelectProduct(product, false)}
          />
          <StoreInformation />
        </main>

        <Footer />

        <Suspense fallback={null}>
          <ProductPreviewSheet
            product={selectionState.product}
            useFavoritePreset={selectionState.useFavoritePreset}
            onClose={() => setSelectionState({ product: null, useFavoritePreset: false })}
          />
          <CartDrawer />
          <CheckoutModal />
        </Suspense>
        <CartFeedbackToast />
      </div>
    </CartProvider>
  );
}
