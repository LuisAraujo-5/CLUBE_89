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
    text: 'Treino montado para o seu objetivo e acompanhado de perto pela equipe, com atendimento em horário fixo. Execução bem feita, constância e mudança de hábitos: é assim que os alunos chegam aos resultados que aparecem no nosso Instagram. A estrutura não para de crescer, e o remo foi o equipamento mais recente a chegar.',
  },
  {
    name: 'Dança',
    text: 'Você não precisa saber dançar para começar, só precisa vir. É uma aula para todas as idades, com coreografia guiada pela professora, música alta e muita risada. Ela ajuda a liberar o estresse, gastar energia e aumentar a autoestima.',
    detail: 'Terças, 7h',
  },
  {
    name: 'Muay Thai',
    text: 'Técnica, defesa pessoal e condicionamento físico no mesmo treino, para quem sempre quis aprender uma arte marcial. A equipe começou há pouco tempo e já subiu no ringue num campeonato estadual de boxe, sem nenhuma derrota.',
    detail: 'A partir das 18h',
  },
  {
    name: 'Cross Training',
    text: 'Circuitos rápidos e intensos que trabalham força, fôlego e resistência no mesmo treino. Cada aula é diferente da anterior, então a rotina nunca cansa. Você sai suado, desafiado e com aquela sensação de dever cumprido. Vem descobrir do que o seu corpo é capaz.',
  },
  {
    name: 'Spinning',
    text: 'Música alta e a turma pedalando junto, no embalo de cada batida. O spinning queima muitas calorias, fortalece pernas e glúteos e melhora o condicionamento sem impacto nas articulações. Você controla a carga da bike e pedala no seu ritmo, seja iniciante ou experiente.',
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
    title: 'Reality Fit',
    text: 'Uma competição amigável de 42 dias com 28 alunos. Cada semana trazia desafios físicos, como 200 agachamentos e 200 passadas, que valiam pontos, e o público votava por enquete no Instagram. A avaliação considerou composição corporal, perda de peso, tempo nas provas, desempenho nos treinos e engajamento. Cinco finalistas fecharam o reality.',
    highlight: '28 alunos, 42 dias',
    url: 'https://www.instagram.com/clubee89/p/DSdGqb0CdK8/',
  },
  {
    title: 'Desafio 30 dias',
    text: 'Um mês de disciplina e constância para tirar cada participante da zona de conforto. Teve bate-papo sobre mudança de hábitos alimentares e um aulão de encerramento na Arena Pátio do Posto, com o apoio de mais de 25 comércios de Porteirão.',
    highlight: 'Mais de R$ 2 mil em prêmios',
    url: 'https://www.instagram.com/clubee89/p/Db0jm8zEbU0/',
  },
  {
    title: 'Desafio 30 dias de Dança',
    text: 'Um mês de aulas de dança para as alunas, encerrado com chave de ouro: muita alegria, risada e conexão, e uma homenagem à Dançarina 01 da turma.',
    url: 'https://www.instagram.com/clubee89/p/DdM7fLRFPMf/',
  },
  {
    title: 'Aulão de Dia das Mães',
    text: 'Uma aula na areia da Arena Pátio do Posto para suar, rir, dançar e pular. O convite foi para todas: mães, madrinhas e mães das amigas.',
    url: 'https://www.instagram.com/clubee89/reel/DYH29ADug52/',
  },
  {
    title: 'Muay Thai no ringue',
    text: 'Pouco tempo depois de começar o Muay Thai, a equipe do CLUBE 89 lutou boxe no campeonato estadual Construindo Campeões. Saiu sem derrotas e com experiência para a próxima disputa.',
    url: 'https://www.instagram.com/clubee89/reel/DXCgTA5Dje1/',
  },
  {
    title: 'Desafio Masculino',
    text: 'Desafio só para os homens da academia, já com duas edições, com provas de força, resistência e persistência.',
    url: 'https://www.instagram.com/clubee89/p/DRFYcTakRKa/',
  },
  {
    title: 'Corre89',
    text: 'Evento de corrida com alunos do CLUBE 89. Depois dele, muitos seguiram correndo na própria rotina, mas sempre unidos.',
    url: INSTAGRAM_URL,
  },
  {
    title: 'Desafio Kids',
    text: 'Desafios para as crianças, ensinando desde cedo a acreditar que são capazes. A pequena Melina, com 3 anos, treinou, errou e tentou de novo até acertar o alvo depois de mais de 30 saltos.',
    url: 'https://www.instagram.com/clubee89/reel/DcrKhy-upRW/',
  },
];
