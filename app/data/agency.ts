export type SegmentId = 'burger' | 'acai' | 'sorvete' | 'milkshake'

export interface SolutionItem {
  id: string
  icon: 'layout' | 'menu' | 'sparkles'
  accent: string
  title: string
  description: string
  highlights: string[]
}

export interface DemoProduct {
  name: string
  detail: string
  price: string
}

export interface SegmentItem {
  id: SegmentId
  label: string
  accent: string
  image: string
  tagline: string
  sampleBrand: string
  sampleHeadline: string
  products: DemoProduct[]
}

export interface PlanItem {
  id: string
  name: string
  price: string
  billing: string
  description: string
  featured?: boolean
  accent: string
  features: string[]
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'website',
    icon: 'layout',
    accent: '#2563EB',
    title: 'Sites & Landing Pages',
    description:
      'Páginas rápidas, bonitas e pensadas para transformar visitantes do Instagram e Google em clientes reais.',
    highlights: [
      'Design exclusivo com as cores da marca',
      'Experiência fluida no celular e desktop',
      'Otimizado para aparecer no Google local'
    ]
  },
  {
    id: 'digital-menu',
    icon: 'menu',
    accent: '#7C2AE8',
    title: 'Cardápio Digital Interativo',
    description:
      'Seu catálogo organizado por categorias com fotos de dar água na boca e pedido direto no WhatsApp, sem comissões.',
    highlights: [
      'Categorias, filtros e busca instantânea',
      'Atualização fácil de preços e itens',
      'Zero taxa por pedido realizado'
    ]
  },
  {
    id: 'branding',
    icon: 'sparkles',
    accent: '#EC4899',
    title: 'Presença & Conversão',
    description:
      'Estruturamos toda a vitrine digital do seu negócio gastronômico para passar autoridade e aumentar o ticket médio.',
    highlights: [
      'Destaque para combos e mais pedidos',
      'Botões estratégicos de ação e delivery',
      'Integração rápida com redes sociais'
    ]
  }
]

export const SEGMENTS: SegmentItem[] = [
  {
    id: 'burger',
    label: 'Lanches & Salgados',
    accent: '#2563EB',
    image: '/images/cat-burger.jpg',
    tagline: 'Cardápios ágeis para lanchonetes, restaurantes, marmitarias e delivery.',
    sampleBrand: 'Brava Cozinha',
    sampleHeadline: 'Feito na hora para o seu pedido',
    products: [
      { name: 'Smash Duplo Cheddar', detail: '180g • Pão brioche', price: 'R$ 32,90' },
      { name: 'Bacon Melt Especial', detail: '160g • Bacon crocante', price: 'R$ 36,90' },
      { name: 'Combo da Casa + Fritas', detail: 'Lanche + acompanhamento + bebida', price: 'R$ 49,90' }
    ]
  },
  {
    id: 'acai',
    label: 'Bowls & Naturais',
    accent: '#7C2AE8',
    image: '/images/cat-acai.jpg',
    tagline: 'Organize tamanhos, adicionais e combinações sem confundir o cliente.',
    sampleBrand: 'Verde & Roxo',
    sampleHeadline: 'Leve, fresco e do seu jeito',
    products: [
      { name: 'Açaí Tropical 500ml', detail: 'Banana, morango e granola', price: 'R$ 26,00' },
      { name: 'Bowl Ninho & Avelã', detail: 'Camadas cremosas', price: 'R$ 31,50' },
      { name: 'Opção Fit Zero Açúcar', detail: '400ml • Com kiwi e chia', price: 'R$ 27,00' }
    ]
  },
  {
    id: 'sorvete',
    label: 'Sobremesas & Gelados',
    accent: '#3B82F6',
    image: '/images/cat-sorvete.jpg',
    tagline: 'Valorize cores, sabores artesanais, taças e pedidos para viagem.',
    sampleBrand: 'Solare Gelato',
    sampleHeadline: 'Sabores frescos todos os dias',
    products: [
      { name: 'Pistache & Flor de Sal', detail: '2 bolas artesanais', price: 'R$ 22,00' },
      { name: 'Sorbet Manga & Maracujá', detail: '100% fruta natural', price: 'R$ 18,50' },
      { name: 'Sundae Brownie Quente', detail: 'Brownie 70% + baunilha', price: 'R$ 27,90' }
    ]
  },
  {
    id: 'milkshake',
    label: 'Bebidas & Doces',
    accent: '#EC4899',
    image: '/images/cat-milkshake.jpg',
    tagline: 'Vitrines vibrantes para confeitarias, cafés, docerias e bebidas.',
    sampleBrand: 'Pop Doce Bar',
    sampleHeadline: 'Sabor e cremosidade em cada pedido',
    products: [
      { name: 'Morango Pop 400ml', detail: 'Geleia artesanal + chantilly', price: 'R$ 24,90' },
      { name: 'Cookies & Cream', detail: 'Extra cremoso', price: 'R$ 25,90' },
      { name: 'Doce de Leite & Café', detail: 'Toque de espresso suave', price: 'R$ 26,90' }
    ]
  }
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Briefing rápido',
    description:
      'Entendemos seu cardápio, cores da marca, público e como seus clientes fazem pedidos hoje.'
  },
  {
    step: '02',
    title: 'Design sob medida',
    description:
      'Criamos o layout moderno da sua página ou cardápio digital com foco total em celular e conversão.'
  },
  {
    step: '03',
    title: 'Publicação & suporte',
    description:
      'Colocamos tudo no ar pronto para divulgar no Instagram e Google, com suporte para ajustes.'
  }
]

export const PLANS: PlanItem[] = [
  {
    id: 'Cardápio Digital',
    name: 'Cardápio Digital',
    price: 'R$ 100',
    billing: 'pagamento único',
    description: 'Ideal para quem quer começar a receber pedidos organizados no celular sem pagar taxas.',
    accent: '#7C2AE8',
    features: [
      'Categorias ilimitadas de produtos',
      'Pedido direto no WhatsApp',
      'Link personalizado para bio do Instagram',
      'Adaptado para celular e tablet',
      'Entrega em até 5 dias úteis'
    ]
  },
  {
    id: 'Site + Cardápio',
    name: 'Site + Cardápio',
    price: 'R$ 150',
    billing: 'pagamento único',
    description: 'Nossa solução completa para qualquer negócio do ramo alimentício que quer mais presença e vendas.',
    featured: true,
    accent: '#2563EB',
    features: [
      'Landing page moderna e exclusiva',
      'Cardápio digital completo integrado',
      'Seção de destaques e combos',
      'Otimização para Google local',
      'Entrega em até 7 dias úteis'
    ]
  },
  {
    id: 'Projeto Sob Medida',
    name: 'Sob Medida',
    price: 'Sob consulta',
    billing: 'escopo personalizado',
    description: 'Para redes, franquias ou marcas que precisam de múltiplas unidades e recursos extras.',
    accent: '#EC4899',
    features: [
      'Múltiplas lojas ou filiais',
      'Integração com sistemas e pagamentos',
      'Direção criativa e seções personalizadas',
      'Acompanhamento prioritário',
      'Cronograma dedicado'
    ]
  }
]
