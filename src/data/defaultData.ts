import { BeerProduct, DistributorConfig, QuickAction, TrustBadge, FAQItem } from '../types';
import { SANTTEO_SHIELD_BASE64 } from './logoBase64';

export const DEFAULT_TRUST_BADGES: TrustBadge[] = [
  {
    id: 'badge-1',
    title: 'Entrega Pontual',
    subtitle: 'Balneário Camboriú e Região',
    icon: 'Truck'
  },
  {
    id: 'badge-2',
    title: 'Chopp Sempre Gelado',
    subtitle: 'Direto da câmara fria',
    icon: 'Beer'
  },
  {
    id: 'badge-3',
    title: 'Chopeiras Testadas',
    subtitle: 'Higienizadas a cada uso',
    icon: 'ShieldCheck'
  },
  {
    id: 'badge-4',
    title: 'Plantão WhatsApp',
    subtitle: '(47) 99753-8325',
    icon: 'MessageCircle'
  }
];

export const DEFAULT_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'A chopeira acompanha o barril?',
    answer: 'Sim! Em pedidos de barris de 30L ou 50L fornecemos a chopeira com kit completo regulado, cilindro de CO2 e instalação no seu evento sem complicação.'
  },
  {
    id: 'faq-2',
    question: 'Vocês entregam e instalam em Balneário Camboriú e Região?',
    answer: 'Sim! Entregamos pontualmente em Balneário Camboriú e Região, realizamos toda a instalação da chopeira e deixamos o chopp na temperatura ideal para você servir.'
  },
  {
    id: 'faq-3',
    question: 'Quais tamanhos de barril estão disponíveis?',
    answer: 'Trabalhamos com barris de 30 Litros e 50 Litros nos principais estilos (Pilsen, Capivara Little IPA, Chope de Vinho Edição Limitada, Frida e Kewitz Wit siciliano e tangerina), além de barril de 30 Litros na Vila Weissbier.'
  },
  {
    id: 'faq-4',
    question: 'Quais são as formas de pagamento?',
    answer: 'Aceitamos PIX oficial (CNPJ: 68.615.867/0001-95 - Titular: Renan da Silva Rocha) e Cartões de Crédito (com opção de parcelamento em até 12x) ou Débito.'
  },
  {
    id: 'faq-5',
    question: 'Quanto tempo antes devo fazer o pedido?',
    answer: 'Recomendamos reservar com antecedência para garantir chopeiras no fim de semana. Para pedidos de última hora, consulte disponibilidade no WhatsApp!'
  }
];

export const DEFAULT_CONFIG: DistributorConfig = {
  name: 'Santtêo',
  tagline: 'Distribuição & Fornecimento de Chopp',
  slogan: 'Barris de 30L e 50L • Chopeiras Elétricas • Balneário Camboriú e Região',
  logoUrl: SANTTEO_SHIELD_BASE64,
  primaryPhone: '5547997538325',
  supportPhone: '5547997538325',
  whatsappWelcomeMessage: 'Olá! Gostaria de fazer um pedido de chopp Santtêo para entrega em Balneário Camboriú e Região.',
  supportWelcomeMessage: 'Olá! Preciso de atendimento técnico sobre a chopeira ou evento em Balneário Camboriú e Região.',
  instagramUser: 'santteochopp',
  address: 'Balneário Camboriú e Região',
  cityState: 'Balneário Camboriú e Região',
  googleMapsUrl: 'https://maps.google.com/?q=Balneario+Camboriu+SC',
  pixKey: '68.615.867/0001-95',
  pixKeyType: 'CNPJ',
  pixName: 'Renan da Silva Rocha',
  workingHoursWeekday: 'Segunda a Sexta: 08:00 às 20:00',
  workingHoursWeekend: 'Sábado e Domingo: 08:00 às 22:00 (Plantão p/ Eventos)',
  deliveryZones: ['Balneário Camboriú e Região'],
  bannerBadge: '⚡ Chopp Santtêo em Balneário Camboriú e Região • Chopeiras Inclusas',
  freeChopeiraOnKegs: true,
  promoBanner: {
    enabled: true,
    title: 'Chopeira Elétrica Inclusa nos Barris de 30L e 50L',
    subtitle: 'Levamos o kit completo regulado com CO2 e instalação no seu evento em Balneário Camboriú e Região!',
    buttonText: 'Aproveitar Promoção',
    targetBeerId: 'pilsen'
  },
  trustBadges: DEFAULT_TRUST_BADGES,
  faqs: DEFAULT_FAQS
};

