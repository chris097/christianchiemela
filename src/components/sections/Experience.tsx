import React from 'react';
import Image from 'next/image';
import Reveal from '@/components/Reveal';
import { experience, Job } from '@/helpers/data';

const Logo = ({ job }: { job: Job }) => (
  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white">
    {job.logo ? (
      <Image
        src={job.logo}
        alt={`${job.company} logo`}
        fill
        sizes="48px"
        className={job.logoFit === 'contain' ? 'object-contain p-1' : 'object-cover'}
      />
    ) : (
      <span className="flex h-full w-full items-center justify-center text-sm font-semibold text-zinc-800">
        {job.company
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)}
      </span>
    )}
  </div>
);

/** Full timeline with responsibilities, used on the About page. */
export const ExperienceTimeline = () => (
  <ol className="relative border-l border-white/10 md:ml-6">
    {experience.map((job, i) => (
      <Reveal as="li" key={job.company} delay={i * 60} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
        <span
          aria-hidden
          className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-ink ${i === 0 ? 'bg-accent' : 'bg-zinc-600'}`}
        />
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-4">
            <Logo job={job} />
            <div>
              <h3 className="text-xl font-medium">{job.role}</h3>
              <p className="text-zinc-300">{job.company}</p>
            </div>
          </div>
          <p className="text-sm tabular-nums text-zinc-500 md:pt-1">
            <time>{job.start}</time> — <time>{job.end}</time>
          </p>
        </div>
        <p className="mt-5 max-w-3xl leading-relaxed text-zinc-300">{job.summary}</p>
        <ul className="mt-4 max-w-3xl space-y-2">
          {job.highlights.map((h) => (
            <li key={h} className="flex gap-3 leading-relaxed">
              <span aria-hidden className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
              {h}
            </li>
          ))}
        </ul>
      </Reveal>
    ))}
  </ol>
);

/** Compact list, used on the home page. */
export const ExperienceList = () => (
  <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
    {experience.map((job, i) => (
      <Reveal as="li" key={job.company} delay={i * 60} className="grid gap-3 py-6 md:grid-cols-[1fr_1.4fr_auto] md:items-center md:gap-8">
        <div className="flex items-center gap-4">
          <Logo job={job} />
          <p className="font-display text-lg text-zinc-100">{job.company}</p>
        </div>
        <p className="text-zinc-300">{job.role}</p>
        <p className="text-sm tabular-nums text-zinc-500">
          {job.start} — {job.end}
        </p>
      </Reveal>
    ))}
  </ul>
);

export default ExperienceTimeline;
