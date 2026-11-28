import { CategoryOption, Product } from '../types/catalog';

/**
 * Categorias de exemplo para a Etapa 1.
 * A estrutura é dinâmica e permite adicionar, renomear ou remover categorias
 * sem alterar os componentes da interface.
 */
export const CATALOG_CATEGORIES: CategoryOption[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'brownies', label: 'Brownies' },
  { id: 'panetones', label: 'Panetones' },
  { id: 'bolos', label: 'Bolos' },
  { id: 'kits', label: 'Kits' },
];

/**
 * DADOS PROVISÓRIOS DE DEMONSTRAÇÃO (Etapa 1)
 * Substituir imagens, títulos, descrições e preços pelos dados oficiais da Sugar Food.
 */
export const PROVISIONAL_PRODUCTS: Product[] = [
  {
    id: 'demo-brownie-classico',
    slug: 'brownie-tradicional-nozes-provisorio',
    name: 'Brownie Clássico com Nozes',
    categoryId: 'brownies',
    categoryLabel: 'Brownies',
    shortDescription:
      'Massa intensa de chocolate meio amargo com casquinha crocante e nozes selecionadas. (Item provisório)',
    price: 48,
    formattedPrice: 'R$ 48,00',
    imageUrl: '/src/assets/images/product_brownie_tradicional_1795878086854.jpg',
    imageAlt: 'Fatias de brownie artesanal com chocolate amargo e nozes sobre prato cerâmico branco',
    isFavorite: true,
    highlightLabel: 'Destaque de Natal',
    isProvisional: true,
  },
  {
    id: 'demo-panetone-trufado',
    slug: 'panetone-trufado-chocolate-provisorio',
    name: 'Panetone Trufado Artesanal',
    categoryId: 'panetones',
    categoryLabel: 'Panetones',
    shortDescription:
      'Massa macia de fermentação natural generosamente recheada com ganache cremosa de chocolate. (Item provisório)',
    price: 96,
    formattedPrice: 'R$ 96,00',
    imageUrl: '/src/assets/images/product_panetone_trufado_1795878086727.jpg',
    imageAlt: 'Panetone artesanal cortado ao meio revelando recheio cremoso de chocolate escuro',
    isFavorite: true,
    highlightLabel: 'Edição Limitada',
    isProvisional: true,
  },
  {
    id: 'demo-kit-natalino',
    slug: 'kit-presente-natal-sugar-provisorio',
    name: 'Caixa Presente de Natal',
    categoryId: 'kits',
    categoryLabel: 'Kits',
    shortDescription:
      'Seleção especial para presentear com brownies, trufas finas e doces embalados em caixa festiva. (Item provisório)',
    price: 128,
    formattedPrice: 'R$ 128,00',
    imageUrl: '/src/assets/images/product_kit_presente_1795878088325.jpg',
    imageAlt: 'Caixa presente natalina verde com fita bordô contendo brownies e trufas gourmet',
    isFavorite: true,
    highlightLabel: 'Para Presentear',
    isProvisional: true,
  },
  {
    id: 'demo-bolo-celebracao',
    slug: 'bolo-festivo-frutas-vermelhas-provisorio',
    name: 'Bolo Festivo da Ceia',
    categoryId: 'bolos',
    categoryLabel: 'Bolos',
    shortDescription:
      'Bolo artesanal com cobertura suave, calda de chocolate amargo e frutas vermelhas frescas. (Item provisório)',
    price: 145,
    formattedPrice: 'R$ 145,00',
    imageUrl: '/src/assets/images/product_bolo_natalino_1795878088058.jpg',
    imageAlt: 'Bolo festivo branco decorado com ganache de chocolate e frutas vermelhas frescas',
    isFavorite: false,
    isProvisional: true,
  },
  {
    id: 'demo-brownie-recheado',
    slug: 'brownie-recheado-avela-provisorio',
    name: 'Brownie Recheado de Avelã',
    categoryId: 'brownies',
    categoryLabel: 'Brownies',
    shortDescription:
      'Camadas úmidas de brownie de cacau intercaladas com creme artesanal de avelã e chocolate branco. (Item provisório)',
    price: 54,
    formattedPrice: 'R$ 54,00',
    imageUrl: '/src/assets/images/product_brownie_recheado_1795878088406.jpg',
    imageAlt: 'Sanduíche de brownie de chocolate cortado ao meio com recheio cremoso de avelã',
    isFavorite: false,
    isProvisional: true,
  },
];
