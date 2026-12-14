import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import Reveal from '@/components/Reveal';
import { articles } from '@/helpers/data';

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

const ArticleList = () => (
  <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
    {articles.map((article) => (
      <Reveal as="li" key={article.url}>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-3 py-7 md:flex-row md:items-center md:justify-between md:gap-10"
        >
          <div>
            <h3 className="text-xl font-medium transition group-hover:text-accent md:text-2xl">{article.title}</h3>
            <p className="mt-2 text-sm text-zinc-500">
              <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readTime} · {article.platform}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-sm text-zinc-300 group-hover:text-zinc-50">
            Read article <FiArrowUpRight aria-hidden className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </a>
      </Reveal>
    ))}
  </ul>
);

export default ArticleList;
