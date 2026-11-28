import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency, getCartItemSubtotal } from '../utils/format';
import { ProductImage } from './ProductImage';

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isCartOpen,
    closeCart,
    openCheckout,
    updateItemQuantity,
    updateFlavorQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) {
    return null;
  }

  const handleGoToCatalog = () => {
    closeCart();
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/50 backdrop-blur-[2px]"
      onClick={closeCart}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Cabeçalho do carrinho */}
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#B92835]/10 text-[#B92835]">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="cart-drawer-title"
                className="font-serif text-xl font-semibold leading-tight text-[#112419]"
              >
                Meu carrinho
              </h2>
              <p className="text-xs text-stone-500">
                {totalItems === 0
                  ? 'Nenhum item selecionado'
                  : `${totalItems} ${totalItems === 1 ? 'item' : 'itens'} no pedido`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Fechar carrinho"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Lista de itens ou estado vazio */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF7F2] text-[#236442]">
              <ShoppingBag className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#112419]">
              Seu carrinho está vazio
            </h3>
            <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-stone-600">
              Explore nossa seleção especial de Natal e escolha seus doces favoritos para encomenda.
            </p>
            <button
              type="button"
              onClick={handleGoToCatalog}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#B92835] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(185,40,53,0.28)] transition-colors hover:bg-[#9E1F2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
            >
              <span>Explorar catálogo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 divide-y divide-stone-200/80 overflow-y-auto px-5 py-2 sm:px-6">
              {items.map((item) => {
                const itemSubtotal = getCartItemSubtotal(item);
                const hasMixedFlavorPrices =
                  item.selectionType === 'flavor-mix' &&
                  item.selectedFlavors &&
                  new Set(item.selectedFlavors.map((f) => f.unitPrice ?? item.unitPrice)).size > 1;

                return (
                  <article key={item.cartItemId} className="py-4">
                    <div className="flex gap-3.5">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                        <ProductImage
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#236442]">
                              {item.categoryLabel}
                            </span>
                            <h3 className="font-serif text-lg font-semibold leading-snug text-[#112419]">
                              {item.name}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.cartItemId)}
                            aria-label={`Remover ${item.name} do carrinho`}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-[#B92835]/10 hover:text-[#B92835] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        {item.selectionType === 'required-option' && item.selectedOption && (
                          <p className="mt-1 text-xs font-medium text-stone-600">
                            Opção: <span className="text-[#112419]">{item.selectedOption.label}</span>
                          </p>
                        )}

                        {!(item.selectionType === 'flavor-mix' && hasMixedFlavorPrices) && (
                          <p className="mt-1 text-xs text-stone-500">
                            Preço unitário:{' '}
                            <span className="[font-family:system-ui] font-medium tabular-nums text-stone-700">
                              {formatCurrency(
                                item.selectionType === 'flavor-mix' && item.selectedFlavors?.[0]
                                  ? (item.selectedFlavors[0].unitPrice ?? item.unitPrice)
                                  : item.unitPrice
                              )}
                            </span>
                          </p>
                        )}

                        {/* Controles para mix de sabores */}
                        {item.selectionType === 'flavor-mix' && item.selectedFlavors && (
                          <div className="mt-2.5 space-y-1.5 rounded-xl bg-[#FAF7F2] p-2.5">
                            {item.selectedFlavors.map((flavor) => (
                              <div
                                key={flavor.flavorId}
                                className="flex items-center justify-between gap-2 text-xs"
                              >
                                <span className="truncate font-medium text-[#112419]">
                                  {flavor.label}
                                  {hasMixedFlavorPrices && (
                                    <span className="ml-1 font-normal text-stone-500">
                                      ({formatCurrency(flavor.unitPrice ?? item.unitPrice)})
                                    </span>
                                  )}
                                </span>

                                <div className="flex shrink-0 items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateFlavorQuantity(
                                        item.cartItemId,
                                        flavor.flavorId,
                                        flavor.quantity - 1
                                      )
                                    }
                                    disabled={item.quantity <= 1}
                                    aria-label={`Diminuir ${flavor.label}`}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition-colors hover:border-[#B92835] hover:text-[#B92835] disabled:cursor-not-allowed disabled:opacity-40"
                                  >
                                    <Minus className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                  <span className="w-5 text-center [font-family:system-ui] font-semibold tabular-nums text-[#112419]">
                                    {flavor.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateFlavorQuantity(
                                        item.cartItemId,
                                        flavor.flavorId,
                                        flavor.quantity + 1
                                      )
                                    }
                                    aria-label={`Adicionar ${flavor.label}`}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#236442]/40 bg-white text-[#236442] transition-colors hover:border-[#236442] hover:bg-[#236442] hover:text-white"
                                  >
                                    <Plus className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                </div>
                              </div>
                            ))}
                            <div className="flex items-center justify-between border-t border-stone-200/80 pt-1.5 text-[11px] font-semibold text-[#236442]">
                              <span>Quantidade total: {item.quantity}</span>
                              <span className="[font-family:system-ui] text-sm font-bold tabular-nums text-[#B92835]">
                                {formatCurrency(itemSubtotal)}
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Controles padrão de quantidade e subtotal */}
                        {item.selectionType !== 'flavor-mix' && (
                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  updateItemQuantity(item.cartItemId, item.quantity - 1)
                                }
                                disabled={item.quantity <= 1}
                                aria-label={`Diminuir quantidade de ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition-colors hover:border-[#B92835] hover:text-[#B92835] disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="w-6 text-center [font-family:system-ui] text-sm font-semibold tabular-nums text-[#112419]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateItemQuantity(item.cartItemId, item.quantity + 1)
                                }
                                aria-label={`Aumentar quantidade de ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#236442]/40 bg-white text-[#236442] transition-colors hover:border-[#236442] hover:bg-[#236442] hover:text-white"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="[font-family:system-ui] text-base font-bold tabular-nums text-[#B92835]">
                              {formatCurrency(itemSubtotal)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Rodapé com subtotal e ações */}
            <div className="border-t border-stone-200 bg-[#FAF7F2] px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-stone-600">Subtotal</span>
                <span className="[font-family:system-ui] text-2xl font-bold tabular-nums text-[#B92835]">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-xs text-stone-500">
                Você preencherá os dados de entrega ou retirada na próxima etapa.
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={openCheckout}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#B92835] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(185,40,53,0.3)] transition-colors hover:bg-[#9E1F2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
                >
                  <span>Finalizar compra</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={closeCart}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#1A4B31]/30 bg-white px-6 py-2.5 text-sm font-medium text-[#112419] transition-colors hover:border-[#1A4B31] hover:text-[#1A4B31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4B31]"
                >
                  Continuar comprando
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
