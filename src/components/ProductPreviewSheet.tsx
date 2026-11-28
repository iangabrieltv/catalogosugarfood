import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Product } from '../types/catalog';
import { ProductImage } from './ProductImage';

interface ProductPreviewSheetProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductPreviewSheet({
  product,
  onClose,
}: ProductPreviewSheetProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-product-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg border border-stone-200 bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
          <ProductImage
            src={product.imageUrl}
            alt={product.imageAlt}
            priority
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar pré-visualização do produto"
            className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center bg-white/95 text-stone-900 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
            <span>{product.categoryLabel}</span>
            {product.highlightLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#B92835]">{product.highlightLabel}</span>
              </>
            )}
            {product.isProvisional && (
              <>
                <span aria-hidden="true">·</span>
                <span>Dado provisório</span>
              </>
            )}
          </div>

          <h3
            id="preview-product-title"
            className="mt-2 font-serif text-2xl font-semibold text-stone-900 sm:text-3xl"
          >
            {product.name}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
            {product.shortDescription}
          </p>

          <div className="mt-5 flex items-baseline justify-between border-t border-stone-200 pt-4">
            <span className="text-xs font-medium text-stone-500">
              Valor demonstrativo
            </span>
            <span className="[font-family:system-ui] text-lg font-semibold tabular-nums text-[#B92835]">
              {product.formattedPrice}
            </span>
          </div>

          <p className="mt-4 bg-stone-50 px-4 py-3 text-xs leading-relaxed text-stone-600 border border-stone-200/80">
            Estrutura preparada para a próxima etapa: a página individual do produto e o fluxo de encomenda serão integrados na Fase 2.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center bg-[#236442] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1B4E33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236442]"
          >
            Voltar ao catálogo
          </button>
        </div>
      </div>
    </div>
  );
}
