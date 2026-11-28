import { useEffect, useMemo, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Product } from '../types/catalog';
import { formatCurrency } from '../utils/format';
import { ProductImage } from './ProductImage';

interface ProductPreviewSheetProps {
  product: Product | null;
  useFavoritePreset?: boolean;
  onClose: () => void;
}

export function ProductPreviewSheet({
  product,
  useFavoritePreset = false,
  onClose,
}: ProductPreviewSheetProps) {
  const { addSimpleProduct, addOptionProduct, addFlavorMixProduct } = useCart();

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [flavorCounts, setFlavorCounts] = useState<Record<string, number>>({});
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedOptionId(
      useFavoritePreset && product?.favoriteDefaultOptionId
        ? product.favoriteDefaultOptionId
        : null
    );
    setQuantity(1);
    setFlavorCounts(
      useFavoritePreset && product?.favoriteDefaultFlavorId
        ? { [product.favoriteDefaultFlavorId]: 1 }
        : {}
    );
    setValidationError(null);
  }, [product?.id, useFavoritePreset, product?.favoriteDefaultOptionId, product?.favoriteDefaultFlavorId]);

  useEffect(() => {
    if (!product) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  const selectedOption = useMemo(() => {
    if (!product || product.selectionType !== 'required-option' || !product.options) {
      return null;
    }
    return product.options.find((opt) => opt.id === selectedOptionId) ?? null;
  }, [product, selectedOptionId]);

  const totalMixQuantity = useMemo(() => {
    return Object.values(flavorCounts).reduce((sum, count) => sum + count, 0);
  }, [flavorCounts]);

  const displayedUnitPrice = useMemo(() => {
    if (!product) return 0;
    if (product.selectionType === 'required-option') {
      if (selectedOption) return selectedOption.price;
      if (product.options && product.options.length > 0) {
        return Math.min(...product.options.map((opt) => opt.price));
      }
    }
    if (product.selectionType === 'flavor-mix' && product.flavors && product.flavors.length > 0) {
      return Math.min(...product.flavors.map((flavor) => flavor.price ?? product.price));
    }
    return product.price;
  }, [product, selectedOption]);

  const computedTotalPrice = useMemo(() => {
    if (!product) return 0;
    if (product.selectionType === 'flavor-mix' && product.flavors) {
      return product.flavors.reduce((sum, flavor) => {
        const count = flavorCounts[flavor.id] ?? 0;
        return sum + count * (flavor.price ?? product.price);
      }, 0);
    }
    if (product.selectionType === 'required-option') {
      return (selectedOption ? selectedOption.price : displayedUnitPrice) * quantity;
    }
    return product.price * quantity;
  }, [product, flavorCounts, selectedOption, displayedUnitPrice, quantity]);

  if (!product) {
    return null;
  }

  const handleFlavorChange = (flavorId: string, delta: number) => {
    setValidationError(null);
    setFlavorCounts((prev) => {
      const current = prev[flavorId] ?? 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [flavorId]: next };
    });
  };

  const handleAddToCart = () => {
    if (product.selectionType === 'required-option') {
      if (!selectedOption) {
        setValidationError(
          product.id === 'caixa-natalina-brigadeiros'
            ? 'Selecione o tamanho da caixa antes de adicionar ao carrinho.'
            : 'Selecione uma opção antes de adicionar ao carrinho.'
        );
        return;
      }
      addOptionProduct(product, selectedOption, quantity);
      onClose();
      return;
    }

    if (product.selectionType === 'flavor-mix') {
      if (!product.flavors || totalMixQuantity < 1) {
        setValidationError('Escolha ao menos 1 unidade entre os sabores disponíveis.');
        return;
      }
      const selectedFlavors = product.flavors
        .map((flavor) => ({
          flavorId: flavor.id,
          label: flavor.label,
          quantity: flavorCounts[flavor.id] ?? 0,
          unitPrice: flavor.price ?? product.price,
        }))
        .filter((flavor) => flavor.quantity > 0);

      addFlavorMixProduct(product, selectedFlavors);
      onClose();
      return;
    }

    addSimpleProduct(product, quantity);
    onClose();
  };

  const hasFlavorPriceRange =
    product.selectionType === 'flavor-mix' &&
    product.flavors &&
    new Set(product.flavors.map((f) => f.price ?? product.price)).size > 1;

  const isPriceRangeDifferent =
    (product.selectionType === 'required-option' &&
      product.options &&
      new Set(product.options.map((o) => o.price)).size > 1 &&
      !selectedOption) ||
    Boolean(hasFlavorPriceRange);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-product-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92svh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-stone-200 bg-white shadow-2xl sm:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Imagem de destaque com botão de fechar */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-stone-100 sm:aspect-[4/3]">
          <ProductImage
            src={product.imageUrl}
            alt={product.imageAlt}
            priority
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do produto"
            className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-stone-900 shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Conteúdo rolável */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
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

          <h3
            id="preview-product-title"
            className="mt-1.5 font-serif text-2xl font-semibold leading-[1.15] text-[#112419] sm:text-3xl"
          >
            {product.name}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
            {product.shortDescription}
          </p>

          <div className="mt-4 flex items-baseline justify-between border-y border-stone-200/80 py-3">
            <span className="text-xs font-medium text-stone-500">
              {isPriceRangeDifferent
                ? 'A partir de'
                : product.selectionType === 'flavor-mix'
                  ? 'Valor por unidade'
                  : 'Valor unitário'}
            </span>
            <span className="[font-family:system-ui] text-xl font-bold tabular-nums text-[#B92835]">
              {formatCurrency(displayedUnitPrice)}
            </span>
          </div>

          {/* Variação obrigatória (Caixa Natalina / Cartão Biscoito) */}
          {product.selectionType === 'required-option' && product.options && (
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#112419]">
                  {product.optionsLabel || 'Selecione uma opção'}
                </p>
                <span className="rounded-full bg-[#B92835]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#B92835]">
                  Obrigatório
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {product.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setSelectedOptionId(option.id);
                        setValidationError(null);
                      }}
                      aria-pressed={isSelected}
                      className={`flex min-h-[48px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4B31] ${
                        isSelected
                          ? 'border-[#236442] bg-[#236442]/8 text-[#112419] shadow-[0_2px_10px_rgba(35,100,66,0.12)]'
                          : 'border-stone-200 bg-white text-stone-800 hover:border-[#236442]/50'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            isSelected
                              ? 'border-[#236442] bg-[#236442] text-white'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {isSelected && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                        </span>
                        <span>{option.label}</span>
                      </span>
                      <span className="[font-family:system-ui] text-xs font-semibold tabular-nums text-[#B92835]">
                        {formatCurrency(option.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Seletor de mistura de sabores (Alfajor / Mini Chocotone) */}
          {product.selectionType === 'flavor-mix' && product.flavors && (
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#112419]">
                  {product.optionsLabel || 'Escolha os sabores'}
                </p>
                <span className="text-xs font-medium text-[#236442]">
                  Monte sua combinação
                </span>
              </div>

              <div className="mt-2.5 divide-y divide-stone-200/80 rounded-xl border border-stone-200/90 bg-stone-50/50">
                {product.flavors.map((flavor) => {
                  const count = flavorCounts[flavor.id] ?? 0;
                  return (
                    <div
                      key={flavor.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 sm:px-4"
                    >
                      <div className="min-w-0">
                        <span className="block text-sm font-medium text-[#112419]">
                          {flavor.label}
                        </span>
                        <span className="block text-xs text-stone-500">
                          {formatCurrency(flavor.price ?? product.price)} / un.
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleFlavorChange(flavor.id, -1)}
                          disabled={count <= 0}
                          aria-label={`Diminuir ${flavor.label}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition-colors hover:border-[#B92835] hover:text-[#B92835] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span
                          aria-live="polite"
                          className="w-7 text-center [font-family:system-ui] text-sm font-semibold tabular-nums text-[#112419]"
                        >
                          {count}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleFlavorChange(flavor.id, 1)}
                          aria-label={`Adicionar ${flavor.label}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#236442]/40 bg-white text-[#236442] transition-colors hover:border-[#236442] hover:bg-[#236442] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236442]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-stone-700">
                <span>
                  Quantidade total:{' '}
                  <strong className="font-semibold text-[#112419]">
                    {totalMixQuantity}{' '}
                    {totalMixQuantity === 1 ? 'unidade' : 'unidades'}
                  </strong>
                </span>
                <span className="[font-family:system-ui] text-sm font-bold tabular-nums text-[#B92835]">
                  {formatCurrency(computedTotalPrice)}
                </span>
              </div>
            </div>
          )}

          {/* Seletor de quantidade padrão (produtos prontos ou variação obrigatória) */}
          {product.selectionType !== 'flavor-mix' && (
            <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-stone-200/90 bg-stone-50/50 px-4 py-3">
              <div>
                <span className="block text-sm font-medium text-[#112419]">
                  Quantidade
                </span>
                <span className="block text-xs text-stone-500">
                  Total: {formatCurrency(computedTotalPrice)}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  aria-label="Diminuir quantidade"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition-colors hover:border-[#B92835] hover:text-[#B92835] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span
                  aria-live="polite"
                  className="w-8 text-center [font-family:system-ui] text-base font-semibold tabular-nums text-[#112419]"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => prev + 1)}
                  aria-label="Aumentar quantidade"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#236442]/40 bg-white text-[#236442] transition-colors hover:border-[#236442] hover:bg-[#236442] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236442]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {validationError && (
            <p
              role="alert"
              className="mt-3 rounded-xl border border-[#B92835]/30 bg-[#B92835]/8 px-3.5 py-2.5 text-xs font-medium text-[#981D28]"
            >
              {validationError}
            </p>
          )}
        </div>

        {/* Rodapé fixo do modal com CTA */}
        <div className="shrink-0 border-t border-stone-200 bg-white px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#B92835] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(185,40,53,0.3)] transition-all duration-150 hover:bg-[#9E1F2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Adicionar ao carrinho</span>
            {(product.selectionType !== 'flavor-mix' || totalMixQuantity > 0) && (
              <span className="[font-family:system-ui] tabular-nums">
                · {formatCurrency(computedTotalPrice)}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
