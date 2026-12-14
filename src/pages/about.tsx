import React from 'react';
import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import me from '@/assets/images/me.jpeg';
import Seo from '@/components/Seo';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import ExperienceTimeline from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';
import { site } from '@/config/site';

const principles = [
  {
    title: 'Product-minded engineering',
    body: 'I sit in planning with product and design, not just sprint delivery. I care about why we build something as much as how.',
  },
  {
    title: 'Quality that scales',
    body: 'Clear frontend architecture, shared coding standards and thoughtful code review keep teams fast as the codebase grows.',
  },
  {
    title: 'Built with empathy',
    body: 'Banking, payments and tax tools serve people at important moments. I build interfaces that are clear, accessible and dependable.',
  },
];

const About = () => (
  <>
    <Seo
      title="About"
      path="/about"
      description={`About ${site.name}: ${site.role} with experience leading web and mobile development across fintech, govtech and SaaS.`}
    />

    <section className="container-page pt-32 md:pt-44">
      <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow animate-fade-up">About</p>
          <h1 className="mt-5 animate-fade-up text-4xl font-medium leading-[1.05] tracking-tight [animation-delay:80ms] md:text-6xl">
            Engineer, team lead and lifelong learner.
          </h1>
          <div className="mt-8 animate-fade-up space-y-5 text-lg leading-relaxed text-zinc-300 [animation-delay:160ms]">
            <p>
              I&apos;m Christian, a {site.role.toLowerCase()} based in {site.location}. Since {site.careerStart} I&apos;ve
              built production applications across the full product lifecycle, from requirements and architecture to
              implementation, testing and release on web and mobile.
            </p>
            <p>
              Today I lead frontend and mobile development at Taxtech, where I work with engineers, product managers and
              designers on OredoPay, a taxpayer platform for Oredo Local Government. Before that I built a business
              payment wallet at Yep! Pay and shipped a full church management app at eSoft Responses.
            </p>
            <p>
              I do my best work in collaborative teams: brainstorming with product, setting technical direction and
              helping other engineers grow through code review. I keep up with how the industry is evolving, so the
              products I build stay modern and maintainable.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary h-12 px-6">
              Download résumé <FiArrowUpRight aria-hidden />
            </a>
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost h-12 px-6">
              LinkedIn <FiArrowUpRight aria-hidden />
            </a>
          </div>
        </div>

        <Reveal className="lg:pt-10">
          <div className="card overflow-hidden p-2">
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={me}
                alt={`Portrait of ${site.name}`}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 400px, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <dl className="mt-6 space-y-4 text-sm">
            {[
              ['Location', `${site.location} · ${site.timezone}`],
              ['Availability', site.availability],
              ['Focus', 'Frontend, mobile & team leadership'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-white/[0.06] pb-4">
                <dt className="text-zinc-500">{k}</dt>
                <dd className="text-right text-zinc-200">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>

    <section aria-labelledby="principles-title" className="container-page pt-28 md:pt-36">
      <SectionHeading id="principles-title" index="01" eyebrow="How I work" title="What I bring to a team" />
      <div className="grid gap-6 md:grid-cols-3">
        {principles.map((p, i) => (
          <Reveal key={p.title} delay={i * 80} className="card p-7">
            <span className="font-display text-sm text-accent">0{i + 1}</span>
            <h3 className="mt-6 text-xl font-medium">{p.title}</h3>
            <p className="mt-3 leading-relaxed">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </section>

    <section aria-labelledby="experience" className="container-page scroll-mt-28 pt-28 md:pt-36">
      <SectionHeading id="experience" index="02" eyebrow="Experience" title="Career so far" />
      <ExperienceTimeline />
    </section>

    <section aria-labelledby="toolkit-title" className="container-page pt-28 md:pt-36">
      <SectionHeading id="toolkit-title" index="03" eyebrow="Toolkit" title="Skills & technologies" />
      <Skills />
    </section>

    <Contact />
  </>
);

export default About;
