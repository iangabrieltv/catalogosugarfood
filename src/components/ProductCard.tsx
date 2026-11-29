import { ArrowRight, ChevronRight } from 'lucide-react';
import { Product } from '../types/catalog';
import { formatCurrency } from '../utils/format';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  variant: 'featured' | 'catalog';
  displayTitle?: string;
  displayPrice?: number;
  onSelect: (product: Product) => void;
}

function getCardPriceDisplay(product: Product, displayPrice?: number): string {
  if (typeof displayPrice === 'number') {
    return formatCurrency(displayPrice);
  }
  if (
    product.selectionType === 'required-option' &&
    product.options &&
    product.options.length > 0
  ) {
    const prices = product.options.map((opt) => opt.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    if (minPrice !== maxPrice) {
      return `A partir de ${formatCurrency(minPrice)}`;
    }
    return formatCurrency(minPrice);
  }
  if (
    product.selectionType === 'flavor-mix' &&
    product.flavors &&
    product.flavors.length > 0
  ) {
    const prices = product.flavors.map((flavor) => flavor.price ?? product.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    if (minPrice !== maxPrice) {
      return `A partir de ${formatCurrency(minPrice)}`;
    }
    return formatCurrency(minPrice);
  }
  return formatCurrency(product.price);
}

export function ProductCard({
  product,
  variant,
  displayTitle,
  displayPrice,
  onSelect,
}: ProductCardProps) {
  const priceLabel = getCardPriceDisplay(product, displayPrice);

  if (variant === 'featured') {
    return (
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-stone-200/75 bg-white text-left shadow-[0_10px_28px_-14px_rgba(24,18,14,0.12)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-14px_rgba(24,18,14,0.18)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B92835]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
          <ProductImage
            src={product.imageUrl}
            alt={product.imageAlt}
            eager
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between bg-white px-5 pt-4 pb-5 sm:px-6 sm:pt-5 sm:pb-6">
          <div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em]">
              <span className="text-[#236442]">{product.categoryLabel}</span>
              {product.highlightLabel && (
                <>
                  <span className="text-stone-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#B92835]">{product.highlightLabel}</span>
                </>
              )}
            </div>

            <h3 className="mt-1.5 font-serif text-[1.45rem] font-semibold leading-[1.15] tracking-[-0.01em] text-[#14231A] transition-colors duration-200 group-hover:text-[#B92835] sm:text-[1.6rem]">
              {displayTitle || product.name}
            </h3>
          </div>

          <div className="mt-4 flex items-end justify-between gap-3 pt-1">
            <div>
              <span className="block [font-family:system-ui] text-[1.35rem] font-bold leading-none tabular-nums tracking-tight text-[#B92835] sm:text-[1.45rem]">
                {priceLabel}
              </span>
              <span className="mt-1.5 inline-flex items-center text-xs font-medium text-[#236442] underline-offset-4 transition-colors duration-200 group-hover:text-[#B92835] group-hover:underline">
                Ver detalhes
              </span>
            </div>

            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B92835] text-white shadow-[0_4px_12px_rgba(185,40,53,0.28)] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#9E1F2B]"
            >
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="group flex w-full items-stretch overflow-hidden rounded-2xl border border-stone-200/80 bg-white text-left shadow-[0_8px_24px_-14px_rgba(24,18,14,0.12)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-stone-300/90 hover:shadow-[0_14px_30px_-14px_rgba(24,18,14,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
    >
      <div className="relative min-h-[144px] w-[124px] shrink-0 overflow-hidden bg-stone-100 min-[390px]:w-[138px] sm:min-h-[164px] sm:w-[192px]">
        <ProductImage
          src={product.imageUrl}
          alt={product.imageAlt}
          eager
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4">
        <div className="min-w-0">
          {product.categoryLabel && (
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B92835] sm:text-[11px]">
              {product.categoryLabel}
            </span>
          )}

          <h3 className="mt-1 font-serif text-[1.12rem] font-semibold leading-[1.18] tracking-[-0.01em] text-[#112419] transition-colors duration-200 group-hover:text-[#B92835] sm:text-[1.32rem]">
            {product.name}
          </h3>

          {product.shortDescription && (
            <p className="mt-1.5 line-clamp-2 text-[12px] leading-[1.42] text-stone-500 sm:text-[13px]">
              {product.shortDescription}
            </p>
          )}
        </div>

        <div className="flex items-end justify-between gap-3 pt-0.5">
          <div>
            <span className="block [font-family:system-ui] text-[1.12rem] font-bold leading-none tabular-nums tracking-tight text-[#B92835] sm:text-[1.25rem]">
              {priceLabel}
            </span>

            <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#236442] transition-colors duration-200 group-hover:text-[#B92835] sm:text-xs">
              <span>Ver detalhes</span>
              <ArrowRight
                className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B92835] text-white shadow-[0_4px_12px_rgba(185,40,53,0.26)] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#9E1F2B] sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </button>
  );
}
