import { CartItem, CheckoutFormData } from '../types/catalog';

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatCurrency(value: number): string {
  return brlFormatter.format(value);
}

export function extractDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function formatBrazilPhone(value: string): string {
  const digits = extractDigits(value).slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function formatCep(value: string): string {
  const digits = extractDigits(value).slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

export function getCartItemSubtotal(item: CartItem): number {
  if (item.selectionType === 'flavor-mix' && item.selectedFlavors) {
    return item.selectedFlavors.reduce(
      (sum, flavor) => sum + (flavor.unitPrice ?? item.unitPrice) * flavor.quantity,
      0
    );
  }
  return item.unitPrice * item.quantity;
}

export function buildWhatsAppOrderMessage({
  items,
  formData,
  subtotal,
  deliveryFee,
  total,
  pickupAddress,
}: {
  items: CartItem[];
  formData: CheckoutFormData;
  subtotal: number;
  deliveryFee: number | null;
  total: number;
  pickupAddress: string;
}): string {
  const lines: string[] = [];

  lines.push('🎄 *NOVO PEDIDO — SUGAR FOOD*');
  lines.push('');
  lines.push('*DADOS DO CLIENTE*');
  lines.push(`Nome: ${formData.customerName.trim()}`);
  lines.push(`WhatsApp: ${formData.customerWhatsapp.trim()}`);
  lines.push('');
  lines.push('*FORMA DE RECEBIMENTO*');
  lines.push(formData.deliveryMethod === 'entrega' ? 'Entrega' : 'Retirada');
  lines.push('');

  if (formData.deliveryMethod === 'entrega') {
    lines.push('*ENDEREÇO DE ENTREGA*');
    if (formData.cep.trim()) {
      lines.push(`CEP: ${formData.cep.trim()}`);
    }
    lines.push(`Rua: ${formData.street.trim()}`);
    lines.push(`Número: ${formData.number.trim()}`);
    lines.push(`Bairro: ${formData.neighborhood.trim()}`);
    if (formData.complement.trim()) {
      lines.push(`Complemento: ${formData.complement.trim()}`);
    }
    if (formData.reference.trim()) {
      lines.push(`Ponto de referência: ${formData.reference.trim()}`);
    }
  } else {
    lines.push('*RETIRADA*');
    lines.push(`Local: ${pickupAddress}`);
  }

  lines.push('');
  lines.push('*PRODUTOS DO PEDIDO*');

  items.forEach((item) => {
    const itemSubtotal = getCartItemSubtotal(item);
    lines.push('');
    lines.push(`*${item.name.toUpperCase()}*`);

    if (item.selectionType === 'required-option' && item.selectedOption) {
      lines.push(`Opção: ${item.selectedOption.label}`);
      lines.push(`Quantidade: ${item.quantity}`);
      lines.push(`Preço unitário: ${formatCurrency(item.unitPrice)}`);
    } else if (item.selectionType === 'flavor-mix' && item.selectedFlavors) {
      const activeFlavors = item.selectedFlavors.filter((f) => f.quantity > 0);
      const uniquePrices = new Set(
        activeFlavors.map((f) => f.unitPrice ?? item.unitPrice)
      );
      const hasMixedPrices = uniquePrices.size > 1;

      activeFlavors.forEach((flavor) => {
        const unitWord = flavor.quantity === 1 ? 'unidade' : 'unidades';
        const flavorPrice = flavor.unitPrice ?? item.unitPrice;
        lines.push(
          hasMixedPrices
            ? `${flavor.label}: ${flavor.quantity} ${unitWord} (${formatCurrency(flavorPrice)}/un.).`
            : `${flavor.label}: ${flavor.quantity} ${unitWord}.`
        );
      });
      lines.push(`Quantidade total: ${item.quantity}.`);
      if (!hasMixedPrices && activeFlavors.length > 0) {
        lines.push(
          `Preço unitário: ${formatCurrency(activeFlavors[0].unitPrice ?? item.unitPrice)}`
        );
      }
    } else {
      lines.push(`Quantidade: ${item.quantity}`);
      lines.push(`Preço unitário: ${formatCurrency(item.unitPrice)}`);
    }

    lines.push(`Subtotal: ${formatCurrency(itemSubtotal)}.`);
  });

  lines.push('');
  lines.push('*RESUMO FINANCEIRO*');
  lines.push(`Subtotal dos produtos: ${formatCurrency(subtotal)}.`);
  if (formData.deliveryMethod === 'entrega' && deliveryFee !== null) {
    lines.push(`Entrega: ${formatCurrency(deliveryFee)}.`);
  }
  lines.push(`Total: ${formatCurrency(total)}.`);
  lines.push('');
  lines.push('*OBSERVAÇÕES*');
  lines.push(formData.notes.trim() ? formData.notes.trim() : 'Nenhuma observação.');
  lines.push('');
  lines.push('Olá! Gostaria de confirmar meu pedido de Natal com a Sugar Food. ❤️');

  return lines.join('\n');
}

export function buildWhatsAppUrl(configuredNumber: string, message: string): string {
  const cleanDigits = extractDigits(configuredNumber);
  const encodedText = encodeURIComponent(message);
  if (cleanDigits) {
    return `https://api.whatsapp.com/send?phone=${cleanDigits}&text=${encodedText}`;
  }
  return `https://api.whatsapp.com/send?text=${encodedText}`;
}
