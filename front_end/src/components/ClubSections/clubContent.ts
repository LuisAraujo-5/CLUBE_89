// Conteúdo tirado do Instagram da academia (@clubee89). Para atualizar, edite só este arquivo.
export const INSTAGRAM_URL = 'https://www.instagram.com/clubee89/';

export interface Modality {
  name: string;
  text: string;
  detail?: string;
}

export const MODALITIES: Modality[] = [
  {
    name: 'Musculação com treino personalizado',
    text: 'Treino montado para o seu objetivo e acompanhado de perto, com atendimento em horário fixo.',
  },
  {
    name: 'Dança',
    text: 'Aula para todas as idades, sem precisar saber dançar: o que conta é se sentir bem e suar rindo.',
    detail: 'Terças, 7h',
  },
  {
    name: 'Muay Thai',
    text: 'Técnica, defesa pessoal e condicionamento físico no mesmo treino.',
    detail: 'A partir das 18h',
  },
  {
    name: 'Cross Training',
    text: 'Treino funcional de alta intensidade para força, fôlego e resistência.',
  },
  {
    name: 'Spinning',
    text: 'Aula de bike indoor com música para queimar calorias e ganhar condicionamento.',
  },
];

export interface ClubEvent {
  title: string;
  text: string;
  url: string;
  highlight?: string;
}

export const PAST_EVENTS: ClubEvent[] = [
  {
    title: 'Desafio 30 dias',
    text: '30 dias de disciplina e constância, com bate-papo sobre alimentação e aulão de encerramento na Arena Pátio do Posto.',
    highlight: 'Mais de R$ 2 mil em prêmios',
    url: 'https://www.instagram.com/clubee89/p/Db0jm8zEbU0/',
  },
  {
    title: 'Desafio 30 dias de Dança',
    text: 'Um mês de aulas de dança encerrado com muita alegria, risada e conexão entre as alunas.',
    url: 'https://www.instagram.com/clubee89/p/DdM7fLRFPMf/',
  },
  {
    title: 'Aulão de Dia das Mães',
    text: 'Uma aula para suar, rir e dançar, aberta a todas: mães, madrinhas e amigas.',
    url: 'https://www.instagram.com/clubee89/reel/DYH29ADug52/',
  },
  {
    title: 'Reality Fit',
    text: 'Competição amigável entre alunos: uma semana de desafios, como 200 agachamentos e 200 passadas, com pontos por desafio concluído e votação por enquete no Instagram.',
    url: INSTAGRAM_URL,
  },
  {
    title: 'Desafio Masculino',
    text: 'Edição do desafio só para os homens da academia, realizada em 2024.',
    url: INSTAGRAM_URL,
  },
  {
    title: 'Corre89',
    text: 'Evento de corrida com alunos do CLUBE 89. Depois dele, muitos seguiram correndo na própria rotina, mas sempre unidos.',
    url: INSTAGRAM_URL,
  },
  {
    title: 'Desafio Kids',
    text: 'Desafios para as crianças, ensinando desde cedo que elas são capazes de chegar lá.',
    url: 'https://www.instagram.com/clubee89/reel/DcrKhy-upRW/',
  },
];