export const DEFAULT_BEERS: BeerProduct[] = [
  {
    id: 'pilsen',
    name: 'Pilsen',
    style: 'Pilsen',
    tagline: 'Nossa Pilsen! Leve, refrescante e dourada na medida certa.',
    description: 'Produzido com malte selecionado e lúpulos nobres. Espuma cremosa, colarinho persistente e sabor limpo e equilibrado. Disponível em barris de 30L e 50L — a escolha perfeita para churrascos e eventos.',
    abv: 4.8,
    ibu: 12,
    colorHex: '#E5A93C',
    badge: 'Campeão de Vendas',
    availableSizes: ['30L', '50L'],
    price30L: 405,
    price50L: 650,
    temperature: '0°C a 2°C',
    pairings: 'Churrasco, petiscos fritos, hambúrgueres e queijos leves',
  },
  {
    id: 'capivara-little-ipa',
    name: 'Capivara Little IPA',
    style: 'American IPA',
    tagline: 'Cítrica, aromática e com amargor marcante.',
    description: 'Uma American IPA vibrante com aromas intensos de frutas tropicais e cítricas, amargor equilibrado e final seco refrescante. Disponível em barris de 30L e 50L.',
    abv: 6.6,
    ibu: 65,
    colorHex: '#C67A1D',
    badge: '30L e 50L',
    availableSizes: ['30L', '50L'],
    price30L: 510,
    price50L: 850,
    temperature: '3°C a 5°C',
    pairings: 'Carnes defumadas, costela ao barbecue, queijos maturados e burgers gourmet',
  },
  {
    id: 'vila-weissbier',
    name: 'Vila Weissbier',
    style: 'Weissbier',
    tagline: 'Cerveja de trigo cremosa com notas de banana e cravo.',
    description: 'Clássica receita de trigo não filtrada com corpo aveludado, turvação natural, espuma densa e aromas delicados frutados e de especiarias. Disponível em barril de 30L.',
    abv: 5.2,
    ibu: 14,
    colorHex: '#DDA83A',
    badge: 'Super Refrescante',
    availableSizes: ['30L'],
    price30L: 440,
    temperature: '2°C a 4°C',
    pairings: 'Peixes, frutos do mar, saladas e culinária alemã',
  },
  {
    id: 'chope-de-vinho',
    name: 'Chope de Vinho Edição Limitada',
    style: 'Chopp de Vinho',
    tagline: 'Edição Limitada: doce, aveludado e irresistível.',
    description: 'A combinação equilibrada entre chope leve e vinho selecionado de cor púrpura intensa. Refrescante, adocicado e muito pedido em festas e celebrações. Disponível em barris de 30L e 50L.',
    abv: 5.5,
    ibu: 8,
    colorHex: '#72173C',
    badge: 'Edição Limitada',
    availableSizes: ['30L', '50L'],
    price30L: 510,
    price50L: 850,
    temperature: '1°C a 3°C',
    pairings: 'Sobremesas, massas, tábuas de frios e noites festivas',
  },
  {
    id: 'frida',
    name: 'Frida',
    style: 'Belgian Blond Ale',
    tagline: 'Dourada, frutada e premiada — um clássico de Blumenau.',
    description: 'Belgian Blond Ale equilibrada e aromática, com notas frutadas sutis, leve dulçor maltado e final macio. Um rótulo premiado ideal para ocasiões especiais. Disponível em barris de 30L e 50L.',
    abv: 7.0,
    ibu: 16,
    colorHex: '#D49B27',
    badge: 'Premiada',
    availableSizes: ['30L', '50L'],
    price30L: 480,
    price50L: 800,
    temperature: '2°C a 4°C',
    pairings: 'Queijos finos, frutos do mar, carnes brancas e petiscos',
  },
  {
    id: 'witbier-kewitz',
    name: 'Kewitz Wit siciliano e tangerina',
    style: 'Witbier',
    tagline: 'Leve e refrescante com limão siciliano e tangerina.',
    description: 'Cerveja de trigo belga leve e extremamente refrescante, elaborada com notas cítricas marcantes de limão siciliano e tangerina. Perfeita para dias quentes e eventos descontraídos. Disponível em barris de 30L e 50L.',
    abv: 4.8,
    ibu: 12,
    colorHex: '#E6B94D',
    badge: 'Super Leve',
    availableSizes: ['30L', '50L'],
    price30L: 495,
    price50L: 825,
    temperature: '1°C a 3°C',
    pairings: 'Saladas, peixes grelhados, camarão e queijos frescos',
  }
];

