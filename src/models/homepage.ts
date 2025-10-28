interface HeroCta {
  readonly label: string;
  readonly href: string;
  readonly download?: string;
  readonly target?: string;
  readonly rel?: string;
}

export interface HeroContent {
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly primaryCta: HeroCta;
  readonly secondaryCta: HeroCta;
}

export interface Metric {
  readonly label: string;
  readonly value: string;
}

export interface AboutItem {
  readonly title: string;
  readonly description: string;
}

export interface SkillCategory {
  readonly name: string;
  readonly skills: readonly string[];
}

export interface ContactLink {
  readonly label: string;
  readonly href: string;
  readonly description: string;
}

export const heroContent: HeroContent = {
  title: 'Desenvolvedor Front-end (React/Next.js)',
  subtitle: 'Leonardo Brizolla · Front-end Engineer',
  description:
    'Desenvolvedor front-end com 3+ anos construindo interfaces escaláveis em React/Next.js, unindo performance web, DX e colaboração próxima com Produto e Design.',
  primaryCta: {
    label: 'Baixar CV',
    href: '/leonardo-brizolla-cv-2025.pdf',
    download: 'leonardo-brizolla-cv-2025.pdf',
  },
  secondaryCta: {
    label: 'Falar comigo',
    href: 'mailto:leobrizolla@proton.me',
  },
};

export const heroMetrics: readonly Metric[] = [
  {
    label: 'Experiência front-end',
    value: '+3 anos',
  },
  {
    label: 'Stack principal',
    value: 'React · Next.js',
  },
  {
    label: 'Qualidade contínua',
    value: 'TDD · CI/CD',
  },
  // {
  //   label: 'Projetos entregues',
  //   value: '2',
  // },
  // {
  //   label: 'Contribuições OSS',
  //   value: '0',
  // },
];

export const aboutItems: readonly AboutItem[] = [
  {
    title: 'Performance e escalabilidade',
    description:
      'Entrego experiências rápidas com otimizações de carregamento e renderização, garantindo estabilidade mesmo em alto volume.',
  },
  {
    title: 'Qualidade orientada a testes',
    description:
      'Aplico TDD/BDD, Jest/RTL e pipelines de CI/CD para reduzir regressões e manter cobertura alta em fluxos críticos.',
  },
  {
    title: 'Colaboração e ownership',
    description:
      'Trabalho lado a lado com Produto, Design e Backend, liderando atualizações sem downtime e promovendo documentação viva.',
  },
];

export const skillCategories: readonly SkillCategory[] = [
  {
    name: 'Linguagens & Frameworks',
    skills: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'Remix (familiar)',
    ],
  },
  {
    name: 'Frontend',
    skills: [
      'Componentização',
      'Design System',
      'Acessibilidade',
      'Styled Components',
      'CSS Modules',
      'Code splitting',
      'Lazy loading',
    ],
  },
  {
    name: 'Qualidade',
    skills: [
      'Jest',
      'React Testing Library',
      'Cypress',
      'TDD',
      'BDD',
      'Cobertura contínua',
    ],
  },
  {
    name: 'Arquitetura & Integração',
    skills: [
      'Micro Frontends',
      'Module Federation',
      'APIs REST',
      'BFFs',
      'Documentação técnica',
    ],
  },
  {
    name: 'DevEx & DevOps',
    skills: [
      'CI/CD',
      'GitHub Actions',
      'ESLint',
      'Prettier',
      'Commitlint',
      'SonarQube',
    ],
  },
  {
    name: 'Colaboração',
    skills: [
      'Scrum',
      'Kanban',
      'Code review',
      'Trabalho remoto',
      'Comunicação clara',
    ],
  },
];

export const contactLinks: readonly ContactLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/leobrizolladev',
    description: 'Repositórios públicos',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/leobrizolladev',
    description: 'Trajetória profissional e recomendações',
  },
  {
    label: 'E-mail',
    href: 'mailto:leobrizolla@proton.me',
    description: 'Vamos conversar sobre projetos e colaborações',
  },
  {
    label: 'Site',
    href: 'https://leobrizolladev.com.br',
    description: 'Portfólio e experimentos recentes',
  },
];
