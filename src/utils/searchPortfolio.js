import {
  ANIMACAO_PROJECTS,
  ART_SOCIAL_INFO,
  AUDIOVISUAL_PROJECTS,
  FOTOGRAFIA_DATA,
  HOME_HERO,
  ILUSTRACAO_DATA,
  MODELAGEM_PROJECTS,
  RESUME_AWARDS,
  RESUME_EDUCATION,
  RESUME_EXPERIENCE,
  RESUME_PROFILE,
  RESUME_SKILLS,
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
  return [
    {
      id: 'home-intro',
      pageLabel: 'Início',
      path: '/',
      title: `${HOME_HERO.title} ${HOME_HERO.subtitle}`,
      snippet: SELECTED_WORKS.map((item) => item.caption).join(' · '),
    },
    {
      id: 'fotografia-galeria',
      pageLabel: 'Fotografia',
      path: '/fotografia',
      title: `${FOTOGRAFIA_DATA.heading} (${FOTOGRAFIA_DATA.instagramHandle})`,
      snippet: FOTOGRAFIA_DATA.description,
    },
    ...AUDIOVISUAL_PROJECTS.map((project) => ({
      id: `audiovisual-${project.id}`,
      pageLabel: 'Audiovisual',
      path: '/audiovisual',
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
    {
      id: 'ilustracao-redes-nikoll',
      pageLabel: 'Ilustração · Redes',
      path: '/ilustracao',
      title: `${ART_SOCIAL_INFO.heading} (${ART_SOCIAL_INFO.handle})`,
      snippet: (ART_SOCIAL_INFO.links ?? [])
        .map((item) => `${item.label} ${item.handle}`)
        .join(' · '),
    },
    ...ANIMACAO_PROJECTS.map((project) => ({
      id: `animacao-${project.id}`,
      pageLabel: 'Animação',
      path: '/animacao',
      title: project.title,
      snippet: [project.award, ...(project.roles ?? [])]
        .filter(Boolean)
        .join(' · '),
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
    {
      id: 'sobre-bio',
      pageLabel: 'Sobre',
      path: '/sobre',
      title: `${SOBRE_DATA.pageHeading} — ${SOBRE_DATA.bioHeading}`,
      snippet: [
        ...SOBRE_DATA.paragraphs,
        ...(SOBRE_DATA.pillars ?? []).map(
          (pillar) => `${pillar.title}: ${pillar.description}`
        ),
      ].join(' · '),
    },
    {
      id: 'curriculo-resumo',
      pageLabel: 'Currículo',
      path: '/curriculo',
      title: `${RESUME_PROFILE.fullName} — ${RESUME_PROFILE.role}`,
      snippet: `${RESUME_PROFILE.objective} ${RESUME_PROFILE.qualificationsSummary}`,
    },
    {
      id: 'curriculo-formacao',
      pageLabel: 'Currículo · Formação',
      path: '/curriculo',
      title: RESUME_EDUCATION.institution,
      snippet: `${RESUME_EDUCATION.degree} · ${RESUME_EDUCATION.expectedGraduation}`,
    },
    ...RESUME_SKILLS.map((group) => ({
      id: `curriculo-skill-${group.id}`,
      pageLabel: 'Currículo · Conhecimentos',
      path: '/curriculo',
      title: group.category,
      snippet: [group.summary, ...(group.items ?? [])]
        .filter(Boolean)
        .join(' · '),
    })),
    ...RESUME_AWARDS.map((award) => ({
      id: `curriculo-award-${award.id}`,
      pageLabel: 'Currículo · Premiações',
      path: '/curriculo',
      title: award.title,
      snippet: `${award.organization} · ${award.year}`,
    })),
    ...RESUME_EXPERIENCE.map((exp) => ({
      id: `curriculo-exp-${exp.id}`,
      pageLabel: 'Currículo · Experiência',
      path: '/curriculo',
      title: `${exp.company} — ${exp.role}`,
      snippet: `${exp.period} · ${exp.description}`,
    })),
  ];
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
