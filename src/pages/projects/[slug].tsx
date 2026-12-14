import React from 'react';
import Link from 'next/link';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import Seo from '@/components/Seo';
import Reveal from '@/components/Reveal';
import { BrowserFrame } from '@/components/Card/ProjectCard';
import Contact from '@/components/sections/Contact';
import { projects } from '@/helpers/data';

type Props = { slug: string };

const ProjectPage = ({ slug }: Props) => {
  const i = projects.findIndex((p) => p.slug === slug);
  const project = projects[i];
  const next = projects[(i + 1) % projects.length];

  const facts = [
    ['Category', project.category],
    project.role && ['Role', project.role],
    project.year && ['Year', project.year],
    project.link && ['Live site', project.link.replace(/^https?:\/\//, '').replace(/\/$/, '')],
  ].filter(Boolean) as [string, string][];

  return (
    <>
      <Seo
        title={project.name}
        path={`/projects/${project.slug}`}
        description={`${project.name}: ${project.tagline}`}
        image={project.image?.src}
        type="article"
      />

      <article className="container-page pt-28 md:pt-40">
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-zinc-50">
          <FiArrowLeft aria-hidden /> All projects
        </Link>

        <header className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow animate-fade-up">{project.category}</p>
            <h1 className="mt-4 animate-fade-up text-4xl font-medium tracking-tight [animation-delay:80ms] md:text-6xl">
              {project.name}
            </h1>
            <p className="mt-5 max-w-2xl animate-fade-up text-xl leading-relaxed text-zinc-300 [animation-delay:160ms]">
              {project.tagline}
            </p>
          </div>
          {project.link && (
            <div className="animate-fade-up [animation-delay:240ms] lg:justify-self-end">
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary h-12 px-6">
                Visit live site <FiArrowUpRight aria-hidden />
              </a>
            </div>
          )}
        </header>

        <div className="mt-14 animate-fade-up [animation-delay:200ms]">
          <div className="card p-2 md:p-3">
            <BrowserFrame project={project} priority sizes="(min-width: 1152px) 1100px, 100vw" />
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <Reveal as="aside">
            <dl className="space-y-4 text-sm">
              {facts.map(([k, v]) => (
                <div key={k} className="border-b border-white/[0.06] pb-4">
                  <dt className="text-zinc-500">{k}</dt>
                  <dd className="mt-1 text-zinc-200">{v}</dd>
                </div>
              ))}
              <div>
                <dt className="text-zinc-500">Stack</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal>
            <h2 className="text-2xl font-medium">Overview</h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-300">{project.description}</p>
            {project.highlights && project.highlights.length > 0 && (
              <>
                <h2 className="mt-12 text-2xl font-medium">What I did</h2>
                <ul className="mt-4 space-y-3 text-lg">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-3 leading-relaxed">
                      <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Reveal>
        </div>

        <nav aria-label="Next project" className="mt-24 border-t border-white/[0.06] pt-10">
          <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-6">
            <div>
              <p className="eyebrow">Next project</p>
              <p className="mt-3 font-display text-3xl text-zinc-50 transition group-hover:text-accent md:text-5xl">
                {next.name}
              </p>
            </div>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/10 transition group-hover:border-accent group-hover:bg-accent group-hover:text-zinc-900">
              <FiArrowRight aria-hidden />
            </span>
          </Link>
        </nav>
      </article>

      <Contact />
    </>
  );
};

export const getStaticPaths: GetStaticPaths = () => ({
  paths: projects.map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => ({
  props: { slug: String(params?.slug) },
});

export default ProjectPage;
