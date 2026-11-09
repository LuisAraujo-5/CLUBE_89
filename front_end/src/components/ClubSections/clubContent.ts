import desafio30Img from '../../assets/eventos/desafio30.jpg';
import dancaImg from '../../assets/eventos/danca.jpg';
import maesImg from '../../assets/eventos/maes.jpg';
import muaythaiImg from '../../assets/eventos/muaythai.jpg';
import masculinoImg from '../../assets/eventos/masculino.jpg';

// Conteúdo tirado do Instagram da academia (@clubee89). Para atualizar, edite só este arquivo.
export const INSTAGRAM_URL = 'https://www.instagram.com/clubee89/';

export interface Modality {
  name: string;
  text: string;
  /** Horário fixo da aula, mostrado em destaque */
  detail?: string;
  /** Para quem a aula é indicada */
  audience: string;
}

export const MODALITIES: Modality[] = [
  {
    name: 'Musculação com treino personalizado',
    text: 'Treino montado para o seu objetivo e acompanhado de perto pela equipe. Execução bem feita e constância: é assim que os alunos chegam aos resultados que aparecem no nosso Instagram.',
    detail: '6h às 10h e 15h às 20h30',
    audience: 'Do iniciante ao avançado',
  },
  {
    name: 'Dança',
    text: 'Coreografia guiada pela professora, música alta e muita risada. Libera o estresse, gasta energia e aumenta a autoestima.',
    detail: 'Terças, 7h',
    audience: 'Todas as idades, sem experiência',
  },
  {
    name: 'Muay Thai',
    text: 'Técnica, defesa pessoal e condicionamento no mesmo treino. A equipe já subiu no ringue num estadual de boxe, sem nenhuma derrota.',
    detail: 'A partir das 18h',
    audience: 'Quem quer aprender a lutar',
  },
  {
    name: 'Cross Training',
    text: 'Circuitos rápidos que trabalham força, fôlego e resistência. Cada aula é diferente da anterior, então a rotina nunca cansa.',
    audience: 'Quem gosta de intensidade',
  },
  {
    name: 'Spinning',
    text: 'A turma pedalando junto no embalo da música. Queima calorias e fortalece pernas e glúteos sem impacto nas articulações.',
    audience: 'Iniciante ou experiente, no seu ritmo',
  },
];

export interface ClubEvent {
  title: string;
  text: string;
  url: string;
  highlight?: string;
  /** Foto do evento (pasta assets/eventos) */
  image?: string;
  /** Ajuste do recorte da foto, para não cortar os rostos */
  imagePosition?: string;
}

export const PAST_EVENTS: ClubEvent[] = [
  {
    title: '3 anos de CLUBE 89',
    text: 'Três anos de história, contados pelas pessoas que fazem o clube: amizades que nasceram entre uma série e outra, metas alcançadas e alunos que vieram treinar até nos dias sem motivação. O CLUBE 89 nasceu para levar saúde e movimento a Porteirão e virou uma segunda casa para muita gente.',
    highlight: '3 anos',
    url: 'https://www.instagram.com/clubee89/reel/DfHiHHBT_-U/',
  },
  {
    title: 'Outubro Rosa',
    text: 'Um encontro só para as alunas, com muito carinho, conscientização e incentivo ao autocuidado. O recado foi lembrar todo dia de cuidar da saúde, se movimentar e olhar com mais amor para si mesma.',
    url: 'https://www.instagram.com/clubee89/p/De5KdzFuVOI/',
  },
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
    image: desafio30Img,
    imagePosition: 'center 85%',
  },
  {
    title: 'Desafio 30 dias de Dança',
    text: 'Um mês inteiro de aulas de dança em que as alunas trocaram a rotina por música, coreografia e movimento. O desafio terminou com chave de ouro, com muita alegria, risada e conexão, e uma homenagem especial à Dançarina 01 da turma.',
    url: 'https://www.instagram.com/clubee89/p/DdM7fLRFPMf/',
    image: dancaImg,
  },
  {
    title: 'Aulão de Dia das Mães',
    text: 'Uma aula ao ar livre, na areia da Arena Pátio do Posto, para lembrar que mulher nenhuma nasceu só para cuidar dos outros: também nasceu para se cuidar, se divertir e viver. O convite foi para todas, mães, madrinhas e mães das amigas. Teve dança, pulos, muito suor e risada, e a quadra virou um encontro de alegria.',
    url: 'https://www.instagram.com/clubee89/reel/DYH29ADug52/',
    image: maesImg,
  },
  {
    title: 'Muay Thai no ringue',
    text: 'Pouco tempo depois de começar o Muay Thai, a equipe do CLUBE 89 já estava no ringue, lutando boxe no campeonato estadual Construindo Campeões. Tudo saiu como foi treinado: nenhuma derrota e muita experiência para a próxima disputa, que já está marcada. Aqui a gente ensina o que vive, com prática e verdade.',
    url: 'https://www.instagram.com/clubee89/reel/DXCgTA5Dje1/',
    image: muaythaiImg,
  },
  {
    title: 'Desafio Masculino',
    text: 'Desafio só para os homens da academia, já com duas edições. As provas testam força, resistência e persistência, num clima de competição que puxa cada participante a ir além do próprio limite, sempre com espírito de equipe.',
    url: 'https://www.instagram.com/clubee89/p/DRFYcTakRKa/',
    image: masculinoImg,
    imagePosition: 'center 80%',
  },
  {
    title: 'Corre89',
    text: 'Evento de corrida que levou alunos do CLUBE 89 para a rua. A corrida acabou, mas o hábito ficou: muitos seguiram correndo na própria rotina, cada um no seu ritmo, mas sempre unidos como equipe. Prova de que um bom evento pode mudar a rotina de quem participa.',
    url: INSTAGRAM_URL,
  },
  {
    title: 'Desafio Kids',
    text: 'Desafios para as crianças, ensinando desde cedo a acreditar que são capazes. A pequena Melina, com 3 anos, treinou, errou e tentou de novo até acertar o alvo depois de mais de 30 saltos.',
    url: 'https://www.instagram.com/clubee89/reel/DcrKhy-upRW/',
  },
];
