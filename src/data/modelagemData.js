function buildSlides(slug, label, count, captionsMap = {}) {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1;
    const padded = String(number).padStart(2, '0');
    return {
      src: `/images/modelagem/${slug}/slide-${padded}.jpg`,
      alt: `${label} — imagem ${number} de ${count}`,
      caption: captionsMap[number] ?? '',
    };
  });
}

export const MODELAGEM_HEADING = 'Modelagem 3D';
export const MODELAGEM_SUBTITLE =
  'Planejamento cenográfico, arquitetura e estudos tridimensionais no Blender.';

export const MODELAGEM_PROJECTS = [
  {
    id: 'cenografia-1',
    title: 'Cenografia 1',
    subtitle: 'Modelagem Cenográfica Final',
    showCaptions: true,
    slides: buildSlides('cenografia-1', 'Cenografia 1', 7, {
      1: 'Renderização',
      2: 'Renderização',
      3: 'Renderização',
      4: 'Renderização',
      5: 'Renderização',
      6: 'Renderização em Planta Baixa',
      7: 'Renderização em Planta Baixa',
    }),
    paragraphs: [
      'Trata-se de um planejamento cenográfico, feito por mim, para um projeto universitário.',
      'Todos os objetos renderizados foram feitos por mim, exceto o fusca, a escada e a poltrona vermelha, que são modelos de arquivo.',
      'Animação de Montagem:',
    ],
    driveEmbed: {
      id: '13HmpHM5SFmRPfYsSYloTPJd5MrtNx7Rn',
      title: 'Animação de Montagem - VIDEO DO OSCAR.mp4',
    },
  },
  {
    id: 'arena-pro-bendig',
    title: 'Arena de Pro-Bending',
    subtitle: 'Modelagem Experimental de larga escala',
    showCaptions: false,
    slides: buildSlides('arena-pro-bendig', 'Arena de Pro-Bending', 14),
    paragraphs: [],
  },
  {
    id: 'jade',
    title: 'Jade',
    subtitle: 'Modelagem Experimental Funcional',
    showCaptions: false,
    slides: buildSlides('jade', 'Jade', 20),
    paragraphs: [],
  },
  {
    id: 'strike',
    title: 'Strike',
    subtitle: 'Modelagem Experimental de Fantasia',
    showCaptions: false,
    slides: buildSlides('strike', 'Strike', 17),
    paragraphs: [],
  },
  {
    id: 'sword',
    title: 'Sword',
    subtitle: 'Modelagem Experimental de Fantasia',
    showCaptions: false,
    slides: buildSlides('sword', 'Sword', 13),
    paragraphs: [],
  },
  {
    id: 'brasao',
    title: 'Brasão',
    subtitle: 'Modelagem Experimental de Fantasia',
    showCaptions: false,
    slides: buildSlides('brasao', 'Brasão', 13),
    paragraphs: [],
  },
  {
    id: 'xadrez',
    title: 'Xadrez',
    subtitle: 'Modelagem Experimental',
    showCaptions: false,
    slides: buildSlides('xadrez', 'Xadrez', 6),
    paragraphs: [],
  },
  {
    id: 'casa',
    title: 'Casa',
    subtitle: 'Modelagem Experimental Arquitetônica',
    showCaptions: false,
    slides: buildSlides('casa', 'Casa', 8),
    paragraphs: [],
  },
  {
    id: 'palco-universitario',
    title: 'Palco Universitário',
    subtitle: 'Modelagem Experimental para planejamento cenográfico',
    showCaptions: false,
    slides: buildSlides('palco-universitario', 'Palco Universitário', 7),
    paragraphs: [
      'Feito com o intuito de ser usado no planejamento cenográfico teatral.',
    ],
  },
  {
    id: 'condominio',
    title: 'Condomínio',
    subtitle: 'Modelagem Experimental Arquitetônica',
    showCaptions: false,
    slides: buildSlides('condominio', 'Condomínio', 9),
    paragraphs: [],
  },
];
