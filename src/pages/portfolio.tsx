import React from 'react';
import Seo from '@/components/Seo';
import { ProjectGrid } from '@/components/Card/ProjectCard';
import Contact from '@/components/sections/Contact';
import { site } from '@/config/site';
import { projects } from '@/helpers/data';

const Portfolio = () => (
  <>
    <Seo
      title="Work"
      path="/portfolio"
      description={`Selected projects by ${site.name}: banking, SaaS and consumer products built with Next.js, React and TypeScript.`}
    />
    <section className="container-page pt-32 md:pt-44">
      <p className="eyebrow animate-fade-up">Work</p>
      <h1 className="mt-5 max-w-3xl animate-fade-up text-4xl font-medium leading-[1.05] tracking-tight [animation-delay:80ms] md:text-6xl">
        Selected projects
      </h1>
      <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed [animation-delay:160ms]">
        Products I&apos;ve built for banks, startups and consumers. Open any project for the details.
      </p>
      <div className="mt-14 md:mt-20">
        <ProjectGrid items={projects} />
      </div>
    </section>
    <Contact />
  </>
);

export default Portfolio;
