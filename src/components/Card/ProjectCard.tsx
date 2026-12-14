import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import Reveal from '@/components/Reveal';
import type { Project } from '@/helpers/data';

export const BrowserFrame = ({ project, priority, sizes }: { project: Project; priority?: boolean; sizes: string }) => (
  <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-900">
    <div className="flex h-7 items-center gap-1.5 border-b border-white/[0.06] px-3" aria-hidden>
      <span className="h-2 w-2 rounded-full bg-white/15" />
      <span className="h-2 w-2 rounded-full bg-white/15" />
      <span className="h-2 w-2 rounded-full bg-white/15" />
      <span className="ml-3 truncate text-[10px] text-zinc-600">{project.link?.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
    </div>
    <div className="relative aspect-[16/10] overflow-hidden">
      {project.image ? (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900 p-6 text-center">
          <span className="font-display text-2xl text-zinc-400 md:text-3xl">{project.name}</span>
        </div>
      )}
    </div>
  </div>
);

const ProjectCard = ({ project, index = 0 }: { project: Project; index?: number }) => (
  <Reveal as="article" delay={(index % 2) * 100} className="group card relative flex flex-col p-3 transition duration-300 hover:border-white/20">
    <BrowserFrame project={project} priority={index < 2} sizes="(min-width: 768px) 560px, 100vw" />
    <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
      <p className="eyebrow">{project.category}</p>
      <h3 className="mt-2 text-2xl font-medium">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {project.name}
        </Link>
      </h3>
      <p className="mt-2 leading-relaxed">{project.tagline}</p>
      <div className="mt-5 flex flex-1 items-end justify-between gap-4">
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
        <span
          aria-hidden
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-300 transition group-hover:border-accent group-hover:bg-accent group-hover:text-zinc-900"
        >
          <FiArrowUpRight />
        </span>
      </div>
    </div>
  </Reveal>
);

export const ProjectGrid = ({ items }: { items: Project[] }) => (
  <div className="grid gap-6 md:grid-cols-2">
    {items.map((project, i) => (
      <ProjectCard key={project.slug} project={project} index={i} />
    ))}
  </div>
);

export default ProjectCard;
