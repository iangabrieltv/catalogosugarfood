import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CategoryId, CategoryOption, Product } from '../types/catalog';
import { CategoryFilter } from './CategoryFilter';
import { ProductCard } from './ProductCard';

interface CatalogProps {
  categories: CategoryOption[];
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function Catalog({
  categories,
  products,
  onSelectProduct,
}: CatalogProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('tudo');

  const availableCategories = useMemo<CategoryOption[]>(() => {
    const productCategoryIds = new Set(products.map((item) => item.categoryId));
    const configuredIds = new Set<string>();
    const result: CategoryOption[] = [{ id: 'tudo', label: 'Tudo' }];

    categories.forEach((cat) => {
      if (cat.id === 'tudo') {
        configuredIds.add(cat.id);
        return;
      }
      if (productCategoryIds.has(cat.id)) {
        result.push(cat);
        configuredIds.add(cat.id);
      }
    });

    products.forEach((product) => {
      if (!configuredIds.has(product.categoryId)) {
        result.push({ id: product.categoryId, label: product.categoryLabel });
        configuredIds.add(product.categoryId);
      }
    });

    return result;
  }, [categories, products]);

  const effectiveCategory = useMemo<CategoryId>(() => {
    const stillExists = availableCategories.some((cat) => cat.id === activeCategory);
    return stillExists ? activeCategory : 'tudo';
  }, [activeCategory, availableCategories]);

  const filteredProducts = useMemo(() => {
    if (effectiveCategory === 'tudo') {
      return products;
    }
    return products.filter((item) => item.categoryId === effectiveCategory);
  }, [effectiveCategory, products]);

  return (
    <section
      id="catalogo"
      aria-labelledby="catalog-heading"
      className="perf-section relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho editorial centralizado */}
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <div className="flex w-full max-w-xs items-center justify-center gap-4">
            <span className="h-px flex-1 max-w-[68px] bg-[#1A4B31]/55" aria-hidden="true" />
            <svg
              aria-hidden="true"
              viewBox="0 0 28 32"
              fill="none"
              className="h-7 w-6 text-[#1A4B31] sm:h-8 sm:w-7"
            >
              <path
                d="M14 2.5L14.9 4.4L17 4.7L15.4 6.1L15.8 8.2L14 7.2L12.2 8.2L12.6 6.1L11 4.7L13.1 4.4L14 2.5Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M14 9.5L8.2 16.2H11.5L6.5 22.2H10.5L5.2 27.5H22.8L17.5 22.2H21.5L16.5 16.2H19.8L14 9.5Z"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path d="M14 27.5V30.2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
            </svg>
            <span className="h-px flex-1 max-w-[68px] bg-[#1A4B31]/55" aria-hidden="true" />
          </div>

          <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#1A4B31] sm:text-xs">
            Nosso Catálogo
          </p>

          <h2
            id="catalog-heading"
            className="editorial-serif-display mt-3 [font-family:Georgia] text-[2.2rem] font-normal leading-[1.06] tracking-[-0.02em] text-[#112419] sm:text-[3rem] lg:text-[3.4rem]"
            style={{ textWrap: 'balance' }}
          >
            Encontre seu{' '}
            <em className="font-medium italic text-[#B92835]">doce</em>{' '}
            favorito
          </h2>

          <p className="mt-3.5 max-w-[38ch] text-[15px] leading-[1.55] text-stone-600 sm:mt-4 sm:max-w-[46ch] sm:text-base">
            Descubra nossa seleção especial de delícias preparadas para deixar seu Natal ainda mais doce.
          </p>
        </div>

        {/* Navegação horizontal por categorias */}
        <div className="mt-7 sm:mt-9">
          <CategoryFilter
            categories={availableCategories}
            activeCategory={effectiveCategory}
            onSelectCategory={setActiveCategory}
          />
        </div>

        {/* Grade responsiva de cards horizontais */}
        {filteredProducts.length > 0 ? (
          <div
            className={`mt-7 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 ${
              filteredProducts.length === 1
                ? 'mx-auto max-w-[600px]'
                : 'lg:grid-cols-2 lg:gap-6'
            }`}
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="catalog"
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-stone-200/80 bg-white/90 py-14 text-center">
            <p className="text-sm text-stone-600">
              Nenhum item disponível nesta categoria no momento.
            </p>
          </div>
        )}

        {/* Botão para retornar ao catálogo completo quando filtrado */}
        {effectiveCategory !== 'tudo' && (
          <div className="mt-8 flex justify-center sm:mt-10">
            <button
              type="button"
              onClick={() => setActiveCategory('tudo')}
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#1A4B31]/55 bg-white px-6 py-2.5 text-sm font-medium text-[#112419] transition-all duration-200 hover:border-[#1A4B31] hover:bg-[#1A4B31] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4B31]"
            >
              <span>Ver todo o catálogo</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
