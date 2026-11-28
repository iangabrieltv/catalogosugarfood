export type CategoryId = string;

export interface CategoryOption {
  id: CategoryId;
  label: string;
}

export type ProductSelectionType = 'simple' | 'required-option' | 'flavor-mix';

export interface ProductOption {
  id: string;
  label: string;
  price: number;
}

export interface FlavorOption {
  id: string;
  label: string;
  price?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  categoryLabel: string;
  shortDescription: string;
  price: number;
  imageUrl: string;
  imageAlt: string;
  isFavorite: boolean;
  favoriteTitle?: string;
  favoriteDisplayPrice?: number;
  favoriteDefaultOptionId?: string;
  favoriteDefaultFlavorId?: string;
  isGiftKit?: boolean;
  highlightLabel?: string;
  isAvailable: boolean;
  selectionType: ProductSelectionType;
  optionsLabel?: string;
  options?: ProductOption[];
  flavors?: FlavorOption[];
}

export interface CartItemFlavor {
  flavorId: string;
  label: string;
  quantity: number;
  unitPrice?: number;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  categoryLabel: string;
  imageUrl: string;
  imageAlt: string;
  selectionType: ProductSelectionType;
  unitPrice: number;
  quantity: number;
  selectedOption?: ProductOption;
  selectedFlavors?: CartItemFlavor[];
}

export type DeliveryMethod = 'entrega' | 'retirada';

export interface CheckoutFormData {
  customerName: string;
  customerWhatsapp: string;
  deliveryMethod: DeliveryMethod | '';
  cep: string;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
  reference: string;
  notes: string;
}

export type StoreInfoKey =
  | 'como-funciona'
  | 'producao'
  | 'mimos-corporativos'
  | 'itens-limitados';

export interface StoreInfoBlock {
  id: StoreInfoKey;
  title: string;
  summary: string;
  pendingNote?: string;
}
