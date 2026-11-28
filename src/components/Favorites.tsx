import { useCallback, useEffect, useRef, useState } from 'react';
import { STORE_CONFIG } from '../data/storeConfig';
import { Product } from '../types/catalog';
import { FavoritesBackdrop } from './FavoritesBackdrop';
import { ProductCard } from './ProductCard';

interface FavoritesProps {
  products: Product[];
  onSelectProduct: (product: Product, useFavoritePreset?: boolean) => void;
}

export function Favorites({ products, onSelectProduct }: FavoritesProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const programmaticScrollRef = useRef<{ targetIndex: number; expiresAt: number } | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { favoritesSection } = STORE_CONFIG;

  const renderEditorialTitle = (title: string) => {
    const match = title.match(/^(Os queridinhos)\s+(do)\s+(Natal)$/i);
    if (match) {
      return (
        <>
          <span className="block [font-family:Georgia]">{match[1]}</span>
          <span className="block [font-family:Georgia]">
            {match[2]}{' '}
            <em className="font-medium italic text-[#B92835]">{match[3]}</em>
          </span>
        </>
      );
    }

    const lastSpaceIdx = title.lastIndexOf(' ');
    if (lastSpaceIdx > 0) {
      return (
        <>
          {title.slice(0, lastSpaceIdx)}{' '}
          <em className="font-medium italic text-[#B92835]">
            {title.slice(lastSpaceIdx + 1)}
          </em>
        </>
      );
    }

    return title;
  };

  const syncActiveIndexFromScroll = useCallback(() => {
    const container = carouselRef.current;
    if (!container || products.length <= 1) return;

    const programmatic = programmaticScrollRef.current;
    if (programmatic && Date.now() < programmatic.expiresAt) {
      return;
    }
    programmaticScrollRef.current = null;

    const maxScrollLeft = container.scrollWidth - container.clientWidth;
    if (maxScrollLeft <= 4) {
      setActiveIndex(0);
      return;
    }

    if (container.scrollLeft <= 4) {
      setActiveIndex(0);
      return;
    }

    if (container.scrollLeft >= maxScrollLeft - 4) {
      setActiveIndex(products.length - 1);
      return;
    }

    const viewportCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      const itemCenter = item.offsetLeft + item.clientWidth / 2;
      const distance = Math.abs(itemCenter - viewportCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, [products.length]);

  const scheduleScrollSync = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      syncActiveIndexFromScroll();
    });
  }, [syncActiveIndexFromScroll]);

  useEffect(() => {
    syncActiveIndexFromScroll();
    window.addEventListener('resize', scheduleScrollSync, { passive: true });
    return () => {
      window.removeEventListener('resize', scheduleScrollSync);
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, [scheduleScrollSync, syncActiveIndexFromScroll]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const container = carouselRef.current;
      const targetItem = itemRefs.current[index];
      if (!container || !targetItem) return;

      const maxScrollLeft = Math.max(0, container.scrollWidth - container.clientWidth);
      let targetLeft = 0;

      if (index === 0) {
        targetLeft = 0;
      } else if (index === products.length - 1) {
        targetLeft = maxScrollLeft;
      } else {
        const centeredLeft =
          targetItem.offsetLeft -
          (container.clientWidth - targetItem.clientWidth) / 2;
        targetLeft = Math.max(0, Math.min(maxScrollLeft, centeredLeft));
      }

      programmaticScrollRef.current = {
        targetIndex: index,
        expiresAt: Date.now() + 550,
      };
      setActiveIndex(index);
      container.scrollTo({
        left: targetLeft,
        behavior: 'smooth',
      });
    },
    [products.length]
  );

  if (products.length === 0) {
    return null;
  }

  return (
    <section
      id="favoritos"
      aria-labelledby="favorites-heading"
      className="relative overflow-hidden bg-white pt-14 pb-28 sm:pt-20 sm:pb-36 lg:pt-24 lg:pb-44"
    >
      <FavoritesBackdrop />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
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
            {favoritesSection.kicker}
          </p>

          <h2
            id="favorites-heading"
            className="editorial-serif-display mt-3 font-serif text-[2.45rem] font-normal leading-[1.03] tracking-[-0.02em] text-[#112419] sm:text-[3.2rem] lg:text-[3.6rem]"
          >
            {renderEditorialTitle(favoritesSection.title)}
          </h2>

          <p className="mt-3.5 max-w-[34ch] text-[15px] leading-[1.55] text-stone-600 sm:mt-4 sm:max-w-[44ch] sm:text-base">
            {favoritesSection.description}
          </p>
        </div>

        {/* Carrossel horizontal fluido (mobile com preview lateral e desktop editorial amplo) */}
        <div
          ref={carouselRef}
          onScroll={scheduleScrollSync}
          onPointerDown={() => {
            programmaticScrollRef.current = null;
          }}
          onWheel={() => {
            programmaticScrollRef.current = null;
          }}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Produtos favoritos de Natal"
          className="no-scrollbar relative -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pt-1 pb-4 sm:-mx-6 sm:mt-10 sm:gap-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:gap-8 lg:scroll-px-0 lg:px-0"
        >
          {products.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="w-[78vw] max-w-[330px] shrink-0 snap-center first:snap-start last:snap-end sm:w-[340px] sm:max-w-none md:w-[370px] lg:w-[410px] xl:w-[432px]"
            >
              <ProductCard
                product={product}
                variant="featured"
                displayTitle={product.favoriteTitle || product.name}
                displayPrice={product.favoriteDisplayPrice}
                onSelect={(selected) => onSelectProduct(selected, true)}
              />
            </div>
          ))}
        </div>

        {/* Indicadores de paginação */}
        {products.length > 1 && (
          <div className="mt-2 flex items-center justify-center gap-1.5" role="tablist" aria-label="Navegação dos favoritos">
            {products.map((product, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ver ${product.name}`}
                  onClick={() => scrollToIndex(index)}
                  className="inline-flex h-8 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'scale-110 bg-[#B92835]'
                        : 'bg-[#D8CFC4] hover:bg-[#B92835]/55'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
