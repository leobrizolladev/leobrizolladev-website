import type { JSX } from 'react';
import { projects } from '@/models/projects';

const siteUrl = 'https://leobrizolladev.com.br';
const sameAs = [
  'https://github.com/leobrizolladev',
  'https://linkedin.com/in/leobrizolladev',
  'https://leobrizolladev.com.br',
];

function createSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}#person`,
        name: 'Leonardo Brizolla',
        jobTitle: 'Desenvolvedor Front-end (React/Next.js)',
        description:
          'Desenvolvedor front-end com 3+ anos construindo experiências performáticas em React/Next.js, TDD e cultura de ownership.',
        email: 'mailto:leobrizolla@proton.me',
        url: siteUrl,
        sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}#website`,
        url: siteUrl,
        name: 'Leonardo Brizolla — Desenvolvedor Front-end',
        description:
          'Portfólio e currículo de Leonardo Brizolla, desenvolvedor front-end especializado em React/Next.js.',
        publisher: {
          '@id': `${siteUrl}#person`,
        },
      },
      {
        '@type': 'ItemList',
        name: 'Projetos em destaque',
        itemListElement: projects.slice(0, 5).map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name: project.title,
            description: project.excerpt,
            url:
              project.links.find((link) => link.label === 'demo')?.href ??
              project.links[0]?.href ??
              siteUrl,
            keywords: project.tags.join(', '),
          },
        })),
      },
    ],
  };
}

export function SchemaMarkup(): JSX.Element {
  const schema = createSchema();

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
