import { StoreInfoBlock } from '../types/catalog';

export const STORE_CONFIG = {
  brandName: 'Sugar Food',
  brandSubtitle: 'Doces Gourmet',
  fullBrandTitle: 'Sugar Food — Doces Gourmet',
  /**
   * Logo oficial vertical fornecida pela Sugar Food (branca em fundo transparente).
   */
  logoUrl: '/assets/aistudio/Design_sem_nome__1__ad03af19.png',
  /**
   * Logo oficial horizontal fornecida pela Sugar Food para o cabeçalho.
   */
  horizontalLogoUrl: '/assets/aistudio/O_Natal_ficamais_docecom_a_Sugar._f0bcbf13.png',
  hero: {
    kicker: 'Coleção de Natal',
    titlePrefix: 'Os últimos dias do ano',
    titleMiddle: 'são feitos para',
    titleAccent: 'adoçar afetos.',
    description: 'O Natal fica melhor quando é artesanal',
    primaryCtaLabel: 'Explorar catálogo',
    secondaryCtaLabel: 'Como encomendar',
    /**
     * Vídeo oficial em loop da Sugar Food para o fundo da Hero.
     */
    videoUrl: '/assets/aistudio/Untitled_Scene_11-28_15_34_44_20261128123923_b70a5a99.mp4',
    imageUrl: '/src/assets/images/hero_christmas_sweets_1795878086046.jpg',
    imageAlt:
      'Mesa natalina com brownies de chocolate amargo, panetone recheado com ganache e trufas artesanais',
  },
  brandStrip: {
    message:
      'Confeitaria artesanal preparada com cuidado e ingredientes selecionados para celebrar à mesa.',
    seasonLabel: 'Edição Especial de Natal',
  },
  favoritesSection: {
    kicker: 'Seleção em destaque',
    title: 'Os queridinhos do Natal',
    description: 'Uma seleção especial dos nossos produtos favoritos.',
  },
  catalogSection: {
    kicker: 'Cardápio completo',
    title: 'Nosso catálogo',
    description: 'Encontre o doce perfeito para celebrar com quem você ama.',
  },
  infoSection: {
    kicker: 'Atendimento e logística',
    title: 'Informações de encomenda',
    description:
      'Confira como funciona a produção sob encomenda, prazos e confirmação dos pedidos de Natal da Sugar Food.',
  },
  checkout: {
    /**
     * NÚMERO OFICIAL DE WHATSAPP DA SUGAR FOOD (CONFIGURÁVEL)
     * Insira apenas dígitos com código do país + DDD + número.
     * Exemplo: '5511999999999'
     */
    whatsappNumber: '',
    /**
     * ENDEREÇO OFICIAL PARA RETIRADA (CONFIGURÁVEL)
     * Substitua este texto pelo endereço completo de retirada da Sugar Food.
     */
    pickupAddress:
      'Rua São Nicolau, 244, Brasília, Arapiraca - AL - CEP 57313-090',
    /**
     * TAXA DE ENTREGA (CONFIGURÁVEL)
     * Mantenha null enquanto não houver taxa fixa definida.
     * Quando definida, informe o valor numérico em reais (ex: 15).
     */
    deliveryFee: null as number | null,
  },
  footer: {
    christmasMessage:
      'Que o seu Natal seja repleto de afeto, partilha e momentos doces ao redor da mesa.',
    institutionalNote: 'Sugar Food — Doces Gourmet. Encomendas especiais de Natal.',
  },
} as const;

export const STORE_INFO_BLOCKS: StoreInfoBlock[] = [
  {
    id: 'como-funciona',
    title: 'Como funciona',
    summary:
      'Para confirmar sua encomenda, é necessário realizar o pagamento de 50% do valor total no momento do pedido. Os 50% restantes deverão ser pagos na retirada ou no momento da entrega.',
  },
  {
    id: 'producao',
    title: 'Produção sob encomenda',
    summary:
      'Não trabalhamos com pronta-entrega. Todos os nossos produtos são preparados sob encomenda, com carinho e cuidado para cada cliente.',
  },
  {
    id: 'mimos-corporativos',
    title: 'Mimos corporativos',
    summary:
      'As encomendas de mimos corporativos devem ser realizadas com pelo menos 5 dias de antecedência da data prevista para entrega ou retirada, garantindo tempo para preparar cada detalhe.',
  },
  {
    id: 'itens-limitados',
    title: 'Itens limitados',
    summary:
      'Nossos produtos e kits possuem disponibilidade limitada. Para garantir os itens desejados, recomendamos realizar sua encomenda o quanto antes.',
  },
];
