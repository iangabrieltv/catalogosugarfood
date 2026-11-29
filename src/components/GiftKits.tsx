import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types/catalog';
import { GiftKitsBackdrop } from './GiftKitsBackdrop';
import { ProductCard } from './ProductCard';

interface GiftKitsProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const SANTA_PEEK_IMAGE_URL =
  '/assets/aistudio/O_Natal_ficamais_docecom_a_Sugar.__1__a480ca76.webp';

export function GiftKits({ products, onSelectProduct }: GiftKitsProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const programmaticScrollRef = useRef<{ targetIndex: number; expiresAt: number } | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const hasMultipleKits = products.length > 1;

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

  const handleStep = (direction: 'prev' | 'next') => {
    if (!hasMultipleKits) return;
    const nextIndex =
      direction === 'next'
        ? activeIndex < products.length - 1
          ? activeIndex + 1
          : 0
        : activeIndex > 0
          ? activeIndex - 1
          : products.length - 1;
    scrollToIndex(nextIndex);
  };

  if (products.length === 0) {
    return null;
  }

  return (
    <section
      id="kits-presenteaveis"
      aria-labelledby="gift-kits-heading"
      className="relative overflow-x-clip bg-[#236442] pt-16 pb-32 text-white sm:pt-20 sm:pb-40 lg:pt-24 lg:pb-48"
    >
      {/* Papai Noel 3D espiando na transição entre Nosso Catálogo e Kits Presenteáveis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 left-0 z-20 w-[144px] select-none sm:-top-20 sm:w-[205px] lg:-top-24 lg:w-[255px]"
      >
        <img
          src={SANTA_PEEK_IMAGE_URL}
          alt=""
          width={560}
          height={583}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          fetchPriority="auto"
          className="h-auto w-full object-contain"
        />
      </div>

      <GiftKitsBackdrop />

      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho editorial centralizado */}
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <div className="flex w-full max-w-xs items-center justify-center gap-4">
            <span className="h-px flex-1 max-w-[64px] bg-white/40" aria-hidden="true" />
            <svg
              aria-hidden="true"
              viewBox="0 0 28 28"
              fill="none"
              className="h-7 w-7 text-[#E7C273]"
            >
              <rect x="4.5" y="11.5" width="19" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
              <rect x="3" y="8" width="22" height="3.8" rx="1" stroke="currentColor" strokeWidth="1.4" />
              <path d="M14 8V23.5" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M14 8C11.2 8 9.2 6.5 9.6 4.7C10 3.1 12.6 3.8 14 8Z"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path
                d="M14 8C16.8 8 18.8 6.5 18.4 4.7C18 3.1 15.4 3.8 14 8Z"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
            </svg>
            <span className="h-px flex-1 max-w-[64px] bg-white/40" aria-hidden="true" />
          </div>

          <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/90 sm:text-xs">
            Kits Presenteáveis
          </p>

          <h2
            id="gift-kits-heading"
            className="editorial-serif-display mt-3 [font-family:Georgia] text-[2.2rem] font-normal leading-[1.06] tracking-[-0.02em] text-white sm:text-[3rem] lg:text-[3.4rem]"
            style={{ textWrap: 'balance' }}
          >
            <span className="block">Presenteie com</span>
            <span className="block">
              <em className="font-medium italic text-[#E7C273]">doçura</em> neste Natal
            </span>
          </h2>

          <p className="mt-3.5 max-w-[38ch] text-[15px] leading-[1.55] text-white/85 sm:mt-4 sm:max-w-[46ch] sm:text-base">
            Kits especiais, feitos com muito amor, para tornar o seu Natal ainda mais doce e inesquecível.
          </p>

          {/* Divisor minimalista com coração */}
          <div className="mt-4 flex w-full max-w-[240px] items-center justify-center gap-3.5">
            <span className="h-px flex-1 bg-white/35" aria-hidden="true" />
            <svg
              aria-hidden="true"
              viewBox="0 0 20 18"
              fill="none"
              className="h-4 w-4 text-[#E7C273]"
            >
              <path
                d="M10 16.2C10 16.2 2.2 11.4 2.2 5.9C2.2 3.4 4.1 1.6 6.4 1.6C8.1 1.6 9.4 2.6 10 3.8C10.6 2.6 11.9 1.6 13.6 1.6C15.9 1.6 17.8 3.4 17.8 5.9C17.8 11.4 10 16.2 10 16.2Z"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
            </svg>
            <span className="h-px flex-1 bg-white/35" aria-hidden="true" />
          </div>
        </div>

        {/* Área do carrossel com controles laterais */}
        <div className="relative mt-6 sm:mt-8">
          {hasMultipleKits && (
            <>
              <button
                type="button"
                onClick={() => handleStep('prev')}
                aria-label="Ver kit anterior"
                className="absolute top-1/2 left-0 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/95 text-[#236442] shadow-[0_6px_18px_rgba(0,0,0,0.18)] transition-all duration-200 hover:border-[#E7C273] hover:bg-[#E7C273] hover:text-[#112419] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-11 sm:w-11 lg:-left-3"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleStep('next')}
                aria-label="Ver próximo kit"
                className="absolute top-1/2 right-0 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/95 text-[#236442] shadow-[0_6px_18px_rgba(0,0,0,0.18)] transition-all duration-200 hover:border-[#E7C273] hover:bg-[#E7C273] hover:text-[#112419] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-11 sm:w-11 lg:-right-3"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}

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
            aria-label="Kits presenteáveis de Natal"
            className={`no-scrollbar relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pt-2 pb-5 sm:-mx-6 sm:gap-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:gap-8 lg:scroll-px-0 lg:px-0 ${
              !hasMultipleKits ? 'justify-center' : ''
            }`}
          >
            {products.map((product, index) => (
              <div
                key={product.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className={
                  hasMultipleKits
                    ? 'w-[78vw] max-w-[330px] shrink-0 snap-center first:snap-start last:snap-end sm:w-[340px] sm:max-w-none md:w-[370px] lg:w-[410px] xl:w-[432px]'
                    : 'w-full max-w-[330px] shrink-0 snap-center sm:max-w-[380px]'
                }
              >
                <ProductCard
                  product={product}
                  variant="featured"
                  onSelect={onSelectProduct}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Indicadores de paginação */}
        {hasMultipleKits && (
          <div
            className="mt-1 flex items-center justify-center gap-1.5"
            role="tablist"
            aria-label="Navegação dos kits presenteáveis"
          >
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
                  className="inline-flex h-8 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'scale-110 bg-[#E7C273]'
                        : 'bg-white/35 hover:bg-white/65'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Botão institucional para explorar o catálogo completo */}
        <div className="mt-4 flex justify-center sm:mt-6">
          <a
            href="#catalogo"
            className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-[#236442] shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Conheça todos os kits</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