export const QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'falar-vendedor',
    title: 'Falar com Vendedor no WhatsApp',
    subtitle: 'Atendimento imediato para dúvidas e orçamentos',
    icon: 'MessageCircle',
    type: 'whatsapp',
    whatsappMessage: 'Olá! Gostaria de falar com um atendente para tirar dúvidas e fazer um orçamento de chopp.',
    highlight: true,
    enabled: true,
    colorScheme: 'green',
  },
  {
    id: 'montar-pedido',
    title: 'Monte seu Pedido Online',
    subtitle: 'Escolha barril, chopeira, data e envie direto no WhatsApp',
    icon: 'Beer',
    type: 'order',
    highlight: true,
    enabled: true,
    colorScheme: 'amber',
  },
  {
    id: 'calculadora',
    title: 'Calculadora de Chopp p/ Eventos',
    subtitle: 'Calcule a quantidade exata de litros para seus convidados',
    icon: 'Calculator',
    type: 'calculator',
    enabled: true,
    colorScheme: 'blue',
  },
  {
    id: 'ver-cardapio',
    title: 'Ver Catálogo Completo de Barris',
    subtitle: 'Preços, estilos artesanais, IBU, ABV e barris disponíveis',
    icon: 'BookOpen',
    type: 'catalog',
    enabled: true,
    colorScheme: 'amber',
  },
  {
    id: 'instagram',
    title: 'Nosso Instagram Oficial',
    subtitle: 'Fotos de eventos, vídeos das chopeiras e novidades',
    icon: 'Instagram',
    type: 'instagram',
    enabled: true,
    colorScheme: 'purple',
  },
  {
    id: 'maps',
    title: 'Como Chegar / Localização',
    subtitle: 'Veja no mapa para retirada ou verificar raio de entrega',
    icon: 'MapPin',
    type: 'maps',
    enabled: true,
    colorScheme: 'slate',
  },
  {
    id: 'suporte-chopeira',
    title: 'Plantão Técnico & Chopeiras',
    subtitle: 'Dúvidas de regulagem de gás, temperatura ou emergência',
    icon: 'Wrench',
    type: 'whatsapp',
    whatsappMessage: 'Olá! Preciso de suporte técnico sobre a chopeira ou instalação do barril durante meu evento.',
    enabled: true,
    colorScheme: 'slate',
  },
  {
    id: 'pix-pagamento',
    title: 'Chave PIX e Formas de Pagamento',
    subtitle: 'Copiar chave PIX rápida e consultar parcelamento',
    icon: 'CreditCard',
    type: 'pix',
    enabled: true,
    colorScheme: 'green',
  }
];

export const FREQUENT_QUESTIONS = DEFAULT_FAQS;

