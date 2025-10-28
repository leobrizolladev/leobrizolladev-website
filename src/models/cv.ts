export interface CVCompetency {
  readonly category: string;
  readonly items: readonly string[];
}

export interface CVExperience {
  readonly company: string;
  readonly role: string;
  readonly period: string;
  readonly location: string;
  readonly responsibilities: readonly string[];
  readonly highlight?: string;
  readonly stack?: readonly string[];
}

export interface CVEducation {
  readonly course: string;
  readonly institution: string;
  readonly period: string;
  readonly status?: string;
}

export interface CVLanguage {
  readonly name: string;
  readonly proficiency: string;
}

export interface CVLink {
  readonly label: string;
  readonly url: string;
}

export interface CVContent {
  readonly name: string;
  readonly title: string;
  readonly location: string;
  readonly email: string;
  readonly website: string;
  readonly linkedin: string;
  readonly github: string;
  readonly summary: string;
  readonly competencies: readonly CVCompetency[];
  readonly experiences: readonly CVExperience[];
  readonly education: readonly CVEducation[];
  readonly languages: readonly CVLanguage[];
  readonly links: readonly CVLink[];
}

export const cvDownloadHref = '/leonardo-brizolla-cv-2025.pdf';

export const cvContent: CVContent = {
  name: 'Leonardo Brizolla',
  title: 'Desenvolvedor Front-end (React/Next.js)',
  location: 'Itapema/SC · Remoto',
  email: 'leobrizolla@proton.me',
  website: 'https://leobrizolladev.com.br',
  linkedin: 'https://linkedin.com/in/leobrizolladev',
  github: 'https://github.com/leobrizolladev',
  summary:
    'Desenvolvedor front-end com 3+ anos construindo interfaces escaláveis, acessíveis e performáticas em React/Next.js e TypeScript. Atuo com TDD/BDD, CI/CD e code review em ambientes de micro-frontends, otimizando carregamento/render e colaborando com Produto, Design e Backend. Interesso-me por arquiteturas serverless e cultura de ownership ponta a ponta.',
  competencies: [
    {
      category: 'Linguagens & Frameworks',
      items: [
        'TypeScript',
        'JavaScript',
        'React',
        'Next.js',
        'Remix (familiar)',
      ],
    },
    {
      category: 'Frontend',
      items: [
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
      category: 'Qualidade',
      items: [
        'Jest',
        'React Testing Library',
        'Cypress',
        'TDD/BDD',
        'Coverage em fluxos críticos',
      ],
    },
    {
      category: 'Arquitetura & Integração',
      items: [
        'Micro Frontends (Module Federation)',
        'APIs REST',
        'BFFs',
        'Documentação técnica',
      ],
    },
    {
      category: 'DevEx & DevOps',
      items: [
        'CI/CD (GitHub Actions)',
        'Code review',
        'ESLint',
        'Prettier',
        'Commitlint',
        'SonarQube',
      ],
    },
    {
      category: 'Colaboração',
      items: [
        'Scrum/Kanban',
        'Trabalho com Produto/Design/Backend',
        'Comunicação clara',
      ],
    },
  ],
  experiences: [
    {
      company: 'Compass.uol',
      role: 'Software Engineer · Front-end',
      period: 'Abr/2022 – Atual',
      location: 'Remoto (Itapema/SC)',
      responsibilities: [
        'Desenvolvimento de interfaces em React/Next.js/TypeScript para plataforma de alto tráfego usando arquitetura de micro-frontends.',
        'Construção de componentes reutilizáveis e integração com CMS, VTEX, APIs REST e BFFs.',
        'Elevação dos padrões de qualidade com Jest, React Testing Library e Cypress somados a pipelines CI/CD no GitHub Actions.',
        'Aplicação de otimizações de performance (code splitting, lazy loading e renderização) para garantir estabilidade e métricas web.',
        'Colaboração com Produto, Design e Backend em releases mais estáveis, reduzindo regressões e melhorando DX.',
      ],
      highlight:
        'Liderança técnica em migração e atualização da plataforma com zero downtime em produção, mantendo continuidade do ecossistema.',
      stack: [
        'React',
        'Next.js',
        'Styled Components',
        'Module Federation',
        'Contentstack',
        'SonarQube',
      ],
    },
    {
      company: 'e-tab Tecnologia e Gestão Ltda.',
      role: 'Suporte Analista',
      period: 'Mar/2016 – Jun/2021',
      location: 'Novo Hamburgo/RS',
      responsibilities: [
        'Atendimento N1/N2 e implantação de soluções para notariado e registro, com foco em registros eletrônicos.',
        'Troubleshooting, análise de logs, abertura e priorização de issues e documentação de procedimentos.',
        'Treinamento de usuários, testes de homologação e apoio a migrações de dados e automação de rotinas.',
        'Colaboração com times de produto e engenharia na coleta de requisitos e melhoria de processos.',
      ],
    },
  ],
  education: [
    {
      course: 'Pós-graduação em IA e Automação',
      institution: 'Rocketseat',
      period: '2025 – 2026',
      status: 'Em andamento',
    },
    {
      course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      institution: 'IBGEN/UniFtec',
      period: '2019 – 2022',
    },
    {
      course: 'Técnico em Informática',
      institution: 'IENH',
      period: '2013 – 2016',
    },
  ],
  languages: [
    {
      name: 'Inglês',
      proficiency: 'Intermediário (Limited Working)',
    },
  ],
  links: [
    {
      label: 'Portfólio/GitHub',
      url: 'https://github.com/leobrizolladev',
    },
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/leobrizolladev',
    },
    {
      label: 'Site pessoal',
      url: 'https://leobrizolladev.com.br',
    },
  ],
};
