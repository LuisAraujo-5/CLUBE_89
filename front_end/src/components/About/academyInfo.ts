// Números e planos da academia. Para atualizar, edite só este arquivo.
export const ACADEMY_STATS = [
  { value: '380', unit: 'm²', label: 'de estrutura' },
  { value: '+50', label: 'equipamentos' },
  { value: 'Seg a Sáb', label: 'aulas coletivas' },
  { value: '3', label: 'treinadores' },
];

export const YEARS_LABEL = '+2 anos';

export const ABOUT_HIGHLIGHTS = [
  'Mais de 50 equipamentos',
  'Acompanhamento profissional',
  'Ambiente climatizado',
  'Aulas coletivas de segunda a sábado',
];

export interface Plan {
  name: string;
  description: string;
  price: number;
  features: string[];
  featured?: boolean;
}

// A seção de planos só aparece no site quando PLANS_CONFIRMED for true.
// Confirme preços e benefícios com a academia antes de ligar.
export const PLANS_CONFIRMED = false;

export const PLANS: Plan[] = [
  {
    name: 'Start',
    description: 'Ideal para quem está começando a rotina de treinos.',
    price: 129,
    features: ['Acesso à musculação', 'Aulas coletivas básicas', 'Vestiários com armários', 'App de agendamento'],
  },
  {
    name: 'Pro',
    description: 'Nosso plano mais popular para resultados consistentes.',
    price: 199,
    featured: true,
    features: [
      'Acesso ilimitado de segunda a sábado',
      'Todas as aulas coletivas',
      '1 avaliação física mensal',
      'Treino personalizado',
      'Acesso à área de HIIT',
    ],
  },
  {
    name: 'Elite',
    description: 'Experiência premium com acompanhamento exclusivo.',
    price: 299,
    features: ['Tudo do plano Pro', '4 treinos personalizados por mês', 'Nutricionista mensal', 'Massagem semanal', 'FitDance e aulas VIP'],
  },
];
