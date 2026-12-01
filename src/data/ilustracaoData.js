export const ILUSTRACAO_DATA = {
  heading: 'Ilustração',
  subtitle:
    'Design de personagens originais, estudos de forma e rabiscos de processo.',
  banner: {
    id: 'banner-boneco-neve',
    src: '/images/ilustracao/banner-boneco-neve.webp',
    alt: 'Turnaround de personagem boneco de neve',
    title: 'Turnaround — Boneco de Neve',
    group: 'Ilustração',
  },
  azariel: {
    heading: 'Azariel Serafim — Personagem original',
    primary: {
      id: 'azariel-corpo-inteiro',
      src: '/images/ilustracao/azariel-corpo-inteiro.webp',
      alt: 'Azariel Serafim - Ilustração de corpo inteiro',
      title: 'Azariel Serafim — Corpo inteiro',
      group: 'Azariel Serafim — Personagem original',
    },
    secondary: [
      {
        id: 'azariel-olho-alado',
        src: '/images/ilustracao/azariel-olho-alado.webp',
        alt: 'Azariel Serafim - Detalhe símbolo alado',
        title: 'Azariel Serafim — Símbolo alado',
        group: 'Azariel Serafim — Personagem original',
      },
      {
        id: 'azariel-alternativo',
        src: '/images/ilustracao/azariel-alternativo.webp',
        alt: 'Azariel Serafim - Estudo alternativo',
        title: 'Azariel Serafim — Estudo alternativo',
        group: 'Azariel Serafim — Personagem original',
      },
    ],
  },
  sketchesHeading: 'Rabiscos',
  sketches: [
    {
      id: 'rabisco-gnomo',
      src: '/images/ilustracao/rabisco-gnomo.webp',
      alt: 'Turnaround de personagem gnomo',
      title: 'Gnomo — Turnaround',
      group: 'Rabiscos',
    },
    {
      id: 'rabisco-estudos-forma',
      src: '/images/ilustracao/rabisco-estudos-forma.webp',
      alt: 'Estudos de forma e perspectiva a lápis',
      title: 'Estudos de forma e perspectiva',
      group: 'Rabiscos',
    },
    {
      id: 'rabisco-anatomia-dragao',
      src: '/images/ilustracao/rabisco-anatomia-dragao.webp',
      alt: 'Esboços de anatomia e dragão em linha azul',
      title: 'Estudos de anatomia e dragão',
      group: 'Rabiscos',
    },
  ],
};

export const ILUSTRACAO_ALL_ITEMS = [
  ILUSTRACAO_DATA.banner,
  ILUSTRACAO_DATA.azariel.primary,
  ...ILUSTRACAO_DATA.azariel.secondary,
  ...ILUSTRACAO_DATA.sketches,
];
