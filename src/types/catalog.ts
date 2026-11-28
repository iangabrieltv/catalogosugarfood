export type CategoryId = string;

export interface CategoryOption {
  id: CategoryId;
  label: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  categoryLabel: string;
  shortDescription: string;
  price: number;
  formattedPrice: string;
  imageUrl: string;
  imageAlt: string;
  isFavorite: boolean;
  highlightLabel?: string;
  /**
   * Marca explícita de conteúdo demonstrativo/provisório da Etapa 1.
   * Os produtos, descrições e preços definitivos serão fornecidos pela Sugar Food.
   */
  isProvisional: boolean;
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
