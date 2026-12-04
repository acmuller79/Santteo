import { BeerProduct, DistributorConfig, FAQItem, TrustBadge } from '../types';
import santteoLogo from '../assets/images/santteo_shield_logo.jpg';

export const DEFAULT_TRUST_BADGES: TrustBadge[] = [
  {
    id: 'delivery',
    title: 'Entrega & Instalação',
    subtitle: 'Balneário Camboriú e Região',
    icon: 'Truck',
  },
  {
    id: 'chopeira',
    title: 'Chopeira 220V Inclusa',
    subtitle: 'Regulada com cilindro CO2',
    icon: 'Zap',
  },
  {
    id: 'quality',
    title: 'Chopp Sempre Fresco',
    subtitle: 'Direto da câmara fria',
    icon: 'Beer',
  },
  {
    id: 'support',
    title: 'Atendimento Rápido',
    subtitle: 'Suporte direto no WhatsApp',
    icon: 'MessageCircle',
  },
];

export const FREQUENT_QUESTIONS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'A chopeira elétrica já está inclusa no valor do barril?',
    answer:
      'Sim! Nos pedidos de barris de 30L e 50L levamos a chopeira elétrica 220V profissional com cilindro de CO2 regulado, realizamos a instalação completa e explicamos o uso na hora.',
  },
  {
    id: 'faq-2',
    question: 'Qual a diferença de rendimento entre o barril de 30L e o de 50L?',
    answer:
      'O barril de 30 litros rende aproximadamente 85 copos (350ml/400ml), ideal para reuniões de até 20 pessoas. Já o barril de 50 litros rende cerca de 145 copos, recomendado para festas e churrascos maiores.',
  },
  {
    id: 'faq-3',
    question: 'Quais regiões vocês atendem para entrega?',
    answer:
      'Realizamos entregas e instalações em Balneário Camboriú, Camboriú, Itajaí, Itapema e região. Consulte a taxa e disponibilidade de horário direto pelo WhatsApp.',
  },
  {
    id: 'faq-4',
    question: 'Quais são as formas de pagamento aceitas?',
    answer:
      'Aceitamos pagamento via PIX (CNPJ 68.615.867/0001-95 - Renan da Silva Rocha) e cartões de crédito em até 12x. Combinamos os detalhes de confirmação diretamente pelo WhatsApp.',
  },
  {
    id: 'faq-5',
    question: 'Como funciona o recolhimento do barril e da chopeira?',
    answer:
      'Após o evento, nossa equipe agenda com você o melhor horário para retirar a chopeira elétrica, o cilindro de CO2 e os barris vazios no local da entrega.',
  },
];

export const DEFAULT_BEERS: BeerProduct[] = [
  {
    id: 'pilsen',
    name: 'Pilsen',
    style: 'Pilsen',
    tagline: 'Nossa Pilsen! Leve, refrescante e dourada na medida certa.',
    description:
      'Produzido com malte selecionado e lúpulos nobres. Espuma cremosa, colarinho persistente e sabor limpo e equilibrado. Disponível em barris de 30L e 50L — a escolha perfeita para churrascos e eventos.',
    abv: 4.8,
    ibu: 12,
    colorHex: '#F59E0B',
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
    tagline: 'Cítrica, aromática e marcante na medida certa.',
    description:
      'Uma American IPA vibrante com aromas intensos de frutas tropicais e cítricas, amargor equilibrado e final seco refrescante. Disponível em barris de 30L e 50L.',
    abv: 6.6,
    ibu: 65,
    colorHex: '#D97706',
    badge: '30L e 50L',
    availableSizes: ['30L', '50L'],
    price30L: 510,
    price50L: 850,
    temperature: '3°C a 5°C',
    pairings: 'Carnes defumadas, costela ao barbecue, queijos fortes',
  },
  {
    id: 'chope-de-vinho',
    name: 'Chope de Vinho Edição Limitada',
    style: 'Chopp de Vinho',
    tagline: 'Edição Limitada: doce, aveludado e irresistível.',
    description:
      'A combinação equilibrada entre chope leve e vinho selecionado de cor púrpura intensa. Refrescante, adocicado e muito pedido em festas e celebrações. Disponível em barris de 30L e 50L.',
    abv: 5.5,
    ibu: 8,
    colorHex: '#881337',
    badge: 'Edição Limitada',
    availableSizes: ['30L', '50L'],
    price30L: 510,
    price50L: 850,
    temperature: '1°C a 3°C',
    pairings: 'Sobremesas, massas, tábuas de frios e noites especiais',
  },
  {
    id: 'frida',
    name: 'Frida',
    style: 'Blond Ale',
    tagline: 'Premiada nos principais festivais! Leve, frutada e elegante.',
    description:
      'Uma Belgian Blond Ale equilibrada e refrescante, com notas delicadas de frutas amarelas e especiarias, perfeita para todos os paladares. Disponível em barris de 30L e 50L.',
    abv: 7.0,
    ibu: 18,
    colorHex: '#EAB308',
    badge: 'Premiada',
    availableSizes: ['30L', '50L'],
    price30L: 480,
    price50L: 800,
    temperature: '2°C a 4°C',
    pairings: 'Frutos do mar, aves, saladas e queijos suaves',
  },
  {
    id: 'witbier-kewitz',
    name: 'Kewitz Wit siciliano e tangerina',
    style: 'Witbier',
    tagline: 'Refrescante com toque cítrico de limão siciliano e tangerina.',
    description:
      'Witbier leve e aromática elaborada com cascas de limão siciliano e tangerina, oferecendo frescor único e alta drinkability. Disponível em barris de 30L e 50L.',
    abv: 4.9,
    ibu: 14,
    colorHex: '#FBBF24',
    badge: 'Super Leve',
    availableSizes: ['30L', '50L'],
    price30L: 495,
    price50L: 825,
    temperature: '1°C a 3°C',
    pairings: 'Peixes, frutos do mar, saladas e culinária leve',
  },
];

export const DEFAULT_CONFIG: DistributorConfig = {
  name: 'Santtêo',
  tagline: 'Distribuição & Fornecimento de Chopp',
  slogan: 'Barris de 30L e 50L • Chopeiras Elétricas • Balneário Camboriú e Região',
  logoUrl: santteoLogo,
  primaryPhone: '5547997538325',
  supportPhone: '5547997538325',
  instagramUser: 'santteochopp',
  address: 'Balneário Camboriú e Região - SC',
  cityState: 'Balneário Camboriú e Região',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Balne%C3%A1rio+Cambori%C3%BA+SC',
  pixKey: '68.615.867/0001-95',
  pixKeyType: 'CNPJ',
  pixName: 'Renan da Silva Rocha',
  workingHoursWeekday: 'Segunda a Sexta: 08:30 às 19:00',
  workingHoursWeekend: 'Sábados, Domingos e Feriados: 08:30 às 20:00',
  deliveryZones: [
    'Balneário Camboriú',
    'Camboriú',
    'Itajaí',
    'Itapema',
    'Praia Brava',
    'Região',
  ],
  bannerBadge: 'Atendimento Direto',
  freeChopeiraOnKegs: true,
  promoBanner: {
    enabled: true,
    title: 'Chopeira Elétrica Inclusa nos Barris de 30L e 50L',
    subtitle:
      'Levamos o kit completo regulado com CO2 e instalação no seu evento em Balneário Camboriú e Região!',
    buttonText: 'Aproveitar Promoção',
    targetBeerId: 'pilsen',
  },
  trustBadges: DEFAULT_TRUST_BADGES,
  faqs: FREQUENT_QUESTIONS,
};
