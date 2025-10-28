import type { Metadata } from 'next';
import type { JSX } from 'react';
import { PixelButton } from '@/core-components/pixel-button';
import { cvContent, cvDownloadHref } from '@/models/cv';

export const metadata: Metadata = {
  title: 'Currículo',
  description:
    'Currículo de Leonardo Brizolla, desenvolvedor front-end especializado em React/Next.js, performance web e qualidade contínua.',
  alternates: {
    canonical: '/cv',
  },
};

export default function CVPage(): JSX.Element {
  return (
    <main className="bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col gap-16 px-4 py-20 sm:px-6 lg:px-12">
        <header className="flex flex-col gap-6 border-b border-border/60 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.35em] text-primary/80">
                Currículo · {cvContent.location}
              </span>
              <h1 className="text-4xl font-semibold sm:text-5xl">
                {cvContent.name}
              </h1>
              <p className="text-base text-muted-foreground sm:text-lg">
                {cvContent.title}
              </p>
            </div>
            <PixelButton
              href={cvDownloadHref}
              size="md"
              variant="secondary"
              download="leonardo-brizolla-cv-2025.pdf"
            >
              Baixar PDF
            </PixelButton>
          </div>
          <ul className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <li>
              <a
                href={`mailto:${cvContent.email}`}
                className="transition hover:text-primary"
              >
                {cvContent.email}
              </a>
            </li>
            <li>
              <a
                href={cvContent.website}
                className="transition hover:text-primary"
              >
                {cvContent.website.replace('https://', '')}
              </a>
            </li>
            <li>
              <a
                href={cvContent.linkedin}
                className="transition hover:text-primary"
              >
                linkedin.com/in/leobrizolladev
              </a>
            </li>
            <li>
              <a
                href={cvContent.github}
                className="transition hover:text-primary"
              >
                github.com/leobrizolladev
              </a>
            </li>
          </ul>
        </header>

        <section aria-labelledby="resumo-profissional" className="space-y-4">
          <div className="flex items-center gap-3">
            <h2
              id="resumo-profissional"
              className="text-xl font-semibold uppercase tracking-[0.28em]"
            >
              Resumo Profissional
            </h2>
            <div className="h-px flex-1 bg-border/60" />
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">
            {cvContent.summary}
          </p>
        </section>

        <section aria-labelledby="competencias" className="space-y-6">
          <div className="flex items-center gap-3">
            <h2
              id="competencias"
              className="text-xl font-semibold uppercase tracking-[0.28em]"
            >
              Competências
            </h2>
            <div className="h-px flex-1 bg-border/60" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {cvContent.competencies.map((competency) => (
              <article
                key={competency.category}
                className="rounded-3xl border border-border/60 bg-card/80 px-6 py-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-primary/80">
                  {competency.category}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2 text-sm text-muted-foreground">
                  {competency.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-secondary/60 px-3 py-1"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="experiencia" className="space-y-6">
          <div className="flex items-center gap-3">
            <h2
              id="experiencia"
              className="text-xl font-semibold uppercase tracking-[0.28em]"
            >
              Experiência
            </h2>
            <div className="h-px flex-1 bg-border/60" />
          </div>
          <div className="space-y-12">
            {cvContent.experiences.map((experience) => (
              <article key={experience.company} className="space-y-4">
                <header className="space-y-2">
                  <h3 className="text-lg font-semibold">
                    {experience.role}{' '}
                    <span className="text-muted-foreground">
                      · {experience.company}
                    </span>
                  </h3>
                  <p className="text-sm uppercase tracking-[0.28em] text-muted-foreground">
                    {experience.period} · {experience.location}
                  </p>
                  {experience.stack ? (
                    <p className="text-sm text-muted-foreground">
                      Stack:{' '}
                      <span className="text-foreground">
                        {experience.stack.join(', ')}
                      </span>
                    </p>
                  ) : null}
                </header>
                <ul className="flex list-disc flex-col gap-2 pl-6 text-sm leading-relaxed text-muted-foreground">
                  {experience.responsibilities.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                {experience.highlight ? (
                  <p className="rounded-2xl border border-primary/40 bg-primary/5 px-4 py-3 text-sm text-primary">
                    {experience.highlight}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="formacao" className="space-y-6">
          <div className="flex items-center gap-3">
            <h2
              id="formacao"
              className="text-xl font-semibold uppercase tracking-[0.28em]"
            >
              Formação
            </h2>
            <div className="h-px flex-1 bg-border/60" />
          </div>
          <ul className="space-y-4 text-sm text-muted-foreground">
            {cvContent.education.map((item) => (
              <li key={`${item.course}-${item.institution}`}>
                <p className="font-semibold text-foreground">{item.course}</p>
                <p>
                  {item.institution} · {item.period}
                  {item.status ? ` — ${item.status}` : ''}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="idiomas" className="space-y-6">
          <div className="flex items-center gap-3">
            <h2
              id="idiomas"
              className="text-xl font-semibold uppercase tracking-[0.28em]"
            >
              Idiomas
            </h2>
            <div className="h-px flex-1 bg-border/60" />
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {cvContent.languages.map((language) => (
              <li key={language.name}>
                <span className="font-semibold text-foreground">
                  {language.name}
                </span>{' '}
                — {language.proficiency}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="links" className="space-y-6 pb-12">
          <div className="flex items-center gap-3">
            <h2
              id="links"
              className="text-xl font-semibold uppercase tracking-[0.28em]"
            >
              Links
            </h2>
            <div className="h-px flex-1 bg-border/60" />
          </div>
          <ul className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            {cvContent.links.map((link) => (
              <li key={link.label}>
                <a href={link.url} className="transition hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
