export const HOME_HERO = {
  slugline: 'EXT. CURITIBA, PR — NOITE',
  title: 'Criando mundos e contando histórias.',
  subtitle:
    'Igor A. Silva — cineasta mineiro em Curitiba. Direção de fotografia, pós-produção, animação e narrativa visual.',
  portraitSrc: '/images/home/igor-retrato.jpg',
  portraitAlt: 'Retrato de Igor A. Silva',
  featuredVideoId: 'pixars-mind',
  primaryCtaLabel: 'Ver Fotografia',
  primaryCtaTo: '/fotografia',
  contactLabel: 'Contatos',
};

export const HOME_PHOTOGRAPHY_PREVIEW = {
  slugline: 'SEQ. 01 // TRABALHO MAIS RECENTE',
  heading: 'Fotografia',
  subtitle: 'Estudos de luz, atmosfera e ensaios mais recentes de @igor.a.si.',
  viewAllLabel: 'Ver todos os álbuns',
  viewAllTo: '/fotografia',
};

export const SELECTED_WORKS_HEADING = 'Trabalhos selecionados';

export const SELECTED_WORKS = [
  {
    id: 'pixars-mind',
    kind: 'audiovisual',
    targetId: 'pixars-mind',
    tag: 'AUDIOVISUAL',
    caption: "Pixar's Mind",
    rolesSummary: 'Motion Design · Direção de Fotografia · Co-Direção de Arte',
    videoId: '3e_FhHkq3jc',
  },
  {
    id: 'azariel',
    kind: 'ilustracao',
    artworkIndex: 1,
    tag: 'ILUSTRAÇÃO',
    src: '/images/home/azariel-destaque.webp',
    alt: 'Azariel Serafim — Design de Personagem',
    caption: 'Azariel Serafim',
    rolesSummary: 'Design de personagem original',
  },
  {
    id: 'ykaros',
    kind: 'animacao',
    targetId: 'ykaros',
    tag: 'ANIMAÇÃO · PRÊMIO PUCPR 2024',
    award: 'Highlight Melhor Animação — PUCPR · 2024',
    caption: 'Ykaros',
    rolesSummary: 'Diretor · Roteirista · Animador · Edição e Montagem',
    videoId: 'D-y6hFEqf2E',
  },
  {
    id: 'cenografia-1',
    kind: 'modelagem',
    targetId: 'cenografia-1',
    tag: 'MODELAGEM 3D · 07 RENDERS',
    src: '/images/modelagem/cenografia-1/slide-01.jpg',
    alt: 'Cenografia 1 — Modelagem Cenográfica Final',
    caption: 'Cenografia 1',
    rolesSummary: 'Planejamento cenográfico em 3D',
  },
];

export const DIRECTOR_PREVIEW = {
  slugline: 'SEQ. 04 // PERFIL',
  subtitle: 'Igor Antunes Silva · Cinema e Audiovisual (PUCPR)',
  heading: 'Do set ao quadro a quadro.',
  birthDate: { year: 2003, month: 7, day: 23 },
  excerptTemplate:
    'Mineiro de {age} anos e acadêmico em Cinema e Audiovisual pela PUCPR, construo minha base entre a operação de câmera, direção de fotografia, pós-produção e animação.',
  buttonLabel: 'Sobre mim',
  to: '/sobre',
  resumeButtonLabel: 'Currículo',
  resumeTo: '/curriculo',
};
