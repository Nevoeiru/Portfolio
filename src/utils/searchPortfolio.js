import {
  ANIMACAO_PROJECTS,
  CURTAS_PROJECTS,
  EDICAO_PROJECTS,
  HOME_HERO,
  ILUSTRACAO_DATA,
  MODELAGEM_PROJECTS,
  SELECTED_WORKS,
  SOBRE_DATA,
} from '@data';

function normalizeText(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function buildSearchIndex() {
  const entries = [
    {
      id: 'home-intro',
      pageLabel: 'Página inicial',
      path: '/',
      title: HOME_HERO.lines.join(' '),
      snippet: SELECTED_WORKS.map((item) => item.caption).join(' · '),
    },
    {
      id: 'sobre-bio',
      pageLabel: 'Sobre',
      path: '/sobre',
      title: SOBRE_DATA.bioHeading,
      snippet: SOBRE_DATA.paragraphs.join(' '),
    },
    ...CURTAS_PROJECTS.map((project) => ({
      id: `curtas-${project.id}`,
      pageLabel: 'Curtas',
      path: '/curtas',
      title: project.title,
      snippet: (project.roles ?? []).join(', '),
    })),
    ...EDICAO_PROJECTS.map((project) => ({
      id: `edicao-${project.id}`,
      pageLabel: 'Edição',
      path: '/edicao',
      title: project.title,
      snippet: [project.subtitle, ...(project.roles ?? [])]
        .filter(Boolean)
        .join(' · '),
    })),
    {
      id: 'ilustracao-azariel',
      pageLabel: 'Ilustração',
      path: '/ilustracao',
      title: ILUSTRACAO_DATA.azariel.heading,
      snippet: `${ILUSTRACAO_DATA.heading} · ${ILUSTRACAO_DATA.sketchesHeading}`,
    },
    ...ANIMACAO_PROJECTS.map((project) => ({
      id: `animacao-${project.id}`,
      pageLabel: 'Animação',
      path: '/animacao',
      title: project.title,
      snippet: (project.roles ?? []).join(', '),
    })),
    ...MODELAGEM_PROJECTS.map((project) => ({
      id: `modelagem-${project.id}`,
      pageLabel: 'Modelagem 3D',
      path: '/modelagem-3d',
      title: project.title,
      snippet: [project.subtitle, ...(project.paragraphs ?? [])]
        .filter(Boolean)
        .join(' · '),
    })),
  ];

  return entries;
}

const SEARCH_INDEX = buildSearchIndex();

export function searchPortfolio(query = '') {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return [];
  }

  return SEARCH_INDEX.filter((entry) => {
    const haystack = normalizeText(
      `${entry.pageLabel} ${entry.title} ${entry.snippet}`
    );
    return haystack.includes(normalizedQuery);
  });
}
