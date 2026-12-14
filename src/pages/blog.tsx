import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import Seo from '@/components/Seo';
import ArticleList from '@/components/Article/Article';
import Contact from '@/components/sections/Contact';
import { site } from '@/config/site';

const Blog = () => (
  <>
    <Seo title="Writing" path="/blog" description={`Articles and engineering notes by ${site.name}.`} />
    <section className="container-page pt-32 md:pt-44">
      <p className="eyebrow animate-fade-up">Writing</p>
      <h1 className="mt-5 max-w-3xl animate-fade-up text-4xl font-medium leading-[1.05] tracking-tight [animation-delay:80ms] md:text-6xl">
        Notes from the work
      </h1>
      <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed [animation-delay:160ms]">
        Practical write-ups on problems I&apos;ve solved as an engineer.{' '}
        <a href={site.socials.medium} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 text-zinc-200">
          Follow on Medium <FiArrowUpRight aria-hidden />
        </a>
      </p>
      <div className="mt-14 md:mt-20">
        <ArticleList />
      </div>
    </section>
    <Contact />
  </>
);

export default Blog;
