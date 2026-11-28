import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Store,
  Truck,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { STORE_CONFIG } from '../data/storeConfig';
import { CheckoutFormData } from '../types/catalog';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  extractDigits,
  formatBrazilPhone,
  formatCep,
  formatCurrency,
  getCartItemSubtotal,
} from '../utils/format';

type FormErrors = Partial<Record<keyof CheckoutFormData, string>>;

const INITIAL_FORM_DATA: CheckoutFormData = {
  customerName: '',
  customerWhatsapp: '',
  deliveryMethod: '',
  cep: '',
  street: '',
  number: '',
  neighborhood: '',
  complement: '',
  reference: '',
  notes: '',
};

export function CheckoutModal() {
  const {
    items,
    subtotal,
    isCheckoutOpen,
    closeCheckout,
    openCart,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState<CheckoutFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [step, setStep] = useState<'form' | 'whatsapp-ready'>('form');
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [generatedWhatsappUrl, setGeneratedWhatsappUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const { whatsappNumber, pickupAddress, deliveryFee } = STORE_CONFIG.checkout;

  useEffect(() => {
    if (!isCheckoutOpen) return;

    setStep('form');
    setCopied(false);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCheckout();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCheckoutOpen, closeCheckout]);

  const appliedDeliveryFee =
    formData.deliveryMethod === 'entrega' && deliveryFee !== null ? deliveryFee : 0;

  const orderTotal = useMemo(
    () => subtotal + appliedDeliveryFee,
    [subtotal, appliedDeliveryFee]
  );

  if (!isCheckoutOpen) {
    return null;
  }

  const updateField = <K extends keyof CheckoutFormData>(
    field: K,
    value: CheckoutFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formData.customerName.trim()) {
      nextErrors.customerName = 'Informe seu nome completo.';
    }

    const phoneDigits = extractDigits(formData.customerWhatsapp);
    if (!phoneDigits) {
      nextErrors.customerWhatsapp = 'Informe seu número de WhatsApp.';
    } else if (phoneDigits.length < 10) {
      nextErrors.customerWhatsapp = 'Informe um WhatsApp válido com DDD.';
    }

    if (!formData.deliveryMethod) {
      nextErrors.deliveryMethod = 'Escolha entre Entrega ou Retirada.';
    }

    if (formData.deliveryMethod === 'entrega') {
      if (!formData.street.trim()) {
        nextErrors.street = 'Informe a rua ou avenida para entrega.';
      }
      if (!formData.number.trim()) {
        nextErrors.number = 'Informe o número do endereço.';
      }
      if (!formData.neighborhood.trim()) {
        nextErrors.neighborhood = 'Informe o bairro para entrega.';
      }
    }

    return nextErrors;
  };

  const handleConfirmOrder = (event: FormEvent) => {
    event.preventDefault();
    if (items.length === 0) return;

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = buildWhatsAppOrderMessage({
      items,
      formData,
      subtotal,
      deliveryFee,
      total: orderTotal,
      pickupAddress,
    });
    const url = buildWhatsAppUrl(whatsappNumber, message);

    setGeneratedMessage(message);
    setGeneratedWhatsappUrl(url);
    setStep('whatsapp-ready');

    // Abre o link de WhatsApp de forma segura sem usar window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignora erro caso clipboard não esteja disponível
    }
  };

  const handleClearAndFinish = () => {
    clearCart();
    setFormData(INITIAL_FORM_DATA);
    closeCheckout();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={closeCheckout}
    >
      <div
        className="flex max-h-[94svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-stone-200 bg-white shadow-2xl sm:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between gap-3 border-b border-stone-200 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            {step === 'form' ? (
              <button
                type="button"
                onClick={openCart}
                aria-label="Voltar ao carrinho"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4B31]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#236442]/12 text-[#236442]">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
            <div>
              <h2
                id="checkout-modal-title"
                className="font-serif text-xl font-semibold leading-tight text-[#112419] sm:text-2xl"
              >
                {step === 'form' ? 'Finalizar compra' : 'Encaminhar pedido no WhatsApp'}
              </h2>
              <p className="text-xs text-stone-500">
                {step === 'form'
                  ? 'Preencha seus dados e revise o pedido antes de enviar.'
                  : 'Falta apenas enviar a mensagem na conversa do WhatsApp.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCheckout}
            aria-label="Fechar checkout"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92835]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {step === 'form' ? (
          items.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <ShoppingBag className="h-10 w-10 text-stone-400" aria-hidden="true" />
              <p className="mt-3 font-serif text-xl font-semibold text-[#112419]">
                Seu carrinho está vazio
              </p>
              <button
                type="button"
                onClick={closeCheckout}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#B92835] px-6 py-2.5 text-sm font-semibold text-white"
              >
                Voltar ao catálogo
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleConfirmOrder}
              noValidate
              className="flex flex-1 flex-col overflow-hidden"
            >
              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
                {/* 1. Dados do cliente */}
                <section aria-labelledby="checkout-customer-heading">
                  <h3
                    id="checkout-customer-heading"
                    className="font-serif text-lg font-semibold text-[#112419]"
                  >
                    Dados do cliente
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-stone-700"
                      >
                        Nome completo <span className="text-[#B92835]">*</span>
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        autoComplete="name"
                        value={formData.customerName}
                        onChange={(e) => updateField('customerName', e.target.value)}
                        placeholder="Seu nome completo"
                        aria-invalid={Boolean(errors.customerName)}
                        className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#112419] placeholder:text-stone-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#236442] ${
                          errors.customerName ? 'border-[#B92835]' : 'border-stone-300'
                        }`}
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-xs font-medium text-[#B92835]">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-whatsapp"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-stone-700"
                      >
                        WhatsApp <span className="text-[#B92835]">*</span>
                      </label>
                      <input
                        id="checkout-whatsapp"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={formData.customerWhatsapp}
                        onChange={(e) =>
                          updateField(
                            'customerWhatsapp',
                            formatBrazilPhone(e.target.value)
                          )
                        }
                        placeholder="(11) 99999-9999"
                        aria-invalid={Boolean(errors.customerWhatsapp)}
                        className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#112419] placeholder:text-stone-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#236442] ${
                          errors.customerWhatsapp ? 'border-[#B92835]' : 'border-stone-300'
                        }`}
                      />
                      {errors.customerWhatsapp && (
                        <p className="mt-1 text-xs font-medium text-[#B92835]">
                          {errors.customerWhatsapp}
                        </p>
                      )}
                    </div>
                  </div>
                </section>

                {/* 2. Forma de recebimento */}
                <section aria-labelledby="checkout-delivery-heading">
                  <h3
                    id="checkout-delivery-heading"
                    className="font-serif text-lg font-semibold text-[#112419]"
                  >
                    Forma de recebimento <span className="text-[#B92835]">*</span>
                  </h3>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => updateField('deliveryMethod', 'entrega')}
                      aria-pressed={formData.deliveryMethod === 'entrega'}
                      className={`flex min-h-[60px] items-center gap-3 rounded-xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236442] ${
                        formData.deliveryMethod === 'entrega'
                          ? 'border-[#236442] bg-[#236442]/8 text-[#112419] shadow-[0_2px_10px_rgba(35,100,66,0.12)]'
                          : 'border-stone-300 bg-white text-stone-700 hover:border-[#236442]/50'
                      }`}
                    >
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                          formData.deliveryMethod === 'entrega'
                            ? 'bg-[#236442] text-white'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        <Truck className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">Entrega</span>
                        <span className="block text-xs text-stone-500">
                          Receber no endereço informado
                        </span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateField('deliveryMethod', 'retirada')}
                      aria-pressed={formData.deliveryMethod === 'retirada'}
                      className={`flex min-h-[60px] items-center gap-3 rounded-xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236442] ${
                        formData.deliveryMethod === 'retirada'
                          ? 'border-[#236442] bg-[#236442]/8 text-[#112419] shadow-[0_2px_10px_rgba(35,100,66,0.12)]'
                          : 'border-stone-300 bg-white text-stone-700 hover:border-[#236442]/50'
                      }`}
                    >
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                          formData.deliveryMethod === 'retirada'
                            ? 'bg-[#236442] text-white'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        <Store className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">Retirada</span>
                        <span className="block text-xs text-stone-500">
                          Retirar no local da Sugar Food
                        </span>
                      </span>
                    </button>
                  </div>

                  {errors.deliveryMethod && (
                    <p className="mt-1.5 text-xs font-medium text-[#B92835]">
                      {errors.deliveryMethod}
                    </p>
                  )}
                </section>

                {/* 3A. Campos de entrega (exibidos somente se Entrega) */}
                {formData.deliveryMethod === 'entrega' && (
                  <section
                    aria-labelledby="checkout-address-heading"
                    className="rounded-2xl border border-stone-200 bg-[#FAF7F2]/70 p-4 sm:p-5"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#B92835]" aria-hidden="true" />
                      <h3
                        id="checkout-address-heading"
                        className="font-serif text-lg font-semibold text-[#112419]"
                      >
                        Endereço de entrega
                      </h3>
                    </div>

                    <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-6">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="checkout-cep"
                          className="block text-xs font-semibold uppercase tracking-[0.08em] text-stone-700"
                        >
                          CEP <span className="font-normal text-stone-400">(opcional)</span>
                        </label>
                        <input
                          id="checkout-cep"
                          type="text"
                          inputMode="numeric"
                          value={formData.cep}
                          onChange={(e) => updateField('cep', formatCep(e.target.value))}
                          placeholder="00000-000"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#112419] placeholder:text-stone-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#236442]"
                        />
                      </div>

                      <div className="sm:col-span-4">
                        <label
                          htmlFor="checkout-street"
                          className="block text-xs font-semibold uppercase tracking-[0.08em] text-stone-700"
                        >
                          Rua / Avenida <span className="text-[#B92835]">*</span>
                        </label>
                        <input
                          id="checkout-street"
                          type="text"
                          value={formData.street}
                          onChange={(e) => updateField('street', e.target.value)}
                          placeholder="Nome da rua ou avenida"
                          aria-invalid={Boolean(errors.street)}
                          className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#112419] placeholder:text-stone-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#236442] ${
                            errors.street ? 'border-[#B92835]' : 'border-stone-300'
                          }`}
                        />
                        {errors.street && (
                          <p className="mt-1 text-xs font-medium text-[#B92835]">
                            {errors.street}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="checkout-number"
                          className="block text-xs font-semibold uppercase tracking-[0.08em] text-stone-700"
                        >
                          Número <span className="text-[#B92835]">*</span>
                        </label>
                        <input
                          id="checkout-number"
                          type="text"
                          value={formData.number}
                          onChange={(e) => updateField('number', e.target.value)}
                          placeholder="Ex: 123"
                          aria-invalid={Boolean(errors.number)}
                          className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#112419] placeholder:text-stone-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#236442] ${
                            errors.number ? 'border-[#B92835]' : 'border-stone-300'
                          }`}
                        />
                        {errors.number && (
                          <p className="mt-1 text-xs font-medium text-[#B92835]">
                            {errors.number}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-4">
                        <label
                          htmlFor="checkout-neighborhood"
                          className="block text-xs font-semibold uppercase tracking-[0.08em] text-stone-700"
                        >
                          Bairro <span className="text-[#B92835]">*</span>
                        </label>
                        <input
                          id="checkout-neighborhood"
                          type="text"
                          value={formData.neighborhood}
                          onChange={(e) => updateField('neighborhood', e.target.value)}
                          placeholder="Nome do bairro"
                          aria-invalid={Boolean(errors.neighborhood)}
                          className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#112419] placeholder:text-stone-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#236442] ${
                            errors.neighborhood ? 'border-[#B92835]' : 'border-stone-300'
                          }`}
                        />
                        {errors.neighborhood && (
                          <p className="mt-1 text-xs font-medium text-[#B92835]">
                            {errors.neighborhood}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-3">
                        <label
                          htmlFor="checkout-complement"
                          className="block text-xs font-semibold uppercase tracking-[0.08em] text-stone-700"
                        >
                          Complemento{' '}
                          <span className="font-normal text-stone-400">(opcional)</span>
                        </label>
                        <input
                          id="checkout-complement"
                          type="text"
                          value={formData.complement}
                          onChange={(e) => updateField('complement', e.target.value)}
                          placeholder="Apartamento, bloco, casa..."
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#112419] placeholder:text-stone-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#236442]"
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <label
                          htmlFor="checkout-reference"
                          className="block text-xs font-semibold uppercase tracking-[0.08em] text-stone-700"
                        >
                          Ponto de referência{' '}
                          <span className="font-normal text-stone-400">(opcional)</span>
                        </label>
                        <input
                          id="checkout-reference"
                          type="text"
                          value={formData.reference}
                          onChange={(e) => updateField('reference', e.target.value)}
                          placeholder="Próximo a..."
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#112419] placeholder:text-stone-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#236442]"
                        />
                      </div>
                    </div>
                  </section>
                )}

                {/* 3B. Bloco de retirada */}
                {formData.deliveryMethod === 'retirada' && (
                  <section
                    aria-labelledby="checkout-pickup-heading"
                    className="rounded-2xl border border-[#236442]/30 bg-[#236442]/8 p-4 sm:p-5"
                  >
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#236442] text-white">
                        <Store className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3
                          id="checkout-pickup-heading"
                          className="font-serif text-lg font-semibold text-[#112419]"
                        >
                          Retirada no local da Sugar Food
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-stone-700">
                          Seu pedido ficará disponível para retirada presencial no local da Sugar Food:
                        </p>
                        <p className="mt-2 rounded-xl border border-[#236442]/20 bg-white px-3.5 py-2.5 text-sm font-medium text-[#112419]">
                          {pickupAddress}
                        </p>
                      </div>
                    </div>
                  </section>
                )}

                {/* 4. Observações */}
                <section aria-labelledby="checkout-notes-heading">
                  <label
                    id="checkout-notes-heading"
                    htmlFor="checkout-notes"
                    className="block font-serif text-lg font-semibold text-[#112419]"
                  >
                    Observações
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="Tem alguma informação adicional sobre seu pedido? Escreva aqui."
                    className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#112419] placeholder:text-stone-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#236442]"
                  />
                </section>

                {/* 5. Resumo do pedido */}
                <section
                  aria-labelledby="checkout-summary-heading"
                  className="rounded-2xl border border-stone-200 bg-[#FAF7F2] p-4 sm:p-5"
                >
                  <h3
                    id="checkout-summary-heading"
                    className="font-serif text-lg font-semibold text-[#112419]"
                  >
                    Resumo do pedido
                  </h3>

                  <div className="mt-3 divide-y divide-stone-200/80">
                    {items.map((item) => {
                      const itemSubtotal = getCartItemSubtotal(item);
                      const hasMixedFlavorPrices =
                        item.selectionType === 'flavor-mix' &&
                        item.selectedFlavors &&
                        new Set(item.selectedFlavors.map((f) => f.unitPrice ?? item.unitPrice)).size > 1;
                      return (
                        <div key={item.cartItemId} className="py-2.5 text-sm">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-[#112419]">
                                {item.name}
                              </p>
                              {item.selectionType === 'required-option' &&
                                item.selectedOption && (
                                  <p className="text-xs text-stone-600">
                                    Opção: {item.selectedOption.label} · {item.quantity}{' '}
                                    {item.quantity === 1 ? 'unidade' : 'unidades'}
                                  </p>
                                )}
                              {item.selectionType === 'flavor-mix' &&
                                item.selectedFlavors && (
                                  <div className="mt-1 space-y-0.5 text-xs text-stone-600">
                                    {item.selectedFlavors.map((flavor) => (
                                      <p key={flavor.flavorId}>
                                        {flavor.label}: {flavor.quantity}{' '}
                                        {flavor.quantity === 1 ? 'unidade' : 'unidades'}
                                        {hasMixedFlavorPrices && (
                                          <span className="text-stone-500">
                                            {' '}
                                            ({formatCurrency(flavor.unitPrice ?? item.unitPrice)}/un.)
                                          </span>
                                        )}
                                      </p>
                                    ))}
                                    <p className="font-medium text-[#236442]">
                                      Quantidade total: {item.quantity}
                                    </p>
                                  </div>
                                )}
                              {item.selectionType === 'simple' && (
                                <p className="text-xs text-stone-600">
                                  Quantidade: {item.quantity}
                                </p>
                              )}
                              {!(item.selectionType === 'flavor-mix' && hasMixedFlavorPrices) && (
                                <p className="text-xs text-stone-500">
                                  Unitário:{' '}
                                  {formatCurrency(
                                    item.selectionType === 'flavor-mix' && item.selectedFlavors?.[0]
                                      ? (item.selectedFlavors[0].unitPrice ?? item.unitPrice)
                                      : item.unitPrice
                                  )}
                                </p>
                              )}
                            </div>
                            <span className="shrink-0 [font-family:system-ui] font-bold tabular-nums text-[#B92835]">
                              {formatCurrency(itemSubtotal)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Detalhes logísticos no resumo */}
                  {formData.deliveryMethod && (
                    <div className="mt-3 border-t border-stone-200/80 pt-3 text-xs text-stone-600">
                      <p>
                        <strong className="font-semibold text-[#112419]">
                          Forma de recebimento:
                        </strong>{' '}
                        {formData.deliveryMethod === 'entrega' ? 'Entrega' : 'Retirada'}
                      </p>

                      {formData.deliveryMethod === 'entrega' &&
                        (formData.street || formData.number || formData.neighborhood) && (
                          <p className="mt-1">
                            <strong className="font-semibold text-[#112419]">
                              Endereço:
                            </strong>{' '}
                            {[
                              formData.street && `${formData.street}`,
                              formData.number && `nº ${formData.number}`,
                              formData.neighborhood,
                              formData.cep && `CEP ${formData.cep}`,
                              formData.complement,
                              formData.reference && `Ref: ${formData.reference}`,
                            ]
                              .filter(Boolean)
                              .join(', ')}
                          </p>
                        )}

                      {formData.deliveryMethod === 'retirada' && (
                        <p className="mt-1">
                          <strong className="font-semibold text-[#112419]">
                            Local de retirada:
                          </strong>{' '}
                          {pickupAddress}
                        </p>
                      )}
                    </div>
                  )}

                  {formData.notes.trim() && (
                    <div className="mt-2.5 border-t border-stone-200/80 pt-2.5 text-xs text-stone-600">
                      <strong className="font-semibold text-[#112419]">
                        Observações:
                      </strong>{' '}
                      {formData.notes.trim()}
                    </div>
                  )}

                  {/* Totais */}
                  <div className="mt-3 space-y-1.5 border-t border-stone-200 pt-3 text-sm">
                    <div className="flex items-center justify-between text-stone-700">
                      <span>Subtotal dos produtos</span>
                      <span className="[font-family:system-ui] font-semibold tabular-nums">
                        {formatCurrency(subtotal)}
                      </span>
                    </div>

                    {formData.deliveryMethod === 'entrega' && deliveryFee !== null && (
                      <div className="flex items-center justify-between text-stone-700">
                        <span>Taxa de entrega</span>
                        <span className="[font-family:system-ui] font-semibold tabular-nums">
                          {formatCurrency(deliveryFee)}
                        </span>
                      </div>
                    )}

                    <div className="flex items-baseline justify-between pt-1">
                      <span className="font-serif text-base font-semibold text-[#112419]">
                        Total do pedido
                      </span>
                      <span className="[font-family:system-ui] text-xl font-bold tabular-nums text-[#B92835]">
                        {formatCurrency(orderTotal)}
                      </span>
                    </div>
                  </div>
                </section>
              </div>

              {/* Rodapé do checkout */}
              <div className="shrink-0 border-t border-stone-200 bg-white px-5 py-4 sm:px-6">
                {Object.keys(errors).length > 0 && (
                  <p
                    role="alert"
                    className="mb-3 rounded-xl border border-[#B92835]/30 bg-[#B92835]/8 px-3.5 py-2 text-xs font-medium text-[#981D28]"
                  >
                    Revise os campos obrigatórios destacados acima para confirmar seu pedido.
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#236442] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(35,100,66,0.28)] transition-colors hover:bg-[#1A4B31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236442]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Confirmar pedido</span>
                </button>
              </div>
            </form>
          )
        ) : (
          /* Tela de orientação após gerar o link do WhatsApp */
          <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6 sm:py-8">
            <div className="mx-auto max-w-lg text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#236442]/12 text-[#236442]">
                <MessageCircle className="h-7 w-7" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#112419]">
                Envie a mensagem no WhatsApp para concluir
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                Preparamos seu pedido completo e abrimos uma conversa no WhatsApp.{' '}
                <strong className="font-semibold text-[#112419]">
                  Clique em enviar dentro do WhatsApp
                </strong>{' '}
                para que a equipe da Sugar Food receba seu pedido.
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                <a
                  href={generatedWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#236442] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(35,100,66,0.28)] transition-colors hover:bg-[#1A4B31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236442]"
                >
                  <span>Abrir WhatsApp</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-[#112419] transition-colors hover:border-[#236442] hover:text-[#236442] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236442]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#236442]" aria-hidden="true" />
                      <span>Mensagem copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copiar mensagem</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 rounded-2xl border border-stone-200 bg-[#FAF7F2] p-4 text-left">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-500">
                  Prévia da mensagem do pedido
                </p>
                <pre className="mt-2 max-h-48 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-stone-700">
                  {generatedMessage}
                </pre>
              </div>

              <div className="mt-6 flex flex-col items-center justify-center gap-2 border-t border-stone-200 pt-5 sm:flex-row sm:gap-4">
                <button
                  type="button"
                  onClick={closeCheckout}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-stone-300 bg-white px-5 py-2 text-xs font-semibold text-[#112419] transition-colors hover:border-[#112419]"
                >
                  Voltar ao site (manter carrinho)
                </button>

                <button
                  type="button"
                  onClick={handleClearAndFinish}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full px-4 py-2 text-xs font-medium text-stone-500 underline-offset-4 transition-colors hover:text-[#B92835] hover:underline"
                >
                  Já enviei — limpar carrinho
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
