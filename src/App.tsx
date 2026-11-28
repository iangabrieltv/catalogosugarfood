import { useMemo, useState } from 'react';
import { BrandMarquee } from './components/BrandMarquee';
import { Catalog } from './components/Catalog';
import { Favorites } from './components/Favorites';
import { Footer } from './components/Footer';
import { GiftKits } from './components/GiftKits';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductPreviewSheet } from './components/ProductPreviewSheet';
import { StoreInformation } from './components/StoreInformation';
import { CATALOG_CATEGORIES, PROVISIONAL_PRODUCTS } from './data/products';
import { Product } from './types/catalog';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const favoriteProducts = useMemo(
    () => PROVISIONAL_PRODUCTS.filter((product) => product.isFavorite),
    []
  );

  const kitProducts = useMemo(
    () => PROVISIONAL_PRODUCTS.filter((product) => product.categoryId === 'kits'),
    []
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-stone-900">
      <Header />

      <main>
        <Hero />
        <BrandMarquee />
        <Favorites
          products={favoriteProducts}
          onSelectProduct={setSelectedProduct}
        />
        <Catalog
          categories={CATALOG_CATEGORIES}
          products={PROVISIONAL_PRODUCTS}
          onSelectProduct={setSelectedProduct}
        />
        <GiftKits
          products={kitProducts}
          onSelectProduct={setSelectedProduct}
        />
        <StoreInformation />
      </main>

      <Footer />

      <ProductPreviewSheet
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
