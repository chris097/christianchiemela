import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import me from '@/assets/images/me.jpeg';
import Seo, { personJsonLd } from '@/components/Seo';
import SectionHeading from '@/components/SectionHeading';
import { ProjectGrid } from '@/components/Card/ProjectCard';
import { ExperienceList } from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import ArticleList from '@/components/Article/Article';
import Contact from '@/components/sections/Contact';
import { SocialIcons } from '@/components/Footer/Footer';
import { site } from '@/config/site';
import { experience, projects } from '@/helpers/data';

const years = new Date().getFullYear() - site.careerStart;

const stats = [
  { value: `${years}+`, label: 'Years shipping production software' },
  { value: 'Web + Mobile', label: 'React, Next.js & React Native' },
  { value: 'Fintech · GovTech', label: 'Banking, payments & tax platforms' },
];

export default function Home() {
  const current = experience[0];
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <Seo path="/" type="profile" jsonLd={personJsonLd} />

      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 md:pt-40">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10" />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        />

        <div className="container-page grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-3 pr-4 text-xs text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {site.availability}
            </p>

            <h1
              id="hero-title"
              className="mt-7 animate-fade-up text-5xl font-medium leading-[1.02] tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-7xl"
            >
              {site.name}
              <span className="block text-zinc-500">{site.role}</span>
            </h1>

            <p className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-zinc-300 [animation-delay:160ms] md:text-xl">
              {site.headline} Currently leading frontend and mobile at{' '}
              <span className="text-zinc-50">{current.company}</span>, building OredoPay, a taxpayer platform for Oredo
              Local Government in Nigeria.
            </p>

            <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:240ms]">
              <Link href="/portfolio" className="btn-primary h-12 px-6">
                View my work <FiArrowRight aria-hidden />
              </Link>
              <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost h-12 px-6">
                Download résumé <FiArrowUpRight aria-hidden />
              </a>
            </div>

            <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-6 [animation-delay:320ms]">
              <SocialIcons />
              <p className="inline-flex items-center gap-2 text-sm text-zinc-500">
                <FiMapPin aria-hidden /> {site.location} · {site.timezone}
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:200ms] lg:max-w-none">
            <div className="card relative overflow-hidden p-2">
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src={me}
                  alt={`Portrait of ${site.name}`}
                  fill
                  priority
                  placeholder="blur"
                  sizes="(min-width: 1024px) 420px, 384px"
                  className="object-cover object-top"
                />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 to-transparent" />
              </div>
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-xl border border-white/10 bg-ink/70 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">Currently</p>
                  <p className="text-sm text-zinc-100">
                    {current.role.split(' ')[0]} @ {current.company}
                  </p>
                </div>
                <span className="text-xs text-zinc-500">{current.start} – now</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="container-page mt-20 md:mt-28">
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="bg-ink px-6 py-7">
                <dt className="text-sm text-zinc-500">{s.label}</dt>
                <dd className="mt-2 font-display text-2xl text-zinc-50 md:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Selected work */}
      <section aria-labelledby="work-title" className="container-page pt-28 md:pt-36">
        <SectionHeading
          id="work-title"
          index="01"
          eyebrow="Selected work"
          title="Products I've helped ship"
          description="Banking, SaaS and consumer products, from marketing sites to authenticated dashboards."
          action={
            <Link href="/portfolio" className="btn-ghost shrink-0">
              All projects <FiArrowRight aria-hidden />
            </Link>
          }
        />
        <ProjectGrid items={featured} />
      </section>

      {/* Experience */}
      <section aria-labelledby="experience-title" className="container-page pt-28 md:pt-36">
        <SectionHeading
          id="experience-title"
          index="02"
          eyebrow="Experience"
          title="Where I've worked"
          action={
            <Link href="/about#experience" className="btn-ghost shrink-0">
              Full experience <FiArrowRight aria-hidden />
            </Link>
          }
        />
        <ExperienceList />
      </section>

      {/* Toolkit */}
      <section aria-labelledby="toolkit-title" className="container-page pt-28 md:pt-36">
        <SectionHeading
          id="toolkit-title"
          index="03"
          eyebrow="Toolkit"
          title="What I work with"
          description="A TypeScript-first stack for building accessible, performant interfaces on the web and on mobile."
        />
        <Skills />
      </section>

      {/* Writing */}
      <section aria-labelledby="writing-title" className="container-page pt-28 md:pt-36">
        <SectionHeading
          id="writing-title"
          index="04"
          eyebrow="Writing"
          title="Notes from the work"
          action={
            <Link href="/blog" className="btn-ghost shrink-0">
              All writing <FiArrowRight aria-hidden />
            </Link>
          }
        />
        <ArticleList />
      </section>

      <Contact />
    </>
  );
}
